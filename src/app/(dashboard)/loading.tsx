export default function DashboardLoading() {
  return (
    <div className="flex min-h-screen bg-page">
      {/* Sidebar skeleton */}
      <div className="w-[240px] shrink-0 border-r border-border bg-surface">
        <div className="h-14 animate-pulse border-b border-border bg-elevated/50" />
        <div className="space-y-4 p-4">
          <div className="h-10 rounded-lg bg-elevated/50 animate-pulse" />
          <div className="h-10 rounded-lg bg-elevated/50 animate-pulse" />
          <div className="h-10 rounded-lg bg-elevated/50 animate-pulse" />
          <div className="h-10 rounded-lg bg-elevated/50 animate-pulse" />
        </div>
      </div>
      {/* Main skeleton */}
      <div className="flex-1 p-6">
        <div className="mx-auto max-w-screen-xl">
          <div className="mb-6 h-6 w-48 animate-pulse rounded bg-elevated/50" />
          <div className="space-y-4">
            <div className="h-32 rounded-xl bg-surface animate-pulse" />
            <div className="h-32 rounded-xl bg-surface animate-pulse" />
            <div className="h-32 rounded-xl bg-surface animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  );
}
