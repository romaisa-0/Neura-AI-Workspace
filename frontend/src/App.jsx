import { BrowserRouter, Routes, Route } from "react-router-dom";

import ThinkPage from "./pages/ThinkPage";
import MemoryAtlasPage from "./pages/MemoryAtlasPage";
import ProjectsPage from "./pages/ProjectsPage";
import AgentsPage from "./pages/AgentsPage";
import SettingsPage from "./pages/SettingsPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ThinkPage />} />
        <Route path="/memory-atlas" element={<MemoryAtlasPage />} />
        <Route path="/" element={<ThinkPage />} />
        <Route path="/memory-atlas" element={<MemoryAtlasPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/agents" element={<AgentsPage />} />
        <Route path="/settings" element={<SettingsPage />} />
      </Routes>
    </BrowserRouter>
  );
}