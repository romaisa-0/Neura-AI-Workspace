import WorkspaceLayout from "../components/layout/WorkspaceLayout";

export default function AgentsPage() {
  return (
    <WorkspaceLayout showMemoryPulse={false}>
      <div className="p-10">
        <p className="text-sm font-semibold text-violet-600">
          Intelligence
        </p>

        <h1 className="mt-2 text-3xl font-bold text-slate-900">
          Agents
        </h1>

        <p className="mt-3 text-slate-500">
          Neura's specialized AI agents will be managed here.
        </p>
      </div>
    </WorkspaceLayout>
  );
}