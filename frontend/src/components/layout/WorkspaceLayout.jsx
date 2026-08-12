import { motion } from "framer-motion";
import { Mic, Sparkles } from "lucide-react";

import MemoryPulse from "./MemoryPulse";
import Sidebar from "./Sidebar";
import TopBar from "./TopBar";

export default function WorkspaceLayout({
  children,
  memories = [],
  memorySaved = false,
  showMemoryPulse = false,
}) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#07080d] text-white">
      {/* Animated background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <motion.div
          animate={{
            x: [0, 80, -40, 0],
            y: [0, -50, 40, 0],
            scale: [1, 1.15, 0.95, 1],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-40 -top-40 h-[520px] w-[520px] rounded-full bg-violet-600/20 blur-[140px]"
        />

        <motion.div
          animate={{
            x: [0, -70, 50, 0],
            y: [0, 60, -30, 0],
            scale: [1, 0.9, 1.2, 1],
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-40 top-1/3 h-[500px] w-[500px] rounded-full bg-cyan-500/15 blur-[150px]"
        />

        <motion.div
          animate={{
            opacity: [0.15, 0.35, 0.15],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-[-220px] left-1/3 h-[500px] w-[500px] rounded-full bg-fuchsia-600/15 blur-[160px]"
        />

        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.018)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.018)_1px,transparent_1px)] bg-[size:34px_34px]" />
      </div>

      <div className="relative z-10 grid min-h-screen grid-cols-[288px_minmax(0,1fr)]">
        {/* Sidebar */}
        <aside className="sticky top-0 h-screen border-r border-white/10 bg-black/30 backdrop-blur-2xl">
          <Sidebar />
        </aside>

        {/* Main workspace */}
        <section className="min-w-0">
          {/* Top Bar */}
          <header className="sticky top-0 z-40 border-b border-white/10 bg-[#07080d]/70 backdrop-blur-2xl">
            <TopBar />
          </header>

          <div
            className={
              showMemoryPulse
                ? "grid min-h-[calc(100vh-64px)] grid-cols-[minmax(0,1fr)_320px]"
                : "min-h-[calc(100vh-64px)]"
            }
          >
            <motion.main
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="relative min-w-0 overflow-x-hidden"
            >
              {children}
            </motion.main>

            {showMemoryPulse && (
              <motion.aside
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4 }}
                className="border-l border-white/10 bg-black/20 backdrop-blur-2xl"
              >
                <MemoryPulse
                  memories={memories}
                  memorySaved={memorySaved}
                />
              </motion.aside>
            )}
          </div>
        </section>
      </div>

      {/* Neura status */}
      <div className="fixed bottom-7 left-[312px] z-40 hidden items-center gap-2 rounded-full border border-white/10 bg-black/40 px-4 py-2 text-xs text-white/60 backdrop-blur-xl lg:flex">
        <Sparkles size={13} className="text-violet-400" />
        <span>Neura is ready</span>
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
      </div>
    </div>
  );
}