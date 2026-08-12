const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8001";

const fallbackWorkspaceData = {
  activeProject: {
    id: "neura",
    name: "Neura",
  },

  continueWorking: [
    {
      id: "intellihire-ai",
      title: "IntelliHire AI",
      lastDiscussed: "Authentication system",
      nextStep: "Dashboard analytics",
      updatedAt: "2 hours ago",
    },
    {
      id: "neura",
      title: "Neura",
      lastDiscussed: "Workspace redesign",
      nextStep: "Project context engine",
      updatedAt: "Today",
    },
  ],

  recentChats: [
    {
      id: "fastapi-architecture",
      title: "FastAPI architecture",
    },
    {
      id: "memory-retrieval",
      title: "Memory retrieval strategy",
    },
    {
      id: "react-authentication",
      title: "React authentication flow",
    },
  ],
};

export async function getSidebarWorkspaceData() {
  try {
    const token = localStorage.getItem("neura_token");

    const response = await fetch(`${API_BASE_URL}/api/v1/workspace/sidebar`, {
      method: "GET",
      headers: {
        Accept: "application/json",
        ...(token
          ? {
              Authorization: `Bearer ${token}`,
            }
          : {}),
      },
    });

    if (!response.ok) {
      throw new Error(`Sidebar request failed: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.warn(
      "Backend sidebar API is not available. Using temporary fallback data.",
      error,
    );

    return fallbackWorkspaceData;
  }
}