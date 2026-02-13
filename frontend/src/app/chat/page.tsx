"use client";

import { useState, useEffect, FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { sendToParent } from "@/lib/send-to-parent";

interface Message {
  id: number;
  text: string;
  sender: "user" | "bot";
}

const FIXED_WIDTH = 600;
const FIXED_HEIGHT = 800;

export default function ChatPage() {
  useEffect(() => {
    const lock = () => window.resizeTo(FIXED_WIDTH, FIXED_HEIGHT);
    window.addEventListener("resize", lock);
    return () => window.removeEventListener("resize", lock);
  }, []);

  const [messages, setMessages] = useState<Message[]>([
    { id: 1, text: "안녕하세요! 무엇을 도와드릴까요?", sender: "bot" },
  ]);
  const [input, setInput] = useState("");

  const handleSend = (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg: Message = {
      id: Date.now(),
      text: input,
      sender: "user",
    };
    setMessages((prev) => [
      ...prev,
      userMsg,
      {
        id: Date.now() + 1,
        text: `"${input}"에 대해 확인해볼게요!`,
        sender: "bot",
      },
    ]);
    setInput("");
  };
  console.log(messages);
  return (
    <div className="mx-auto flex h-screen min-h-[350px] max-h-[800px] min-w-[300px] max-w-[600px] w-full flex-col bg-background text-foreground">
      {/* Header */}
      <header className="flex items-center justify-between border-b px-4 py-3">
        <span className="text-sm font-semibold">WhereIssue 채팅</span>
        <Button
          variant="outline"
          size="sm"
          onClick={() =>
            sendToParent({ type: "NAVIGATE", path: "/dashboard" })
          }
        >
          대시보드 이동
        </Button>
      </header>

      {/* Messages */}
      <div className="flex-1 space-y-3 overflow-y-auto p-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[75%] rounded-lg px-3 py-2 text-sm ${
                msg.sender === "user"
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground"
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}
      </div>

      {/* Input */}
      <form onSubmit={handleSend} className="flex gap-2 border-t p-3">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="메시지를 입력하세요..."
          className="flex-1 rounded-md border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary"
        />
        <Button type="submit" size="sm">
          전송
        </Button>
      </form>
    </div>
  );
}
