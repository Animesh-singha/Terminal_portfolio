"use client";
import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";

export default function TerminalShell({ onCommand, pendingCommand, setPendingCommand }) {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([
    { type: "sys", text: "ANIMESH_OS v4.2.0-stable initialized." },
    { type: "sys", text: "Type 'help' to see available commands." }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (pendingCommand) {
      setIsTyping(true);
      let current = "";
      const chars = pendingCommand.split("");
      
      chars.forEach((char, i) => {
        setTimeout(() => {
          current += char;
          setInput(current);
          if (i === chars.length - 1) {
            setTimeout(() => {
              setHistory(prev => [...prev, { type: "user", text: `$ ${pendingCommand}` }]);
              onCommand(pendingCommand, addLine, setIsTyping);
              setInput("");
              setPendingCommand("");
            }, 300);
          }
        }, i * 100);
      });
    }
  }, [pendingCommand]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const addLine = (line) => {
    setHistory(prev => [...prev, line]);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !isTyping) {
      const cmd = input.trim();
      if (cmd) {
        setHistory(prev => [...prev, { type: "user", text: `$ ${cmd}` }]);
        onCommand(cmd, addLine, setIsTyping);
        setInput("");
      }
    }
  };

  return (
    <div 
      onClick={() => inputRef.current?.focus()}
      className="terminal-window h-[400px] flex flex-col font-mono text-sm border-terminal-green/20 cursor-text group"
    >
      <div className="bg-terminal-border/40 px-4 py-1 flex items-center justify-between border-b border-terminal-border/40 pointer-events-none">
        <div className="flex items-center gap-2">
           <span className="text-[10px] text-terminal-green/50 tracking-widest uppercase font-bold">Animesh_OS Terminal</span>
           {isTyping && (
             <div className="flex gap-1">
                <div className="w-1 h-1 bg-terminal-green rounded-full animate-bounce" style={{ animationDelay: "0s" }} />
                <div className="w-1 h-1 bg-terminal-green rounded-full animate-bounce" style={{ animationDelay: "0.2s" }} />
                <div className="w-1 h-1 bg-terminal-green rounded-full animate-bounce" style={{ animationDelay: "0.4s" }} />
             </div>
           )}
        </div>
        <div className="flex gap-1.5">
          <div className="w-2 h-2 rounded-full bg-red-500/30" />
          <div className="w-2 h-2 rounded-full bg-yellow-500/30" />
          <div className="w-2 h-2 rounded-full bg-terminal-green/30" />
        </div>
      </div>
      
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-1 custom-scrollbar scroll-smooth">
        {history.map((line, i) => (
          <div key={i} className={`
            ${line.type === "sys" ? "text-gray-500 italic" : ""}
            ${line.type === "user" ? "text-terminal-green font-bold" : ""}
            ${line.type === "output" ? "text-terminal-text" : ""}
            ${line.type === "error" ? "text-red-500/80" : ""}
            break-words whitespace-pre-wrap leading-relaxed
          `}>
             {line.text}
          </div>
        ))}
        
        {!isTyping && (
          <div className="flex items-center gap-2 text-terminal-green">
            <span className="font-bold text-terminal-green/80">{">"}</span>
            <div className="flex-1 flex items-center relative">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                className="w-full bg-transparent border-none outline-none focus:ring-0 p-0 text-sm caret-transparent"
                autoFocus
                spellCheck="false"
                autoComplete="off"
              />
              <div 
                className="absolute left-0 top-0 bottom-0 pointer-events-none flex items-center"
                style={{ left: `${input.length * 0.55}em` }}
              >
                <div className="w-2.5 h-4 bg-terminal-green animate-[terminal-cursor_1s_infinite]" />
              </div>
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes terminal-cursor {
          0%, 49% { opacity: 1; }
          50%, 100% { opacity: 0; }
        }
      `}</style>
    </div>
  );
}
