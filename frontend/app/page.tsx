import { useState } from "react";

const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "hi", label: "हिन्दी" },
  { code: "bn", label: "বাংলা" },
  { code: "te", label: "తెలుగు" },
  { code: "mr", label: "मराठी" },
  { code: "ta", label: "தமிழ்" },
  { code: "ur", label: "اردو" },
  { code: "gu", label: "ગુજરાતી" },
  { code: "kn", label: "ಕನ್ನಡ" },
  { code: "or", label: "ଓଡ଼ିଆ" },
];

export default function Home() {
  const [language, setLanguage] = useState("en");
  const [messages, setMessages] = useState([
    { from: "bot", text: "Welcome! Ask me about healthcare, symptoms, or vaccines." },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!input.trim()) return;
    const userMsg = { from: "user", text: input };
    setMessages((msgs) => [...msgs, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMsg.text, language }),
      });
      const data = await res.json();
      setMessages((msgs) => [
        ...msgs,
        { from: "bot", text: data.reply },
      ]);
    } catch (err) {
      setMessages((msgs) => [
        ...msgs,
        { from: "bot", text: "Sorry, there was an error connecting to the server." },
      ]);
    }
    setLoading(false);
  };

  return (
    <div style={{ maxWidth: 480, margin: "40px auto", padding: 16, border: "1px solid #eee", borderRadius: 8, background: "#fafcff" }}>
      <h2 style={{ textAlign: "center" }}>Healthcare Chatbot</h2>
      <div style={{ marginBottom: 12 }}>
        <label htmlFor="lang">Language: </label>
        <select id="lang" value={language} onChange={e => setLanguage(e.target.value)}>
          {LANGUAGES.map(l => (
            <option key={l.code} value={l.code}>{l.label}</option>
          ))}
        </select>
      </div>
      <div style={{ height: 320, overflowY: "auto", background: "#fff", border: "1px solid #ddd", borderRadius: 4, padding: 8, marginBottom: 12 }}>
        {messages.map((msg, i) => (
          <div key={i} style={{ textAlign: msg.from === "user" ? "right" : "left", margin: "8px 0" }}>
            <span style={{
              display: "inline-block",
              background: msg.from === "user" ? "#d1e7dd" : "#e7eaf6",
              color: "#222",
              borderRadius: 12,
              padding: "8px 12px",
              maxWidth: "80%",
              wordBreak: "break-word"
            }}>{msg.text}</span>
          </div>
        ))}
        {loading && <div style={{ color: '#888', fontStyle: 'italic' }}>Bot is typing…</div>}
      </div>
      <form onSubmit={sendMessage} style={{ display: "flex", gap: 8 }}>
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Type your health question…"
          style={{ flex: 1, padding: 8, borderRadius: 4, border: "1px solid #ccc" }}
          disabled={loading}
        />
        <button type="submit" disabled={loading || !input.trim()} style={{ padding: "8px 16px", borderRadius: 4, background: "#0070f3", color: "#fff", border: "none" }}>
          Send
        </button>
      </form>
    </div>
  );
}
