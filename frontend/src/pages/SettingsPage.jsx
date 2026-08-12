import WorkspaceLayout from "../components/layout/WorkspaceLayout";

export default function SettingsPage() {
  return (
    <WorkspaceLayout showMemoryPulse={false}>
      <div className="p-10">
        <p className="text-sm font-semibold text-violet-600">
          Preferences
        </p>

        <h1 className="mt-2 text-3xl font-bold text-slate-900">
          Settings
        </h1>

        <p className="mt-3 text-slate-500">
          Configure memory, appearance, voice and AI preferences.
        </p>
      </div>
    </WorkspaceLayout>
  );
}