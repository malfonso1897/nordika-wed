type QuickActionsProps = {
  actions: string[];
};

export default function QuickActions({ actions }: QuickActionsProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:w-104">
      {actions.map((action) => (
        <button
          key={action}
          type="button"
          className="rounded-2xl border border-cyan-300/20 bg-cyan-400/10 px-4 py-3 text-sm font-bold text-cyan-100 transition hover:bg-cyan-400/20"
        >
          {action}
        </button>
      ))}
    </div>
  );
}