
"use client";

import { useState } from "react";

const initialMessages = [
  {
    id: 1,
    name: "Ahmed Khan",
    message: "I need a website for my business.",
    time: "10:30 AM",
    status: "New",
  },
  {
    id: 2,
    name: "Sarah Ali",
    message: "Can you develop a mobile application?",
    time: "10:15 AM",
    status: "Replied",
  },
  {
    id: 3,
    name: "Usman Malik",
    message: "Please share your services and pricing.",
    time: "09:45 AM",
    status: "New",
  },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [botActive, setBotActive] = useState(true);
  const [messages, setMessages] = useState(initialMessages);

  const menu = [
    { name: "Dashboard", icon: "⌂" },
    { name: "Conversations", icon: "▤" },
    { name: "Customers", icon: "♙" },
    { name: "Automation", icon: "⚡" },
    { name: "Services", icon: "◈" },
    { name: "Settings", icon: "⚙" },
  ];

  return (
    <main className="min-h-screen bg-[#080D19] text-white">
      <div className="flex min-h-screen">

        {/* Sidebar */}
        <aside className="hidden w-64 border-r border-white/10 bg-[#0D1424] p-6 md:block">
          <div className="mb-10">
            <div className="text-2xl font-black tracking-wider">
              ALGO<span className="text-emerald-400">HIVE</span>
            </div>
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
                key={item.name}
                onClick={() => setActiveTab(item.name)}
                className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left transition ${
                  activeTab === item.name
                    ? "bg-emerald-500/15 text-emerald-400"
                    : "text-gray-400 hover:bg-white/5 hover:text-white"
                }`}
              >
                <span>{item.icon}</span>
                {item.name}
              </button>
            ))}
          </nav>

          <div className="mt-16 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-4">
            <div className="text-sm font-semibold text-emerald-400">
              Algo Hive Bot
            </div>
            <p className="mt-2 text-xs text-gray-400">
              Your automation workspace
            </p>
            <div className="mt-3 flex items-center gap-2 text-xs">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Demo mode
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <section className="min-w-0 flex-1 p-5 md:p-9">

          <header className="mb-9 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm text-gray-500">
                Algo Hive / {activeTab}
              </p>
              <h1 className="mt-2 text-3xl font-bold">
                {activeTab}
              </h1>
              <p className="mt-2 text-sm text-gray-400">
                Welcome to your WhatsApp automation dashboard.
              </p>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#111B2E] px-4 py-3">
              <span className={`h-2.5 w-2.5 rounded-full ${
                botActive ? "bg-emerald-400" : "bg-red-400"
              }`} />
              <span className="text-sm">
                {botActive ? "Bot Active" : "Bot Paused"}
              </span>
            </div>
          </header>

          {/* Statistics */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[
              { title: "Total Messages", value: messages.length, icon: "▤" },
              { title: "Customers", value: 3, icon: "♙" },
              { title: "Auto Replies", value: 0, icon: "⚡" },
              { title: "Bot Status", value: botActive ? "ON" : "OFF", icon: "◉" },
            ].map((stat) => (
              <div
                key={stat.title}
                className="rounded-2xl border border-white/10 bg-[#111B2E] p-5"
              >
                <div className="flex justify-between text-gray-400">
                  <span className="text-sm">{stat.title}</span>
                  <span>{stat.icon}</span>
                </div>
                <div className="mt-4 text-3xl font-bold">
                  {stat.value}
                </div>
              </div>
            ))}
          </div>

          {/* Bot Control */}
          <div className="mt-7 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-emerald-500/20 bg-gradient-to-r from-emerald-500/10 to-transparent p-6">
            <div>
              <h2 className="text-lg font-semibold">
                WhatsApp Automation
              </h2>
              <p className="mt-1 text-sm text-gray-400">
                Control your chatbot demonstration.
              </p>
            </div>

            <button
              onClick={() => setBotActive(!botActive)}
              className={`rounded-xl px-6 py-3 text-sm font-semibold transition ${
                botActive
                  ? "bg-red-500/15 text-red-400 hover:bg-red-500/25"
                  : "bg-emerald-500 text-black hover:bg-emerald-400"
              }`}
            >
              {botActive ? "Pause Bot" : "Activate Bot"}
            </button>
          </div>

          {/* Conversations */}
          <div className="mt-7 rounded-2xl border border-white/10 bg-[#111B2E] p-6">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold">
                  Recent Conversations
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Example customer inquiries
                </p>
              </div>
              <span className="rounded-lg bg-emerald-500/10 px-3 py-2 text-xs text-emerald-400">
                Demo data
              </span>
            </div>

            <div className="space-y-3">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/5 bg-white/[0.02] p-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-500/15 font-bold text-emerald-400">
                      {message.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-semibold">{message.name}</p>
                      <p className="mt-1 text-sm text-gray-400">
                        {message.message}
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="text-xs text-gray-500">
                      {message.time}
                    </p>
                    <span className="mt-2 inline-block rounded-full bg-emerald-500/10 px-3 py-1 text-xs text-emerald-400">
                      {message.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Footer */}
          <footer className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-gray-500">
            © 2026 Algo Hive. WhatsApp Automation Dashboard.
            <br />
            Built with Next.js
          </footer>
        </section>
      </div>
    </main>
  );
}
