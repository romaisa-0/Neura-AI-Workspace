import {
  Apple,
  Bot,
  Brain,
  ChevronRight,
  FolderKanban,
  Home,
  LoaderCircle,
  MessageSquare,
  Mic,
  Network,
  Plus,
  Settings,
  Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

import { getSidebarWorkspaceData } from "../../services/workspaceService";

function formatUpdatedAt(value) {
  if (!value) return "";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return value;

  const elapsedMs = Date.now() - date.getTime();
  const elapsedMinutes = Math.max(0, Math.floor(elapsedMs / 60000));

  if (elapsedMinutes < 1) return "Now";
  if (elapsedMinutes < 60) return `${elapsedMinutes}m`;

  const elapsedHours = Math.floor(elapsedMinutes / 60);

  if (elapsedHours < 24) return `${elapsedHours}h`;

  const elapsedDays = Math.floor(elapsedHours / 24);

  if (elapsedDays < 7) return `${elapsedDays}d`;

  return date.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
  });
}

const navigation = [
  {
    title: "Think",
    icon: Home,
    path: "/",
  },
  {
    title: "Memory Atlas",
    icon: Network,
    path: "/memory-atlas",
  },
  {
    title: "Projects",
    icon: FolderKanban,
    path: "/projects",
  },
  {
    title: "Agents",
    icon: Bot,
    path: "/agents",
  },
  {
    title: "Nutrition",
    icon: Apple,
    path: "/nutrition",
    badge: "New",
  },
  {
    title: "Settings",
    icon: Settings,
    path: "/settings",
  },
];

export default function Sidebar() {
  const navigate = useNavigate();

  const [workspaceData, setWorkspaceData] = useState({
    activeProject: null,
    continueWorking: [],
    recentChats: [],
  });

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function loadSidebarData() {
      try {
        const data = await getSidebarWorkspaceData();

        if (isMounted) {
          setWorkspaceData({
            activeProject: data?.activeProject || null,
            continueWorking: data?.continueWorking || [],
            recentChats: data?.recentChats || [],
          });
        }
      } catch (error) {
        console.error("Unable to load Neura sidebar:", error);
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadSidebarData();

    return () => {
      isMounted = false;
    };
  }, []);

  function startNewChat() {
    navigate("/?new=true");
  }

  function openProject(projectId) {
    navigate(`/projects/${projectId}`);
  }

  function openChat(chatId) {
    navigate(`/chat/${chatId}`);
  }

  return (
    <aside className="flex h-screen w-full flex-col overflow-hidden bg-transparent text-white">
      {/* Brand */}
      <div className="px-4 pb-3 pt-5">
        <motion.button
          type="button"
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate("/")}
          className="group flex w-full items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-3 py-3 text-left backdrop-blur-xl transition hover:border-violet-400/30 hover:bg-white/[0.07]"
        >
          <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 via-fuchsia-500 to-cyan-400 shadow-[0_0_28px_rgba(139,92,246,0.35)]">
            <motion.div
              animate={{
                scale: [1, 1.12, 1],
                opacity: [0.4, 0.8, 0.4],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute inset-0 rounded-2xl border border-white/40"
            />

            <Sparkles size={19} className="relative z-10 text-white" />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <h1 className="text-sm font-bold tracking-[0.22em] text-white">
                NEURA
              </h1>

              <span className="rounded-full border border-violet-400/20 bg-violet-500/10 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-violet-300">
                OS
              </span>
            </div>

            <p className="mt-1 truncate text-[11px] text-white/40">
              Intelligence that remembers
            </p>
          </div>
        </motion.button>
      </div>

      {/* Status */}
      <div className="px-4 pb-3">
        <div className="flex items-center justify-between rounded-xl border border-emerald-400/10 bg-emerald-400/[0.05] px-3 py-2">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>

            <span className="text-[11px] font-medium text-emerald-200">
              Neura online
            </span>
          </div>

          <span className="text-[10px] text-white/30">Memory active</span>
        </div>
      </div>

      {/* New chat */}
      <div className="px-4">
        <motion.button
          type="button"
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.98 }}
          onClick={startNewChat}
          className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl border border-violet-400/20 bg-gradient-to-r from-violet-600/90 to-indigo-600/90 px-4 py-3 text-sm font-semibold text-white shadow-[0_12px_35px_rgba(91,33,182,0.25)] transition"
        >
          <div className="absolute inset-0 translate-x-[-100%] bg-gradient-to-r from-transparent via-white/10 to-transparent transition duration-700 group-hover:translate-x-[100%]" />

          <Plus size={17} />
          <span>New Intelligence</span>
        </motion.button>
      </div>

      {/* Main Navigation */}
      <div className="px-3 pt-5">
        <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/25">
          Neura OS
        </p>

        <nav className="space-y-1">
          {navigation.map(({ title, icon: Icon, path, badge }) => (
            <NavLink
              key={title}
              to={path}
              className={({ isActive }) =>
                [
                  "group relative flex items-center gap-3 overflow-hidden rounded-xl px-3 py-2.5 text-sm font-medium transition duration-200",
                  isActive
                    ? "border border-violet-400/20 bg-gradient-to-r from-violet-500/15 to-cyan-500/[0.06] text-white shadow-[inset_0_0_20px_rgba(139,92,246,0.05)]"
                    : "border border-transparent text-white/50 hover:border-white/[0.06] hover:bg-white/[0.04] hover:text-white",
                ].join(" ")
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span
                      layoutId="sidebar-active-indicator"
                      className="absolute left-0 h-6 w-[3px] rounded-r-full bg-gradient-to-b from-violet-400 to-cyan-400"
                    />
                  )}

                  <Icon
                    size={17}
                    className={
                      isActive
                        ? "text-violet-300"
                        : "text-white/35 transition group-hover:text-white/70"
                    }
                  />

                  <span className="flex-1">{title}</span>

                  {badge && (
                    <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-2 py-0.5 text-[9px] font-semibold uppercase text-cyan-300">
                      {badge}
                    </span>
                  )}

                  {isActive && (
                    <ChevronRight size={14} className="text-white/30" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Scrollable workspace data */}
      <div className="mt-5 flex-1 overflow-y-auto px-3 pb-5 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-white/10">
        {isLoading ? (
          <div className="flex items-center justify-center py-12 text-white/30">
            <LoaderCircle size={18} className="animate-spin" />
          </div>
        ) : (
          <>
            {/* Active Project */}
            {workspaceData.activeProject && (
              <section>
                <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/25">
                  Active workspace
                </p>

                <motion.button
                  type="button"
                  whileHover={{ y: -1 }}
                  onClick={() =>
                    openProject(workspaceData.activeProject.id)
                  }
                  className="w-full rounded-2xl border border-white/[0.08] bg-white/[0.035] p-3 text-left transition hover:border-violet-400/20 hover:bg-white/[0.06]"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-violet-400/15 bg-violet-500/10 text-violet-300">
                      <FolderKanban size={16} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />

                        <span className="text-[10px] font-medium uppercase tracking-wider text-emerald-300/70">
                          Active
                        </span>
                      </div>

                      <p className="mt-1 truncate text-sm font-medium text-white/90">
                        {workspaceData.activeProject.name ||
                          workspaceData.activeProject.title}
                      </p>
                    </div>
                  </div>
                </motion.button>
              </section>
            )}

            {/* Continue Working */}
            {workspaceData.continueWorking.length > 0 && (
              <section className="mt-5">
                <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/25">
                  Continue working
                </p>

                <div className="space-y-1">
                  {workspaceData.continueWorking
                    .slice(0, 3)
                    .map((project) => (
                      <button
                        key={project.id}
                        type="button"
                        onClick={() => openProject(project.id)}
                        className="group w-full rounded-xl border border-transparent px-3 py-2.5 text-left transition hover:border-white/[0.06] hover:bg-white/[0.035]"
                      >
                        <div className="flex items-start gap-3">
                          <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/[0.04] text-white/35 transition group-hover:bg-violet-500/10 group-hover:text-violet-300">
                            <FolderKanban size={14} />
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2">
                              <p className="truncate text-xs font-medium text-white/70 group-hover:text-white">
                                {project.title || project.name}
                              </p>

                              {project.updatedAt && (
                                <span className="shrink-0 text-[9px] text-white/20">
                                  {formatUpdatedAt(project.updatedAt)}
                                </span>
                              )}
                            </div>

                            {project.nextStep && (
                              <p className="mt-1 truncate text-[10px] text-white/30">
                                Next: {project.nextStep}
                              </p>
                            )}
                          </div>
                        </div>
                      </button>
                    ))}
                </div>
              </section>
            )}

            {/* Recent Chats */}
            {workspaceData.recentChats.length > 0 && (
              <section className="mt-5">
                <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/25">
                  Recent thoughts
                </p>

                <div className="space-y-1">
                  {workspaceData.recentChats.slice(0, 4).map((chat) => (
                    <button
                      key={chat.id}
                      type="button"
                      onClick={() => openChat(chat.id)}
                      className="group flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-xs text-white/40 transition hover:bg-white/[0.035] hover:text-white/80"
                    >
                      <MessageSquare
                        size={14}
                        className="shrink-0 text-white/20 group-hover:text-cyan-300"
                      />

                      <span className="truncate">{chat.title}</span>
                    </button>
                  ))}
                </div>
              </section>
            )}
          </>
        )}
      </div>

      {/* Voice shortcut */}
      <div className="px-4 pb-3">
        <button
          type="button"
          className="group flex w-full items-center gap-3 rounded-xl border border-cyan-400/10 bg-cyan-400/[0.04] px-3 py-2.5 text-left transition hover:border-cyan-400/20 hover:bg-cyan-400/[0.07]"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-400/10 text-cyan-300">
            <Mic size={15} />
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-xs font-medium text-white/70">
              Voice mode
            </p>

            <p className="text-[10px] text-white/25">
              Talk naturally with Neura
            </p>
          </div>

          <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
        </button>
      </div>

      {/* Footer */}
      <div className="border-t border-white/[0.06] p-4">
        <div className="flex items-center gap-3 rounded-xl px-2 py-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-violet-300">
            <Brain size={16} />
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-medium text-white/70">
              Persistent memory
            </p>

            <p className="truncate text-[10px] text-white/25">
              Neura OS · v0.4
            </p>
          </div>

          <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.6)]" />
        </div>
      </div>
    </aside>
  );
}