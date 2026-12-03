
import { NextResponse } from "next/server";
import { createHmac, timingSafeEqual } from "node:crypto";
import { getBotReply } from "../../../../lib/chatbot";

export const runtime = "nodejs";

// Meta webhook verification (GET)
export async function GET(request) {
  const { searchParams } = new URL(request.url);

  const mode = searchParams.get("hub.mode");
  const token = searchParams.get("hub.verify_token");
  const challenge = searchParams.get("hub.challenge");

  if (
    mode === "subscribe" &&
    token === process.env.META_VERIFY_TOKEN
  ) {
    return new Response(challenge, { status: 200 });
  }

  return new Response("Verification failed", { status: 403 });
}

// Verify that POST requests genuinely come from Meta
function verifySignature(rawBody, signature) {
  const secret = process.env.META_APP_SECRET;

  if (!secret || !signature) return false;

  const expected =
    "sha256=" +
    createHmac("sha256", secret)
      .update(rawBody)
      .digest("hex");

  const expectedBuffer = Buffer.from(expected);
  const signatureBuffer = Buffer.from(signature);

  return (
    expectedBuffer.length === signatureBuffer.length &&
    timingSafeEqual(expectedBuffer, signatureBuffer)
  );
}

// Send a WhatsApp reply
async function sendWhatsAppMessage(to, message) {
  const token = process.env.META_ACCESS_TOKEN;
  const phoneNumberId = process.env.META_PHONE_NUMBER_ID;

  const response = await fetch(
    `https://graph.facebook.com/v25.0/${phoneNumberId}/messages`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        recipient_type: "individual",
        to,
        type: "text",
        text: { body: message },
      }),
    }
  );

  if (!response.ok) {
    const error = await response.text();
    console.error("WhatsApp send error:", error);
    throw new Error("WhatsApp message could not be sent.");
  }
}

// Receive incoming WhatsApp messages
export async function POST(request) {
  try {
    const rawBody = await request.text();
    const signature = request.headers.get("x-hub-signature-256");

    if (!verifySignature(rawBody, signature)) {
      return NextResponse.json(
        { success: false, message: "Invalid signature" },
        { status: 401 }
      );
    }

    const body = JSON.parse(rawBody);

    if (body.object !== "whatsapp_business_account") {
      return NextResponse.json({ success: true });
    }

    for (const entry of body.entry || []) {
      for (const change of entry.changes || []) {
        const messages = change.value?.messages || [];

        for (const message of messages) {
          // Only process ordinary text messages for now
          if (message.type !== "text") continue;

          const sender = message.from;
          const incomingText = message.text?.body;

          if (!sender || !incomingText) continue;

          const reply = await getBotReply(incomingText);

          if (typeof reply === "string" && reply.trim()) {
            await sendWhatsAppMessage(sender, reply);
          }
        }
      }
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("WhatsApp webhook error:", error);

    return NextResponse.json(
      { success: false, message: "Webhook processing failed." },
      { status: 500 }
    );
  }
}
