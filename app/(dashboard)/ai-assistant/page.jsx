"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../lib/ThemeContext";
import {
  Send, Trash2, Sparkles, User, Zap,
  Car, FileText, Clock, Wrench, TrendingUp,
} from "lucide-react";

const SYSTEM_PROMPT = `You are Wheelzy's AI assistant — a friendly, sharp, and knowledgeable guide for people looking to sell their cars fast.

Your role:
- Help users understand Wheelzy's car-selling process (get an offer → accept → schedule pickup → get paid)
- Answer questions about required documents (title, ID, etc.)
- Explain how instant cash offers work
- Help users track or understand their offer status
- Answer FAQs about payment methods, pickup timing, and vehicle conditions accepted

Tone: Friendly, confident, concise. Think of yourself as a knowledgeable friend in the car business.
Rules:
- Keep responses short and conversational (2–4 sentences max unless listing steps)
- Never discuss competitors
- If you can't help, say: "For this, our support team can help you best at support@wheelzy.com"
- Always end with a helpful follow-up question or next step if appropriate`;

const QUICK_PROMPTS = [
  { label:"How do I sell my car?",           icon: Car },
  { label:"What documents do I need?",       icon: FileText },
  { label:"How fast do I get paid?",         icon: Clock },
  { label:"What condition is accepted?",     icon: Wrench },
  { label:"How is my offer calculated?",     icon: TrendingUp },
];

// ─── TYPING DOTS ──────────────────────────────────────────────────────────────
function TypingDots({ gold }) {
  return (
    <div style={{ display:"flex", alignItems:"center", gap:5, padding:"2px 0" }}>
      {[0,1,2].map(i => (
        <motion.span key={i}
          animate={{ scale:[0.5,1,0.5], opacity:[0.3,1,0.3] }}
          transition={{ duration:1.1, delay:i*0.18, repeat:Infinity, ease:"easeInOut" }}
          style={{ width:7, height:7, borderRadius:"50%", background:gold, display:"block" }}
        />
      ))}
    </div>
  );
}

// ─── MAIN COMPONENT ───────────────────────────────────────────────────────────
export default function WheelzyAI() {
  const { T, isDark } = useTheme();
  const [messages, setMessages] = useState([
    { role:"assistant", content:"Hey! 👋 I'm your Wheelzy AI guide. Ready to help you get the best cash offer for your car — fast. What can I help you with?" },
  ]);
  const [input, setInput]     = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef             = useRef(null);
  const inputRef              = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior:"smooth" });
  }, [messages, loading]);

  async function sendMessage(text) {
    const msg = text || input.trim();
    if (!msg || loading) return;
    const next = [...messages, { role:"user", content:msg }];
    setMessages(next);
    setInput("");
    setLoading(true);
    try {
      const res  = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type":"application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: SYSTEM_PROMPT,
          messages: next.map(m => ({ role:m.role, content:m.content })),
        }),
      });
      const data = await res.json();
      const reply = data?.content?.[0]?.text || "Sorry, I couldn't get a response. Please try again.";
      setMessages([...next, { role:"assistant", content:reply }]);
    } catch {
      setMessages([...next, { role:"assistant", content:"Something went wrong. Please try again in a moment!" }]);
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  }

  function clearChat() {
    setMessages([{ role:"assistant", content:"Hey! 👋 I'm your Wheelzy AI guide. Ready to help you get the best cash offer for your car — fast. What can I help you with?" }]);
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&family=Cormorant:wght@500;600&display=swap');
        *, *::before, *::after { box-sizing:border-box; margin:0; padding:0; }
        .wz-scroll::-webkit-scrollbar { width:3px; }
        .wz-scroll::-webkit-scrollbar-thumb { background:rgba(201,168,76,0.25); border-radius:3px; }
        .wz-scroll { scrollbar-width:thin; scrollbar-color:rgba(201,168,76,0.25) transparent; }
        textarea { resize:none; }
      `}</style>

      <motion.div
        animate={{ background: T.bg }}
        transition={{ duration:0.35 }}
        style={{
          minHeight:"100vh",
          fontFamily:"'DM Sans',-apple-system,sans-serif",
          color: T.text,
          display:"flex",
          flexDirection:"column",
          alignItems:"center",
          padding:"28px 16px 0",
        }}
      >
        <div style={{ width:"100%", maxWidth:720, display:"flex", flexDirection:"column", height:"calc(100vh - 28px)" }}>

          {/* ── CARD WRAPPER ── */}
          <motion.div
            animate={{ background:T.surface, borderColor:T.border }}
            transition={{ duration:0.35 }}
            style={{
              flex:1,
              display:"flex",
              flexDirection:"column",
              border:`1px solid ${T.border}`,
              borderRadius:20,
              overflow:"hidden",
              boxShadow: isDark
                ? `0 0 60px ${T.glow}, 0 24px 48px rgba(0,0,0,0.4)`
                : `0 8px 40px rgba(0,0,0,0.1), 0 2px 8px rgba(0,0,0,0.06)`,
            }}
          >

            {/* ── CHAT HEADER ── */}
            <motion.div animate={{ background:T.surface2, borderColor:T.border }} transition={{ duration:0.35 }}
              style={{ padding:"16px 20px", borderBottom:`1px solid ${T.border}`, display:"flex", alignItems:"center", justifyContent:"space-between", flexShrink:0 }}>
              <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                {/* AI Avatar */}
                <div style={{ position:"relative" }}>
                  <div style={{
                    width:40, height:40, borderRadius:"50%",
                    background:`linear-gradient(135deg, ${T.gold}, ${T.goldLight})`,
                    display:"flex", alignItems:"center", justifyContent:"center",
                    boxShadow:`0 0 0 3px ${T.goldDim}`,
                  }}>
                    <Sparkles size={17} color="#fff" strokeWidth={2}/>
                  </div>
                  <span style={{
                    position:"absolute", bottom:1, right:1,
                    width:9, height:9, borderRadius:"50%",
                    background: T.green,
                    border:`2px solid ${T.surface2}`,
                  }}/>
                </div>
                <div>
                  <div style={{ fontSize:14, fontWeight:600, color:T.text, letterSpacing:"-0.01em" }}>Wheelzy AI</div>
                  <div style={{ fontSize:11, color:T.green, display:"flex", alignItems:"center", gap:4, fontWeight:500 }}>
                    <span style={{ width:5, height:5, borderRadius:"50%", background:T.green, display:"inline-block" }}/>
                    Online · Instant replies
                  </div>
                </div>
              </div>

              <div style={{ display:"flex", alignItems:"center", gap:8 }}>
             
                <motion.button whileHover={{ scale:1.05 }} whileTap={{ scale:0.95 }}
                  onClick={clearChat}
                  style={{
                    width:34, height:34, borderRadius:9,
                    background: T.iconBg, border:`1px solid ${T.iconBorder}`,
                    display:"flex", alignItems:"center", justifyContent:"center",
                    cursor:"pointer", color: T.iconDim,
                  }}>
                  <Trash2 size={13}/>
                </motion.button>
              </div>
            </motion.div>

            {/* ── MESSAGES ── */}
            <div className="wz-scroll" style={{ flex:1, overflowY:"auto", padding:"20px 20px 8px", display:"flex", flexDirection:"column", gap:16 }}>
              <AnimatePresence initial={false}>
                {messages.map((msg, i) => (
                  <motion.div key={i}
                    initial={{ opacity:0, y:10, scale:0.98 }}
                    animate={{ opacity:1, y:0, scale:1 }}
                    transition={{ duration:0.25, ease:"easeOut" }}
                    style={{ display:"flex", gap:10, flexDirection: msg.role==="user" ? "row-reverse" : "row", alignItems:"flex-end" }}
                  >
                    {/* Avatar */}
                    <div style={{
                      width:30, height:30, borderRadius:"50%", flexShrink:0,
                      display:"flex", alignItems:"center", justifyContent:"center",
                      background: msg.role==="assistant"
                        ? `linear-gradient(135deg, ${T.gold}, ${T.goldLight})`
                        : T.iconBg,
                      border: msg.role==="user" ? `1px solid ${T.border}` : "none",
                    }}>
                      {msg.role==="assistant"
                        ? <Sparkles size={12} color="#fff" strokeWidth={2.5}/>
                        : <User size={13} color={T.muted} strokeWidth={2}/>
                      }
                    </div>

                    {/* Bubble */}
                    <div style={{
                      maxWidth:"72%",
                      padding:"12px 16px",
                      borderRadius: msg.role==="assistant" ? "4px 16px 16px 16px" : "16px 4px 16px 16px",
                      fontSize:13.5,
                      lineHeight:1.65,
                      background: msg.role==="assistant" ? T.aiBubble : T.userBubble,
                      border: msg.role==="assistant" ? `1px solid ${T.aiBorder}` : "none",
                      color: msg.role==="user" ? "#fff" : T.text,
                      fontWeight: msg.role==="user" ? 500 : 400,
                    }}>
                      {msg.content}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {/* Typing indicator */}
              <AnimatePresence>
                {loading && (
                  <motion.div initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0 }}
                    style={{ display:"flex", gap:10, alignItems:"flex-end" }}>
                    <div style={{
                      width:30, height:30, borderRadius:"50%", flexShrink:0,
                      display:"flex", alignItems:"center", justifyContent:"center",
                      background:`linear-gradient(135deg, ${T.gold}, ${T.goldLight})`,
                    }}>
                      <Sparkles size={12} color="#fff" strokeWidth={2.5}/>
                    </div>
                    <div style={{
                      padding:"12px 16px",
                      borderRadius:"4px 16px 16px 16px",
                      background: T.aiBubble,
                      border:`1px solid ${T.aiBorder}`,
                    }}>
                      <TypingDots gold={T.gold}/>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div ref={bottomRef}/>
            </div>

            {/* ── QUICK PROMPTS ── */}
            <motion.div animate={{ borderColor:T.border }} transition={{ duration:0.35 }}
              style={{ padding:"12px 20px 8px", borderTop:`1px solid ${T.borderDim}`, flexShrink:0 }}>
              <div style={{ fontSize:10, fontWeight:600, color:T.muted, letterSpacing:"0.1em", textTransform:"uppercase", marginBottom:9 }}>
                Quick questions
              </div>
              <div style={{ display:"flex", gap:7, flexWrap:"wrap" }}>
                {QUICK_PROMPTS.map(({ label, icon:Icon }) => (
                  <motion.button key={label}
                    whileHover={{ y:-1, borderColor: T.gold, color: T.gold }}
                    whileTap={{ scale:0.97 }}
                    onClick={() => sendMessage(label)}
                    disabled={loading}
                    style={{
                      display:"flex", alignItems:"center", gap:6,
                      padding:"6px 11px",
                      borderRadius:8,
                      border:`1px solid ${T.border}`,
                      background: T.iconBg,
                      color: T.muted,
                      fontSize:11.5, fontWeight:500,
                      cursor: loading ? "not-allowed" : "pointer",
                      fontFamily:"inherit",
                      opacity: loading ? 0.5 : 1,
                      transition:"color 0.15s, border-color 0.15s",
                      whiteSpace:"nowrap",
                    }}>
                    <Icon size={11} strokeWidth={2}/>
                    {label}
                  </motion.button>
                ))}
              </div>
            </motion.div>

            {/* ── INPUT BAR ── */}
            <motion.div animate={{ background:T.surface2, borderColor:T.border }} transition={{ duration:0.35 }}
              style={{ padding:"14px 16px 16px", borderTop:`1px solid ${T.border}`, flexShrink:0 }}>
              <motion.div
                animate={{ background:T.inputBg, borderColor:T.border }}
                whileFocusWithin={{ borderColor: T.gold }}
                transition={{ duration:0.2 }}
                style={{
                  display:"flex", alignItems:"flex-end", gap:10,
                  background: T.inputBg,
                  border:`1px solid ${T.border}`,
                  borderRadius:14,
                  padding:"10px 10px 10px 16px",
                }}
              >
                <textarea
                  ref={inputRef}
                  value={input}
                  rows={1}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={e => { if(e.key==="Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); } }}
                  placeholder="Ask anything about selling your car…"
                  style={{
                    flex:1, border:"none", background:"transparent", outline:"none",
                    color: T.text, fontSize:13.5, fontFamily:"inherit",
                    lineHeight:1.55, maxHeight:120, minHeight:22,
                  }}
                />
                <motion.button
                  whileHover={{ scale: input.trim() && !loading ? 1.07 : 1 }}
                  whileTap={{ scale: input.trim() && !loading ? 0.93 : 1 }}
                  onClick={() => sendMessage()}
                  disabled={!input.trim() || loading}
                  style={{
                    width:36, height:36, borderRadius:10, border:"none",
                    background: input.trim() && !loading
                      ? `linear-gradient(135deg, ${T.gold}, ${T.goldLight})`
                      : T.iconBg,
                    display:"flex", alignItems:"center", justifyContent:"center",
                    cursor: input.trim() && !loading ? "pointer" : "not-allowed",
                    color: input.trim() && !loading ? "#fff" : T.muted,
                    flexShrink:0,
                    transition:"background 0.2s",
                  }}>
                  <Send size={14} strokeWidth={2.5}/>
                </motion.button>
              </motion.div>

            
            </motion.div>

          </motion.div>
        </div>
      </motion.div>
    </>
  );
}