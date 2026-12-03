
import { NextResponse } from "next/server";
import { getBotReply } from "../../../lib/chatbot";

export async function POST(request) {
  try {
    const body = await request.json();
    const message = body.message;

    if (typeof message !== "string" || !message.trim()) {
      return NextResponse.json(
        { error: "Please provide a valid message." },
        { status: 400 }
      );
    }

    if (message.length > 2000) {
      return NextResponse.json(
        { error: "Message is too long. Maximum 2000 characters." },
        { status: 400 }
      );
    }

    const result = getBotReply(message);

    return NextResponse.json({
      success: true,
      intent: result.intent,
      reply: result.reply,
      bot: "Algo Hive",
    });
  } catch (error) {
    console.error("Chat API error:", error);

    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}

