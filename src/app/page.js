"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal as TerminalIcon, Cpu, Shield, Activity, HardDrive, Lock, ChevronRight } from "lucide-react";
import TerminalShell from "@/components/TerminalShell";
import Typewriter from "@/components/Typewriter";

export default function Page() {
  const [activeTab, setActiveTab] = useState("home");
  const [unlockedSections, setUnlockedSections] = useState(["home"]);
  const [showResume, setShowResume] = useState(false);
  const [pendingCommand, setPendingCommand] = useState("");
  const [terminalInput, setTerminalInput] = useState("");

  const simulateTyping = (fullCmd, addLine, setIsTyping) => {
    setIsTyping(true);
    let current = "";
    const chars = fullCmd.split("");
    
    chars.forEach((char, i) => {
      setTimeout(() => {
        current += char;
        // This is a bit tricky since we don't have direct access to the Terminal's internal input state here
        // But we can add a 'sys' line that looks like a user typed command once finished
        if (i === chars.length - 1) {
          setTimeout(() => {
            addLine({ type: "user", text: `$ ${fullCmd}` });
            setIsTyping(false);
            handleCommand(fullCmd, addLine, setIsTyping);
          }, 300);
        }
      }, i * 100);
    });
  };

  const handleCommand = (cmd, addLine, setIsTyping) => {
    const cleanCmd = cmd.trim().toLowerCase();
    
    const dispatchStaggered = (lines) => {
      setIsTyping(true);
      lines.forEach((line, i) => {
        setTimeout(() => {
          addLine({ type: "output", text: line });
          if (i === lines.length - 1) setIsTyping(false);
        }, (i + 1) * 350);
      });
    };

    switch (cleanCmd) {
      case "help":
        dispatchStaggered([
          "Available commands:",
          "  whoami      - About the system",
          "  experience  - Production summary",
          "  stack       - Technical arsenal",
          "  cat resume  - Open printable CV",
          "  ls          - List modules",
          "  run <mod>   - Load module (mem, ops, vault, etc)",
          "  run backup  - Trigger DB backup routine",
          "  run debug  - Access production logs",
          "  clear       - Reset system"
        ]);
        break;
      case "run edu":
        setActiveTab("education");
        setUnlockedSections(prev => [...new Set([...prev, "education"])]);
        dispatchStaggered(["Loading 'Academic Core' database...", "[DONE] Authorized access."]);
        break;
      case "run skill":
        setActiveTab("skills");
        setUnlockedSections(prev => [...new Set([...prev, "skills"])]);
        dispatchStaggered(["Syncing 'System Arsenal' skills matrix...", "[DONE] Protocols loaded."]);
        break;
      case "cat resume":
        setShowResume(true);
        dispatchStaggered(["Opening ATS-optimized resume view...", "Verifying A4 dimensions...", "[DONE]"]);
        break;
      case "whoami":
        dispatchStaggered([
          "ANIMESH SINGHA: SOFTWARE DEVELOPER @ YOFOREX",
          "TRANSCRIPTION: \"I take code to production, keep it running, and fix it when it breaks.\"",
          "FOCUS: Production Reliability & Deployment Ops"
        ]);
        break;
      case "experience":
        dispatchStaggered([
          "ROLE: Software Developer @ YoForex",
          "DURATION: Jan 2026 – Present",
          "IMPACT:",
          "- Managed production deployments & uptime",
          "- Built automated DB backup system (✓ Verified)",
          "- Resolved critical server memory leaks",
          "ACADEMIC_CORE: MCA (MAKAUT) | BCA (BIST)"
        ]);
        break;
      case "stack":
        dispatchStaggered([
          "ACTIVE_STACK:",
          "  [BACKEND] Node.js, FastAPI",
          "  [DATABASE] MySQL, PostgreSQL, Prisma",
          "  [INFRA] Nginx, PM2, Linux (Ubuntu), Git",
          "  [DEV] Python, JavaScript, Tailwind"
        ]);
        break;
      case "ls":
        dispatchStaggered([
          "DIRECTORY: /home/animesh",
          "  [MOD] builder",
          "  [MOD] operator",
          "  [MOD] vault",
          "  [MOD] education",
          "  [MOD] skills",
          "  [LOG] debugger"
        ]);
        break;
      case "run mem":
        setActiveTab("builder");
        setUnlockedSections(prev => [...new Set([...prev, "builder"])]);
        dispatchStaggered(["Loading 'The Builder' project memory...", "DONE."]);
        break;
      case "run ops":
        setActiveTab("operator");
        setUnlockedSections(prev => [...new Set([...prev, "operator"])]);
        dispatchStaggered(["Accessing 'The Operator' production dashboard...", "AUTHORIZED."]);
        break;
      case "run vault":
        setActiveTab("vault");
        setUnlockedSections(prev => [...new Set([...prev, "vault"])]);
        dispatchStaggered(["Accessing 'The Vault'...", "DECRYPTING... [AUTHORIZED]"]);
        break;
      case "run backup":
        dispatchStaggered([
          "[INIT] DB_BACKUP_SERVICE starting...",
          "[DB] Creating compressed production dump...",
          "[STORE] Transferring to secure archive layer...",
          "[STATUS] Backup SUCCESSFUL.",
          "Time: 2.3s"
        ]);
        break;
      case "run debug":
        setActiveTab("debugger");
        setUnlockedSections(prev => [...new Set([...prev, "debugger"])]);
        dispatchStaggered([
          "[LOG] Syncing with production logs...",
          "[ERROR] Prisma schema validation failed",
          "[FIX] Added env configuration",
          "[STATUS] Build successful",
          "---",
          "[ERROR] Application crashed (memory spike)",
          "[FIX] Restarted using PM2",
          "[STATUS] Stable"
        ]);
        break;
      case "hire":
        setActiveTab("hire");
        setUnlockedSections(prev => [...new Set([...prev, "hire"])]);
        dispatchStaggered(["Executing hire_routine.sh...", "VERIFYING PROOF ASSETS...", "[SUCCESS]"]);
        break;
      case "clear":
        window.location.reload();
        break;
      default:
        addLine({ type: "error", text: `Command '${cmd}' not found. Type 'help'.` });
    }
  };

  const navigateTo = (tab) => {
    if (unlockedSections.includes(tab) || tab === "home") {
      setActiveTab(tab);
    }
  };

  const handleVaultClick = (tab) => {
    if (tab === "home") {
      setActiveTab("home");
      return;
    }
    
    if (unlockedSections.includes(tab)) {
      setActiveTab(tab);
    } else {
      // Trigger a logic hint or terminal error if user clicks locked module
      // For now, we just don't navigate, forcing them to use the terminal as intended for the "Elite" flow.
    }
  };

  return (
    <main className="min-h-screen p-4 md:p-12 max-w-7xl mx-auto space-y-12">
      {/* HUD Header */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-terminal-green/20 pb-8 relative">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
             <div className="w-3 h-3 bg-terminal-green rounded-full animate-pulse shadow-[0_0_10px_rgba(0,255,65,0.5)]" />
             <h1 className="text-3xl font-bold tracking-tighter uppercase glitch-text">Animesh_Singha</h1>
          </div>
          <div className="flex flex-col gap-1">
             <p className="text-sm font-bold text-terminal-green/90 uppercase tracking-widest font-mono">
                Software Developer @ YoForex
             </p>
             <p className="text-[10px] text-gray-500 font-mono uppercase">
                Backend & Deployment Specialist | Jan 2026 – Present_
             </p>
             <p className="text-[10px] text-terminal-green/70 font-mono italic mt-1 font-bold">
                "I take code to production, keep it running, and fix it when it breaks."
             </p>
          </div>
        </div>
        
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex gap-4 text-[10px] font-mono text-terminal-green/60 hidden lg:flex">
            <div className="border border-terminal-green/10 p-2 rounded bg-terminal-green/5">
               SYS_UPTIME: 99.9%
            </div>
            <div className="border border-terminal-green/10 p-2 rounded bg-terminal-green/5">
               LOC: SYSTEM_BACKEND
            </div>
          </div>
          <div className="flex gap-2">
             <button 
               onClick={() => setShowResume(true)}
               className="px-4 py-2 border border-terminal-green text-terminal-green text-[10px] font-bold uppercase transition-all hover:bg-terminal-green hover:text-black shadow-[0_0_10px_rgba(0,255,65,0.1)]"
             >
               [ DOWNLOAD CV ]
             </button>
             <a href="https://github.com/Animesh-singha" target="_blank" rel="noopener noreferrer" className="px-4 py-2 border border-terminal-border text-gray-400 text-[10px] font-bold uppercase hover:text-terminal-green hover:border-terminal-green transition-all">
                [ GITHUB ]
             </a>
             <a href="mailto:singhaanimesh216@gmail.com" className="px-4 py-2 border border-terminal-border text-gray-400 text-[10px] font-bold uppercase hover:text-terminal-green hover:border-terminal-green transition-all">
                [ CONTACT ]
             </a>
          </div>
        </div>
      </header>

      {/* Main Terminal Interface */}
      <div className="grid lg:grid-cols-3 gap-8 items-start">
        {/* Left Side: Terminal & Navigation */}
        <div className="lg:col-span-1 space-y-6">
           <TerminalShell onCommand={handleCommand} pendingCommand={pendingCommand} setPendingCommand={setPendingCommand} />
           
           <div className="terminal-window p-6 space-y-4 rounded-md border-terminal-dim/30">
              <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-2 font-bold px-1">System_Module_Loader</p>
              <nav className="flex flex-col gap-1.5">
                {[
                  { id: "home", label: "home" },
                  { id: "builder", label: "builder" },
                  { id: "operator", label: "operator" },
                  { id: "vault", label: "vault" },
                  { id: "education", label: "education" },
                  { id: "skills", label: "skills" },
                  { id: "debugger", label: "debugger" },
                  { id: "hire", label: "hire" }
                ].map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => handleVaultClick(tab.id)}
                    className={`text-left px-4 py-2 text-[11px] font-mono flex items-center justify-between transition-all group border ${
                      activeTab === tab.id ? "bg-terminal-green text-black border-terminal-green font-bold shadow-[0_0_15px_rgba(0,255,65,0.3)]" : 
                      unlockedSections.includes(tab.id) || tab.id === "home" ? "text-terminal-green border-terminal-green/20 hover:bg-terminal-green/5" :
                      "text-terminal-green/30 border-terminal-green/5 hover:border-terminal-green/10 cursor-not-allowed"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                       <span className="opacity-0 group-hover:opacity-100 transition-opacity">{">"}</span>
                       <span>{tab.label.toUpperCase()}</span>
                    </div>
                    <span className="text-[9px] uppercase font-bold tracking-tighter">
                       {activeTab === tab.id ? "[ACTIVE]" : unlockedSections.includes(tab.id) ? "[LOADED]" : "[LOCKED]"}
                    </span>
                  </button>
                ))}
              </nav>
              <div className="mt-4 p-2 bg-terminal-green/5 border border-terminal-green/10 rounded flex items-center gap-2">
                 <div className="w-1.5 h-1.5 bg-terminal-green rounded-full animate-pulse" />
                 <p className="text-[9px] text-terminal-green/60 font-mono italic">"Terminal unlock required for module access."</p>
              </div>
           </div>

           {/* Quick Status Panel */}
           <div className="terminal-window p-4 bg-terminal-green/[0.02] border-terminal-green/10 space-y-3">
              <div className="flex justify-between items-center pb-2 border-b border-terminal-green/5">
                 <span className="text-[9px] font-bold text-gray-500 uppercase tracking-widest font-mono">$ experience --quick</span>
                 <Activity size={12} className="text-terminal-green/40" />
              </div>
              <div className="space-y-2 font-mono text-[10px]">
                 <div className="flex justify-between">
                    <span className="text-gray-500">ROLE:</span>
                    <span className="text-terminal-green">Software Developer</span>
                 </div>
                 <div className="flex justify-between">
                    <span className="text-gray-500">CO:</span>
                    <span className="text-terminal-green">YoForex</span>
                 </div>
                 <div className="flex justify-between">
                    <span className="text-gray-500">FOCUS:</span>
                    <span className="text-terminal-green">Backend & Ops</span>
                 </div>
                 <div className="flex justify-between">
                    <span className="text-gray-500">STATUS:</span>
                    <span className="text-terminal-green font-bold animate-pulse">[ PRODUCTION_READY ]</span>
                 </div>
              </div>
           </div>
        </div>

        {/* Dynamic Content Area */}
        <div className="lg:col-span-2 min-h-[500px]">
           <AnimatePresence mode="wait">
             {activeTab === "home" && (
               <motion.div
                 key="home"
                 initial={{ opacity: 0, x: 20 }}
                 animate={{ opacity: 1, x: 0 }}
                 exit={{ opacity: 0, x: -20 }}
                 className="space-y-6"
               >
                             <div className="terminal-window p-8 rounded-lg border-terminal-green/10 relative overflow-hidden">
                     <div className="absolute top-0 right-0 p-2 opacity-5">
                        <Activity size={120} />
                     </div>
                     <h2 className="text-2xl font-bold text-terminal-green mb-6 border-b border-terminal-green/10 pb-4 uppercase tracking-tighter">CORE_CAPABILITY_SUMMARY_</h2>
                     
                     <div className="grid md:grid-cols-3 gap-8 relative z-10 font-mono">
                        {/* Column 1: Experience */}
                        <div className="space-y-4">
                           <p className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">[ EXPERIENCE_SNAPSHOT ]</p>
                           <div className="text-xs space-y-3 text-gray-400">
                              <p><span className="text-terminal-green uppercase font-bold">•</span> Software Developer @ YoForex</p>
                              <p><span className="text-terminal-green uppercase font-bold">•</span> Managed production uptime</p>
                              <p><span className="text-terminal-green uppercase font-bold">•</span> Built auto-backup systems</p>
                           </div>
                        </div>
                        
                        {/* Column 2: Stack */}
                        <div className="space-y-4">
                           <p className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">[ TECH_USED_IN_PRO ]</p>
                           <div className="flex flex-wrap gap-2">
                             {["Node.js", "FastAPI", "MySQL", "Prisma", "PM2", "Nginx", "Linux"].map(tech => (
                               <span key={tech} className="px-2 py-0.5 border border-terminal-green/10 text-[9px] text-terminal-green bg-terminal-green/5">
                                 {tech}
                               </span>
                             ))}
                           </div>
                        </div>

                        {/* Column 3: Health */}
                        <div className="space-y-4">
                           <p className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">[ SYSTEM_HEALTH_PRO ]</p>
                           <div className="space-y-4">
                              <div className="space-y-1">
                                 <div className="flex justify-between text-[9px] text-gray-600">
                                    <span>RELIABILITY</span>
                                    <span className="text-terminal-green">99.99%</span>
                                 </div>
                                 <div className="h-1 bg-terminal-dim/20 w-full overflow-hidden">
                                    <div className="h-full bg-terminal-green/40 w-[99%]" />
                                 </div>
                              </div>
                              <div className="space-y-1">
                                 <div className="flex justify-between text-[9px] text-gray-600">
                                    <span>DB_LATENCY</span>
                                    <span className="text-yellow-500">24ms</span>
                                 </div>
                                 <div className="h-1 bg-terminal-dim/20 w-full overflow-hidden">
                                    <div className="h-full bg-yellow-500/30 w-[15%]" />
                                 </div>
                              </div>
                              <div className="flex items-center gap-2 text-[9px] text-terminal-green/60 pt-1">
                                 <div className="w-1.5 h-1.5 bg-terminal-green rounded-full animate-pulse" />
                                 <span className="italic uppercase">verified_production_ready</span>
                              </div>
                           </div>
                        </div>
                     </div>

                     <div className="mt-8 pt-6 border-t border-terminal-border/40 text-[11px] text-gray-500 leading-relaxed italic">
                        "Production readiness isn't a buzzword for me. It's my daily workflow at YoForex."
                     </div>
                     <p className="mt-6 text-[10px] text-terminal-green font-bold animate-pulse">
                        {">"} Type 'help' for technical drill-down or unlock modules via sidebar.
                     </p>
                  </div>
               </motion.div>
             )}

              {activeTab === "builder" && <DeveloperSection />}
              {activeTab === "operator" && <OperatorSection onCommand={handleCommand} simulateTyping={simulateTyping} />}
              {activeTab === "vault" && <VaultSection />}
              {activeTab === "education" && <EducationSection />}
              {activeTab === "skills" && <SkillsSection />}
              {activeTab === "debugger" && <DebuggerSection />}
              {activeTab === "hire" && <HireSection />}

           </AnimatePresence>
        </div>
      </div>
      {/* Resume Modal */}
      <AnimatePresence>
        {showResume && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/95 backdrop-blur-md"
          >
            <div id="resume-print-area" className="bg-white text-black w-full max-w-4xl max-h-[90vh] overflow-y-auto p-4 md:p-8 rounded shadow-2xl relative font-sans leading-tight">
              <button 
                onClick={() => setShowResume(false)}
                className="absolute top-2 right-2 p-1 text-gray-400 hover:text-black transition-colors font-mono text-[9px] no-print"
              >
                 [ EXIT ]
              </button>
              
              <div className="border-b-2 border-black pb-1 mb-2 text-center">
                 <h2 className="text-xl font-extrabold uppercase tracking-tighter">Animesh Singha</h2>
                 <p className="text-[12px] font-bold text-gray-700">Software Developer &bull; Backend & Deployment</p>
                 <p className="text-[9px] text-gray-500 font-mono">
                    8388085262 | singhaanimesh216@gmail.com | github.com/Animesh-singha
                 </p>
              </div>
              <div className="space-y-3">
                 <section className="border-b border-gray-100 pb-1">
                    <h3 className="text-[10px] font-bold uppercase text-gray-400 mb-0.5 tracking-widest">Professional Impact</h3>
                    <p className="text-[9px]">
                       I take code to production, keep it running, and fix it when it breaks. 
                       Specialized in server management & automated stability systems.
                    </p>
                 </section>

                 <section className="border-b border-gray-100 pb-1">
                    <h3 className="text-[10px] font-bold uppercase text-gray-400 mb-0.5 tracking-widest">Experience</h3>
                    <div className="space-y-2 mt-1">
                       <div>
                          <div className="flex justify-between font-bold text-[10px]">
                             <span>Software Developer &bull; YoForex</span>
                             <span>2026 – Pres</span>
                          </div>
                          <ul className="list-disc list-inside text-[9px] italic text-gray-600">
                             <li>Managed production deployments, PM2 processes, and uptime at YoForex.</li>
                             <li>Built automated database backup systems & resolved critical server leaks.</li>
                          </ul>
                       </div>
                       <div>
                          <div className="flex justify-between font-bold text-[10px]">
                             <span>Cyber Security Intern &bull; Acmegrade</span>
                             <span>2024</span>
                          </div>
                          <ul className="list-disc list-inside text-[9px] italic text-gray-600">
                             <li>Performed web penetration testing and network traffic analysis using SQLMap/Wireshark.</li>
                          </ul>
                       </div>
                    </div>
                 </section>

                 <section className="border-b border-gray-100 pb-1">
                    <h3 className="text-[10px] font-bold uppercase text-gray-400 mb-0.5 tracking-widest">Arsenal</h3>
                    <div className="grid grid-cols-4 gap-2 text-[9px] italic uppercase">
                       <div><strong>Backend:</strong> Node, FastAPI, Python, PM2</div>
                       <div><strong>Data:</strong> MySQL, Postgres, Prisma</div>
                       <div><strong>Infra:</strong> Linux, Nginx, Git, CI/CD</div>
                       <div><strong>Sec:</strong> SQLMap, Wireshark, SQLi</div>
                    </div>
                 </section>

                 <section className="border-b border-gray-100 pb-1">
                    <h3 className="text-[10px] font-bold uppercase text-gray-400 mb-0.5 tracking-widest">Education</h3>
                    <div className="text-[10px]">
                       <strong>MCA (2022-2024):</strong> B.P. Poddar Institute of Management and Technology (MAKAUT)
                    </div>
                 </section>

                 <section>
                    <h3 className="text-[10px] font-bold uppercase text-gray-400 mb-0.5 tracking-widest">Project Focus</h3>
                    <div className="grid grid-cols-2 gap-4 mt-1">
                       <div>
                          <p className="font-bold text-[9px] uppercase">Alzheimer’s Detection</p>
                          <p className="text-[8px] text-gray-500 italic">ML pipeline for medical diagnostics.</p>
                       </div>
                       <div>
                          <p className="font-bold text-[9px] uppercase">Network Intrusion</p>
                          <p className="text-[8px] text-gray-500 italic">Automated threat detection architecture.</p>
                       </div>
                    </div>
                 </section>
              </div>

              <div className="mt-8 text-center no-print">
                 <button 
                   onClick={() => window.print()} 
                   className="px-6 py-2 bg-black text-white text-xs font-bold rounded hover:opacity-80 transition-opacity"
                 >
                    PRINT_TO_PDF_FOR_ATS
                 </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

function DeveloperSection() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
       <div className="flex items-center gap-2 text-terminal-green border-b border-terminal-green/10 pb-4">
          <Cpu size={24} />
          <h2 className="text-xl font-bold uppercase tracking-widest">Memories: The Builder</h2>
       </div>
       <div className="grid md:grid-cols-2 gap-6">
          <ProjectCard 
            title="Alzheimer’s Detection Pipeline" 
            desc="ML model for medical data analysis and detection." 
            stack={["Python", "ML_ENG", "Optimization"]}
            links={{ gh: "https://github.com/Animesh-singha", live: "#" }}
          />
          <ProjectCard 
            title="Network Intrusion System" 
            desc="Automated threat detection architecture using NSL-KDD." 
            stack={["SecOps", "Analysis", "Automation"]}
            links={{ gh: "https://github.com/Animesh-singha", live: "#" }}
          />
       </div>
    </motion.div>
  );
}

function ProjectCard({ title, desc, stack, links }) {
   return (
     <div className="terminal-window p-6 hover:border-terminal-green/30 transition-all group flex flex-col justify-between h-full">
        <div>
           <h3 className="text-terminal-green font-bold mb-2 group-hover:glitch-text">{title}</h3>
           <p className="text-xs text-gray-400 mb-4 font-mono">{desc}</p>
           <div className="flex gap-2 flex-wrap mb-6">
              {stack.map(s => <span key={s} className="px-2 py-0.5 border border-terminal-green/20 text-[9px] text-terminal-green/60 uppercase font-bold">{s}</span>)}
           </div>
        </div>
        <div className="flex items-center gap-4 pt-4 border-t border-terminal-border/40">
           <a href={links.gh} target="_blank" rel="noopener noreferrer" className="text-[10px] font-mono font-bold text-gray-500 hover:text-terminal-green transition-colors flex items-center gap-1.5">
              [GITHUB__ARCHIVE]
           </a>
           <a href={links.live} className="text-[10px] font-mono font-bold text-gray-500 hover:text-terminal-green transition-colors flex items-center gap-1.5">
              [LIVE__PROTOTYPE]
           </a>
        </div>
     </div>
   )
}

function OperatorSection({ onCommand, simulateTyping }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
       <div className="flex items-center gap-2 text-terminal-green border-b border-terminal-green/10 pb-4">
          <Activity size={24} />
          <h2 className="text-xl font-bold uppercase tracking-widest">Dashboard: The Operator</h2>
       </div>
       <div className="terminal-window p-6 space-y-8 bg-black/40 relative">
          <div className="absolute top-2 right-4 text-[9px] font-bold text-terminal-green/40 uppercase tracking-widest font-mono">
             capability_validated: true
          </div>
          <div className="grid md:grid-cols-2 gap-8">
             <div className="space-y-4">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-widest px-1">[ PRODUCTION SET_MONITOR ]</p>
                <div className="border border-terminal-green/10 p-4 space-y-3 text-[10px] font-mono bg-terminal-green/5">
                   {[
                     { name: "yoforex-api", cpu: "0.4%", mem: "128MB", uptime: "2d 14h", load: 42 },
                     { name: "pricing-engine", cpu: "0.2%", mem: "96MB", uptime: "5d 2h", load: 68 }
                   ].map(svc => (
                     <div key={svc.name} className="space-y-1">
                        <div className="flex justify-between items-center text-terminal-green/80">
                           <div className="flex items-center gap-2">
                              <div className="w-1.5 h-1.5 bg-terminal-green rounded-full animate-pulse" />
                              <span className="font-bold">{svc.name}</span>
                              <span className="text-[8px] opacity-60">ONLINE</span>
                           </div>
                           <span className="text-[9px]">{svc.uptime}</span>
                        </div>
                        <div className="flex gap-4 text-[8px] text-gray-500">
                           <span>CPU: {svc.cpu}</span>
                           <span>MEM: {svc.mem}</span>
                        </div>
                        <div className="h-0.5 bg-terminal-dim/30 w-full rounded-full overflow-hidden">
                           <div className="h-full bg-terminal-green/60" style={{ width: `${svc.load}%` }} />
                        </div>
                     </div>
                   ))}
                </div>

                <div className="mt-4 p-4 border border-terminal-green/10 bg-black/40 text-[9px] font-mono space-y-1 text-gray-500">
                   <p className="text-terminal-green/60 font-bold mb-2">LATEST_OPS_LOG:</p>
                   <p>{">"} [2026-03-24] Resolved server memory leak in yoforex-api</p>
                   <p>{">"} [2026-03-23] Automated daily DB rotation & backup sync</p>
                </div>
             </div>
             
             <div className="space-y-4">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-widest px-1">[ BACKUP SYSTEM ]</p>
                <div className="border border-terminal-green/10 p-5 rounded bg-terminal-green/[0.03] space-y-4">
                   <div className="flex justify-between items-start">
                      <div className="space-y-1">
                         <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-terminal-green rounded-full shadow-[0_0_8px_rgba(0,255,65,0.6)]" />
                            <span className="text-[10px] font-bold text-terminal-green">STATUS: ACTIVE</span>
                         </div>
                         <p className="text-[8px] text-gray-500 font-mono">SCHEDULE: DAILY (02:00 AM)</p>
                      </div>
                      <div className="text-right">
                         <p className="text-[9px] font-bold text-white">✔ SUCCESS</p>
                         <p className="text-[7px] text-gray-500 uppercase">Last Run: Today 02:00 AM</p>
                      </div>
                   </div>
                   
                   <div className="grid grid-cols-2 gap-2 text-[8px] font-mono">
                      <div className="p-2 border border-terminal-green/5 bg-black/20">
                         <p className="text-gray-600 mb-1">STORAGE:</p>
                         <p className="text-terminal-green">✔ SECURE_ARCHIVE</p>
                      </div>
                      <div className="p-2 border border-terminal-green/5 bg-black/20">
                         <p className="text-gray-600 mb-1">RECOVERY:</p>
                         <p className="text-terminal-green">✔ READY</p>
                      </div>
                   </div>

                   <button 
                     onClick={() => {
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                        setTimeout(() => setPendingCommand("run backup"), 500);
                     }}
                     className="w-full py-2 border border-terminal-green/30 text-terminal-green text-[9px] font-bold uppercase hover:bg-terminal-green hover:text-black transition-all group"
                   >
                      [ RUN BACKUP LOG ]
                   </button>
                   
                   <p className="text-[8px] text-gray-500 italic text-center px-2 leading-relaxed">
                      "Developed automated dump & sync architecture for secondary secure storage at YoForex."
                   </p>
                </div>
             </div>
          </div>
       </div>
    </motion.div>
  );
}

function VaultSection() {
  const certificates = [
    { title: "Cyber Security Internship", issuer: "Acmegrade", date: "Nov 2024", file: "https://drive.google.com/file/d/1ew-AJ267GC9kNARRN_-OE8WNG3A4lvZT/view?usp=drive_link", type: "CRD_MAIN" },
    { title: "Nmap Essentials", issuer: "Mind-luster", date: "2024", file: "https://drive.google.com/file/d/1ETxgT8_8A0g1EQEJ8HULI8fXnH6vc-Fb/view?usp=drive_link", type: "NET_SCAN" },
    { title: "SQL Injection Mastery", issuer: "EC-Council", date: "2024", file: "https://drive.google.com/file/d/1grrnwecCKDyn34cAWZPvZf3nGuEDNbv9/view?usp=drive_link", type: "SEC_INJ" },
    { title: "Online Social Media Safety", issuer: "NPTEL / IIT", date: "2024", file: "https://drive.google.com/file/d/1p9y6EsGEIWoxRPKQr67QqIjkTAz7YJ7f/view?usp=drive_link", type: "SOC_SEC" }
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
       <div className="flex items-center gap-2 text-terminal-green border-b border-terminal-green/10 pb-4 text-center">
          <Shield size={24} />
          <h2 className="text-xl font-bold uppercase tracking-widest">The Vault: Certified Credentials</h2>
       </div>
       <div className="grid md:grid-cols-2 gap-6">
          {certificates.map((cert, i) => (
            <div key={i} className="terminal-window p-6 hover:border-terminal-green/40 transition-all group relative overflow-hidden flex flex-col justify-between">
               <div className="absolute top-0 right-0 p-2 text-[8px] font-bold text-terminal-green/30 font-mono">
                  [{cert.type}]
               </div>
               <div className="space-y-3">
                  <div className="flex items-center gap-3">
                     <div className="p-2 border border-terminal-green/20 bg-terminal-green/5 text-terminal-green">
                        <Shield size={20} className="group-hover:animate-pulse" />
                     </div>
                     <div>
                        <h3 className="text-xs font-bold text-white group-hover:text-terminal-green transition-colors uppercase tracking-tight">{cert.title}</h3>
                        <p className="text-[10px] text-gray-500 font-mono">{cert.issuer} | {cert.date}</p>
                     </div>
                  </div>
                  <div className="mt-4 p-3 bg-black/40 border border-terminal-border/20 rounded font-mono text-[9px] text-gray-400">
                     <div className="flex justify-between mb-1">
                        <span>INTEGRITY_HASH:</span>
                        <span className="text-terminal-green/60">SHA-256_{Math.random().toString(16).slice(2, 10)}</span>
                     </div>
                     <div className="flex justify-between">
                        <span>STATUS:</span>
                        <span className="text-terminal-green font-bold">[VERIFIED]</span>
                     </div>
                  </div>
               </div>
               <a 
                 href={cert.file} 
                 target="_blank" 
                 rel="noopener noreferrer"
                 className="mt-6 block w-full py-2 border border-terminal-green text-terminal-green text-center text-[10px] font-bold uppercase hover:bg-terminal-green hover:text-black transition-all relative z-10"
               >
                  Decrypt & Download_Asset
               </a>
               <div className="absolute inset-0 bg-terminal-green/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none flex items-center justify-center">
                  <span className="text-[10px] text-terminal-green font-bold animate-pulse">AUTHORIZING_ACCESS...</span>
               </div>
            </div>
          ))}
       </div>
    </motion.div>
  );
}

function EducationSection() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
       <div className="flex items-center gap-2 text-terminal-green border-b border-terminal-green/10 pb-4">
          <ChevronRight size={24} />
          <h2 className="text-xl font-bold uppercase tracking-widest">Academic Core: Knowledge Base</h2>
       </div>
       <div className="space-y-4">
          <div className="terminal-window p-6 border-l-2 border-terminal-green/40 bg-terminal-green/[0.02]">
             <div className="flex justify-between items-start mb-2">
                <h3 className="text-sm font-bold text-white uppercase tracking-tight">Master of Computer Applications (MCA)</h3>
                <span className="text-[10px] text-terminal-green font-mono">2022 – 2024</span>
             </div>
             <p className="text-[11px] text-gray-500 font-mono mb-2 italic">B.P. Poddar Institute of Management and Technology (MAKAUT)_</p>
          </div>
          <div className="terminal-window p-6 border-l-2 border-terminal-green/20 bg-terminal-green/[0.01]">
             <div className="flex justify-between items-start mb-2">
                <h3 className="text-sm font-bold text-white uppercase tracking-tight">Bachelor of Computer Applications (BCA)</h3>
                <span className="text-[10px] text-terminal-green font-mono">2019 – 2022</span>
             </div>
             <p className="text-[11px] text-gray-500 font-mono mb-2 italic">Bengal Institute of Science & Technology_</p>
          </div>
       </div>
    </motion.div>
  );
}

function SkillsSection() {
  const categories = [
    { title: "Backend Systems", skills: ["Node.js", "Express", "FastAPI", "Python", "PM2", "JS"] },
    { title: "Database Layer", skills: ["MySQL", "PostgreSQL", "Prisma", "DB_Automation"] },
    { title: "Infrastructure", skills: ["Linux (Ubuntu)", "Nginx", "Git / GitHub", "CI/CD_Sync"] },
    { id: "sec", title: "Security Arsenal", skills: ["SQLMap", "Wireshark", "Pen-testing", "SQLi/XSS"] }
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
       <div className="flex items-center gap-2 text-terminal-green border-b border-terminal-green/10 pb-4">
          <Cpu size={24} />
          <h2 className="text-xl font-bold uppercase tracking-widest">System Arsenal: Protocol Mastery</h2>
       </div>
       <div className="grid md:grid-cols-2 gap-4">
          {categories.map((cat, i) => (
            <div key={i} className={`terminal-window p-5 border-l-2 transition-all hover:border-terminal-green/40 bg-black/20 ${cat.id === "sec" ? "border-red-900/40" : "border-terminal-green/20"}`}>
               <h3 className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em] mb-4">{cat.title}</h3>
               <div className="flex flex-wrap gap-2">
                  {cat.skills.map(skill => (
                    <span key={skill} className="px-2 py-1 border border-terminal-green/10 text-[10px] text-terminal-green/80 font-mono bg-terminal-green/5">
                       {skill}
                    </span>
                  ))}
               </div>
            </div>
          ))}
       </div>
       <div className="mt-8 pt-4 border-t border-terminal-border/20 text-[10px] text-gray-500 italic font-mono">
          {">"} All protocols verified via security audits and production deployments.
       </div>
    </motion.div>
  );
}

function DebuggerSection() {
  const [filter, setFilter] = useState("ALL");
  
  const logs = [
    { tag: "FIX_RESTORE", problem: "Service downtime / memory leak", fix: "Optimized PM2 process handling", category: "SERVER" },
    { tag: "ENV_VAL", problem: "Build failures on Linux staging", fix: "CI/CD dependency refinement", category: "DEPLOYMENT" },
    { tag: "DB_OPT", problem: "High latency spikes", fix: "Query execution & pool optimization", category: "DATABASE" },
    { tag: "SEC_PATCH", problem: "Insecure Nginx response headers", fix: "Hardened security config", category: "SERVER" }
  ];

  const filteredLogs = filter === "ALL" ? logs : logs.filter(l => l.category === filter);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
       <div className="flex items-center gap-2 text-terminal-green border-b border-terminal-green/10 pb-4">
          <HardDrive size={24} />
          <h2 className="text-xl font-bold uppercase tracking-widest">⚠ DEBUG LOGS (Production Issues)</h2>
       </div>

       <div className="flex gap-2 no-print overflow-x-auto pb-2">
          {["ALL", "SERVER", "DATABASE", "DEPLOYMENT"].map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-3 py-1 text-[10px] font-mono border transition-all ${
                filter === cat 
                  ? "bg-terminal-green text-black border-terminal-green font-bold" 
                  : "text-terminal-green/60 border-terminal-green/10 hover:border-terminal-green/30"
              }`}
            >
              [{cat}]
            </button>
          ))}
       </div>

       <div className="space-y-4">
          {filteredLogs.map((item, i) => (
             <div key={i} className="terminal-window p-4 border-l-2 border-red-900/40 hover:border-terminal-green/40 transition-all cursor-pointer group">
                <div className="flex justify-between items-start mb-2">
                   <p className="text-[9px] font-bold text-red-500/60 tracking-widest uppercase">[{item.tag}]</p>
                   <span className="text-[8px] text-gray-600 font-mono">CATEGORY: {item.category}</span>
                </div>
                <div className="space-y-2">
                   <div className="flex items-center gap-2">
                      <span className="text-red-500/80 text-[10px]">[ERROR]</span>
                      <p className="text-xs text-terminal-text leading-tight">{item.problem}</p>
                   </div>
                   <div className="flex items-center gap-2">
                      <span className="text-terminal-green/80 text-[10px]">[FIX]</span>
                      <p className="text-[11px] text-gray-400 italic leading-tight">{item.fix}</p>
                   </div>
                   <div className="flex justify-end">
                      <div className="text-[10px] text-terminal-green font-bold uppercase tracking-tighter shadow-sm">Verified ✔</div>
                   </div>
                </div>
             </div>
          ))}
       </div>
    </motion.div>
  );
}

function HireSection() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
       <div className="flex items-center gap-2 text-terminal-green border-b border-terminal-green/10 pb-4">
          <Shield size={24} />
          <h2 className="text-xl font-bold uppercase">Initiate: Hire Routine</h2>
       </div>
       <div className="terminal-window p-8 text-center space-y-6 bg-terminal-green/5 border-terminal-green/10">
          <div className="w-16 h-16 bg-terminal-green/10 border border-terminal-green/40 rounded-full flex items-center justify-center mx-auto mb-6">
             <Lock size={32} className="text-terminal-green" />
          </div>
          <h3 className="text-2xl font-bold uppercase tracking-widest text-white">System Unlocked</h3>
          <p className="text-sm text-gray-400 max-w-md mx-auto">Assets are verified and ready for deployment into your engineering team.</p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
             <a href="mailto:singhaanimesh216@gmail.com" className="px-8 py-3 bg-terminal-green text-black font-bold uppercase text-xs hover:scale-105 transition-all tracking-widest">CON_INITIATE</a>
             <button onClick={() => setShowResume(true)} className="px-8 py-3 border border-terminal-green text-terminal-green font-bold uppercase text-xs hover:bg-terminal-green/10 transition-all tracking-widest">RESUME_GET.PDF</button>
          </div>
          <div className="pt-8 border-t border-terminal-border/20 flex justify-center gap-8 text-[10px] font-bold text-gray-600">
             <a href="https://linkedin.com/in/animesh-singha" target="_blank" rel="noopener noreferrer" className="hover:text-terminal-green transition-colors select-none tracking-widest">LINKEDIN_SYS</a>
             <a href="https://github.com/Animesh-singha" target="_blank" rel="noopener noreferrer" className="hover:text-terminal-green transition-colors select-none tracking-widest">GITHUB_ARCHIVE</a>
          </div>
       </div>
    </motion.div>
  );
}
