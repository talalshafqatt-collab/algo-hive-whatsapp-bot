
"use client";

import { useState } from "react";

const suggestions = [
  "Hello",
  "What services do you offer?",
  "How much does a website cost?",
  "I need a mobile app",
  "I want human support",
];

export default function Home() {
  const [messages, setMessages] = useState([
    {
      role: "bot",
      text: "Assalam-o-Alaikum! 👋 Welcome to Algo Hive!\n\nI'm your virtual assistant. Ask me about our services, pricing, websites, mobile apps or software solutions.",
    },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("Chat Tester");
  const [botActive, setBotActive] = useState(true);

  async function sendMessage(value = input) {
    const message = value.trim();

    if (!message || loading) return;

    if (!botActive) {
      setMessages((previous) => [
        ...previous,
        { role: "user", text: message },
        {
          role: "bot",
          text: "The chatbot is currently paused. Please activate it to continue.",
        },
      ]);
      setInput("");
      return;
    }

    setInput("");
    setMessages((previous) => [
      ...previous,
      { role: "user", text: message },
    ]);

    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to get a reply.");
      }

      setMessages((previous) => [
        ...previous,
        {
          role: "bot",
          text: data.reply,
          intent: data.intent,
        },
      ]);
    } catch (error) {
      setMessages((previous) => [
        ...previous,
        {
          role: "bot",
          text: "Sorry! Something went wrong. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function clearChat() {
    setMessages([
      {
        role: "bot",
        text: "Chat cleared! 👋 Welcome back to Algo Hive. How can I help you?",
      },
    ]);
  }

  const menu = [
    "Dashboard",
    "Chat Tester",
    "Conversations",
    "Customers",
    "Automation",
    "Services",
    "Settings",
  ];

  return (
    <main className="min-h-screen bg-[#080D19] text-white">
      <div className="flex min-h-screen">

        <aside className="hidden w-64 shrink-0 border-r border-white/10 bg-[#0D1424] p-6 md:block">
          <div className="mb-10">
            <h1 className="text-2xl font-black tracking-wider">
              ALGO<span className="text-emerald-400">HIVE</span>
            </h1>
            <p className="mt-1 text-xs text-gray-500">
              WHATSAPP AUTOMATION
            </p>
          </div>

          <p className="mb-4 text-xs uppercase tracking-widest text-gray-500">
            Workspace
          </p>

          <nav className="space-y-2">
            {menu.map((item) => (
              <button
                key={item}
                onClick={() => setActiveTab(item)}
                className={`w-full rounded-xl px-4 py-3 text-left text-sm transition ${
                  activeTab === item
                    ? "bg-emerald-500/15 text-emerald-400"
                    : "text-gray-400 hover:bg-white/5 hover:text-white"
                }`}
              >
                {item}
              </button>
            ))}
          </nav>

          <div className="mt-14 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-4">
            <p className="font-semibold text-emerald-400">
              Algo Hive Bot
            </p>
            <p className="mt-2 text-xs text-gray-400">
              Rule-based chatbot engine
            </p>
            <p className="mt-3 text-xs text-emerald-400">
              ● Demo environment
            </p>
          </div>
        </aside>

        <section className="flex min-w-0 flex-1 flex-col p-4 md:p-8">
          <header className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm text-gray-500">
                Algo Hive / {activeTab}
              </p>
              <h2 className="mt-2 text-3xl font-bold">
                {activeTab}
              </h2>
              <p className="mt-2 text-sm text-gray-400">
                Test your automated customer support assistant.
              </p>
            </div>

            <button
              onClick={() => setBotActive(!botActive)}
              className={`rounded-xl px-4 py-3 text-sm font-semibold ${
                botActive
                  ? "bg-emerald-500/15 text-emerald-400"
                  : "bg-red-500/15 text-red-400"
              }`}
            >
              ● {botActive ? "Bot Active" : "Bot Paused"}
            </button>
          </header>

          <div className="grid flex-1 gap-6 lg:grid-cols-[1fr_280px]">

            {/* Chat window */}
            <div className="flex min-h-[650px] flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#111B2E]">

              <div className="flex items-center justify-between border-b border-white/10 p-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-500/15 text-xl">
                    🤖
                  </div>
                  <div>
                    <h3 className="font-semibold">
                      Algo Hive Assistant
                    </h3>
                    <p className="text-xs text-emerald-400">
                      ● Online · Demo Chat
                    </p>
                  </div>
                </div>

                <button
                  onClick={clearChat}
                  className="rounded-lg border border-white/10 px-3 py-2 text-xs text-gray-400 hover:bg-white/5"
                >
                  Clear Chat
                </button>
              </div>

              <div className="flex-1 space-y-5 overflow-y-auto p-5">
                {messages.map((message, index) => (
                  <div
                    key={index}
                    className={`flex ${
                      message.role === "user"
                        ? "justify-end"
                        : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-6 ${
                        message.role === "user"
                          ? "rounded-br-sm bg-emerald-600 text-white"
                          : "rounded-bl-sm border border-white/10 bg-[#1A2940] text-gray-200"
                      }`}
                    >
                      {message.text}

                      {message.intent && (
                        <p className="mt-2 border-t border-white/10 pt-2 text-[10px] text-emerald-400">
                          Intent: {message.intent}
                        </p>
                      )}
                    </div>
                  </div>
                ))}

                {loading && (
                  <div className="text-sm text-emerald-400">
                    Algo Hive is typing...
                  </div>
                )}
              </div>

              <div className="border-t border-white/10 p-4">
                <form
                  onSubmit={(event) => {
                    event.preventDefault();
                    sendMessage();
                  }}
                  className="flex gap-2"
                >
                  <input
                    value={input}
                    onChange={(event) => setInput(event.target.value)}
                    placeholder="Type your message..."
                    maxLength={2000}
                    className="min-w-0 flex-1 rounded-xl border border-white/10 bg-[#080D19] px-4 py-3 text-sm text-white outline-none focus:border-emerald-500"
                  />

                  <button
                    type="submit"
                    disabled={!input.trim() || loading}
                    className="rounded-xl bg-emerald-500 px-5 py-3 font-semibold text-black transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Send
                  </button>
                </form>
                <p className="mt-2 text-xs text-gray-500">
                  Testing environment · Not connected to WhatsApp
                </p>
              </div>
            </div>

            {/* Right panel */}
            <aside className="space-y-5">
              <div className="rounded-2xl border border-white/10 bg-[#111B2E] p-5">
                <h3 className="font-semibold">
                  Quick Questions
                </h3>
                <p className="mt-2 text-xs text-gray-500">
                  Click to test the chatbot.
                </p>

                <div className="mt-5 space-y-2">
                  {suggestions.map((suggestion) => (
                    <button
                      key={suggestion}
                      onClick={() => sendMessage(suggestion)}
                      disabled={loading}
                      className="w-full rounded-xl border border-white/10 p-3 text-left text-xs text-gray-300 transition hover:border-emerald-500/40 hover:bg-emerald-500/5 disabled:opacity-40"
                    >
                      {suggestion} →
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#111B2E] p-5">
                <h3 className="font-semibold">
                  Engine Information
                </h3>

                <div className="mt-4 space-y-4 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Engine</span>
                    <span className="text-emerald-400">
                      Rule-based
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">AI API</span>
                    <span>Not required</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Backend</span>
                    <span>Next.js API</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Messages</span>
                    <span>{messages.length}</span>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-5">
                <h3 className="font-semibold text-emerald-400">
                  Development Status
                </h3>
                <p className="mt-2 text-xs leading-5 text-gray-400">
                  Your chatbot engine is ready for local dashboard testing. WhatsApp integration is our next milestone.
                </p>
              </div>
            </aside>
          </div>

          <footer className="mt-7 border-t border-white/10 pt-5 text-center text-xs text-gray-500">
            © 2026 Algo Hive · Built with Next.js
          </footer>
        </section>
      </div>
    </main>
  );
}
