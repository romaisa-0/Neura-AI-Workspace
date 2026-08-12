import WorkspaceLayout from "../components/layout/WorkspaceLayout";

export default function ProjectsPage() {
  return (
    <WorkspaceLayout showMemoryPulse={false}>
      <div className="p-10">
        <p className="text-sm font-semibold text-violet-600">
          Workspace
        </p>

        <h1 className="mt-2 text-3xl font-bold text-slate-900">
          Projects
        </h1>

        <p className="mt-3 text-slate-500">
          Project-specific conversations and memories will appear here.
        </p>
      </div>
    </WorkspaceLayout>
  );
}