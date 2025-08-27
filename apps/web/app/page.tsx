"use client";
import { useState } from "react";

type Message = {
  user: string;
  text: string;
};

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (input.trim()) {
      setMessages([...messages, { user: "You", text: input }]);
      setInput("");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #e0e7ff 0%, #f0fdfa 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "Inter, sans-serif",
      }}
    >
      <main
        style={{
          background: "#fff",
          borderRadius: 16,
          boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
          padding: 32,
          width: 400,
          maxWidth: "90vw",
        }}
      >
        <h2
          // style={{
          //   textAlign: "center",
          //   marginBottom: 24,
          //   fontWeight: 700,
          //   fontSize: 28,
          //   color: "#2563eb",
          //   letterSpacing: 1,
          // }}
          className="text-2xl font-bold text-red-500"
        >
          Simple Chat App 2
        </h2>
        <div
          style={{
            border: "1px solid #e5e7eb",
            borderRadius: 12,
            padding: 16,
            height: 260,
            overflowY: "auto",
            marginBottom: 20,
            background: "#f9fafb",
            boxShadow: "0 1px 4px rgba(0,0,0,0.03)",
          }}
        >
          {messages.length === 0 ? (
            <div
              style={{
                color: "#9ca3af",
                textAlign: "center",
                marginTop: 80,
                fontSize: 16,
              }}
            >
              No messages yet. Start the conversation!
            </div>
          ) : (
            messages.map((msg, idx) => (
              <div
                key={idx}
                style={{
                  marginBottom: 12,
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 8,
                }}
              >
                <div
                  style={{
                    background: "#2563eb",
                    color: "#fff",
                    borderRadius: "50%",
                    width: 32,
                    height: 32,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: 600,
                    fontSize: 16,
                  }}
                >
                  {msg.user[0]}
                </div>
                <div>
                  <div style={{ fontWeight: 500, color: "#2563eb" }}>
                    {msg.user}
                  </div>
                  <div style={{ color: "#374151", fontSize: 15 }}>{msg.text}</div>
                </div>
              </div>
            ))
          )}
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="Type a message..."
            style={{
              flex: 1,
              padding: "10px 12px",
              borderRadius: 8,
              border: "1px solid #e5e7eb",
              fontSize: 16,
              outline: "none",
              background: "#f3f4f6",
              transition: "border 0.2s",
            }}
            onKeyDown={e => {
              if (e.key === "Enter") handleSend();
            }}
          />
          <button
            onClick={handleSend}
            style={{
              padding: "10px 20px",
              borderRadius: 8,
              border: "none",
              background: "#2563eb",
              color: "#fff",
              fontWeight: 600,
              fontSize: 16,
              cursor: "pointer",
              boxShadow: "0 2px 8px rgba(37,99,235,0.08)",
              transition: "background 0.2s",
            }}
          >
            Send
          </button>
        </div>
      </main>
    </div>
  );
}
