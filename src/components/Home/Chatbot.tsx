import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, Send, X } from "lucide-react";
import { useNavigate } from "react-router-dom";

const FAQs: Array<{ q: RegExp; a: string }> = [
  {
    q: /hello|hi|hey/i,
    a: "Hi! I'm Civic. I can help you report issues, find the map, and answer questions about this app.",
  },
  {
    q: /report|issue|complaint/i,
    a: "To report an issue, go to Report Issue, fill details, attach a photo, and submit. You'll get updates in your dashboard.",
  },
  {
    q: /map|explore/i,
    a: "Open Map Explorer to view reported issues on the map and filter by category or status.",
  },
  {
    q: /login|sign ?in/i,
    a: "Use Login to access your account. New users can sign up from the Signup page.",
  },
  {
    q: /privacy|data/i,
    a: "We respect your privacy. Read our Privacy Policy page for details on data usage and storage.",
  },
  {
    q: /contact|support|help/i,
    a: "You can reach the team via the Contact page. Provide a brief description and your email.",
  },
  {
    q: /categories|types|what can i report/i,
    a: "You can report roads, streetlights, garbage, drainage, buildings, and other civic infrastructure issues.",
  },
  {
    q: /photo|image|picture|upload/i,
    a: "Please upload clear images (JPEG/PNG/WebP). Avoid photos with faces for privacy. Max size is shown on the form.",
  },
  {
    q: /dashboard|account|my reports/i,
    a: "Open your Account or Dashboard to track the civic issues you have submitted.",
  },
];

function answerFromKnowledgeBase(message: string): string {
  for (const item of FAQs) {
    if (item.q.test(message)) return item.a;
  }
  return "I'm Civic. Tell me what you need help with: reporting an issue, using the map, logging in, or privacy/contact info.";
}

type NavigationCommand = { path: string; reply: string };

function navigationCommand(message: string): NavigationCommand | null {
  const normalized = message.toLowerCase().replace(/[?!.,]/g, "").trim();
  const asksToOpen =
    /\b(open|show|take me|go to|navigate to|visit|bring me|load)\b/.test(
      normalized
    );

  if (!asksToOpen) return null;
  if (/\b(map|map explorer|explore map)\b/.test(normalized)) {
    return { path: "/map", reply: "Opening Map Explorer for you." };
  }
  if (/\b(report|report issue|new complaint|complaint)\b/.test(normalized)) {
    return {
      path: "/report",
      reply: "Opening the issue reporting page for you.",
    };
  }
  if (/\b(login|log in|sign in)\b/.test(normalized)) {
    return { path: "/login", reply: "Opening the sign-in page for you." };
  }
  if (/\b(sign up|signup|register|registration)\b/.test(normalized)) {
    return { path: "/signup", reply: "Opening the registration page for you." };
  }
  if (/\b(account|profile)\b/.test(normalized)) {
    return { path: "/account", reply: "Opening your account for you." };
  }
  if (/\b(settings|preferences)\b/.test(normalized)) {
    return { path: "/settings", reply: "Opening settings for you." };
  }
  if (/\b(contact|support)\b/.test(normalized)) {
    return { path: "/contact", reply: "Opening the contact page for you." };
  }
  if (/\bprivacy\b/.test(normalized)) {
    return {
      path: "/privacy-policy",
      reply: "Opening the privacy policy for you.",
    };
  }
  if (/\babout\b/.test(normalized)) {
    return { path: "/about", reply: "Opening the about page for you." };
  }
  return null;
}

type ChatMessage = { sender: "user" | "bot"; text: string; time?: string };

const Chatbot = () => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      sender: "bot",
      text: "Hello! I'm Civic. How can I help you today?",
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [typing, setTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  const respondLocally = async (userMessage: string) => {
    setLoading(true);
    setTyping(true);
    const command = navigationCommand(userMessage);
    if (command) navigate(command.path);
    await new Promise((r) => setTimeout(r, 450));
    const reply = command?.reply || answerFromKnowledgeBase(userMessage);
    setMessages((msgs) => [
      ...msgs,
      {
        sender: "bot",
        text: reply,
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      },
    ]);
    setTyping(false);
    setLoading(false);
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    const message = input.trim();
    setMessages((msgs) => [
      ...msgs,
      {
        sender: "user",
        text: message,
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      },
    ]);
    setInput("");
    await respondLocally(message);
  };

  const quickPrompts = [
    "How do I report an issue?",
    "Show me the map",
    "What images are allowed?",
    "Privacy policy",
  ];

  return (
    <>
      {!open && (
        <button
          type="button"
          className="fixed bottom-5 right-5 z-50 flex h-12 w-12 items-center justify-center rounded-md border border-border bg-card text-foreground shadow-[var(--shadow-elevated)] transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:bottom-6 sm:right-6"
          onClick={() => setOpen(true)}
          aria-label="Open Civic chat"
        >
          <MessageSquare className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
        </button>
      )}

      {open && (
        <div
          className="fixed bottom-5 right-5 z-50 flex max-h-[min(70vh,28rem)] w-[min(100vw-1.5rem,20rem)] flex-col overflow-hidden rounded-md border border-border bg-card text-card-foreground shadow-[var(--shadow-elevated)] sm:bottom-6 sm:right-6"
          role="dialog"
          aria-label="Civic chat"
        >
          <div className="flex items-center justify-between border-b border-border px-4 py-3">
            <div>
              <p className="text-sm font-medium text-foreground">Civic</p>
              <p className="text-xs text-muted-foreground">
                Help with reporting and navigation
              </p>
            </div>
            <button
              type="button"
              className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              onClick={() => setOpen(false)}
              aria-label="Close Civic chat"
            >
              <X className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-4 py-3" style={{ maxHeight: 360 }}>
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`mb-2 flex ${
                  msg.sender === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[75%] rounded-md px-3 py-2 text-sm ${
                    msg.sender === "user"
                      ? "bg-primary text-primary-foreground"
                      : "border border-border bg-background text-foreground"
                  }`}
                >
                  <div className="leading-relaxed">{msg.text}</div>
                  {msg.time && (
                    <div
                      className={`mt-1 text-right text-[10px] ${
                        msg.sender === "user"
                          ? "text-primary-foreground/70"
                          : "text-muted-foreground"
                      }`}
                    >
                      {msg.time}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {typing && (
              <div className="mb-2 flex justify-start">
                <div className="rounded-md border border-border bg-background px-3 py-2 text-sm text-muted-foreground">
                  Civic is typing…
                </div>
              </div>
            )}

            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {quickPrompts.map((p) => (
                <button
                  key={p}
                  type="button"
                  className="rounded-md border border-border bg-background px-2.5 py-2 text-left text-xs text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  onClick={() => {
                    setMessages((m) => [
                      ...m,
                      {
                        sender: "user",
                        text: p,
                        time: new Date().toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        }),
                      },
                    ]);
                    respondLocally(p);
                  }}
                >
                  {p}
                </button>
              ))}
            </div>

            <div ref={chatEndRef} />
          </div>

          <form
            onSubmit={handleSend}
            className="flex items-center gap-2 border-t border-border bg-card px-3 py-2.5"
          >
            <input
              className="h-9 flex-1 rounded-md border border-input bg-background px-3 text-sm text-foreground outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={loading ? "Civic is thinking…" : "Ask Civic…"}
              disabled={loading}
              aria-label="Message Civic"
            />
            <button
              type="submit"
              className="inline-flex h-9 items-center gap-1.5 rounded-md bg-primary px-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50"
              disabled={loading}
              aria-label="Send message"
            >
              <Send className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              Send
            </button>
          </form>
        </div>
      )}
    </>
  );
};

export default Chatbot;
