interface PriorityBadgeProps {
  priority: number;
  showScore?: boolean;
}

export default function PriorityBadge({ priority, showScore = false }: PriorityBadgeProps) {
  const getStatus = () => {
    if (priority >= 80) return { label: 'Critical', color: 'bg-red-500/20 text-red-300 border-red-500/40' };
    if (priority >= 50) return { label: 'High', color: 'bg-amber-500/20 text-amber-300 border-amber-500/40' };
    if (priority >= 30) return { label: 'Medium', color: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/40' };
    return { label: 'Low', color: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' };
  };

  const status = getStatus();

  return (
    <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-semibold uppercase tracking-wide ${status.color}`}>
      <span className="relative flex h-2 w-2">
        <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${priority >= 80 ? 'bg-red-400' : priority >= 50 ? 'bg-amber-400' : priority >= 30 ? 'bg-yellow-400' : 'bg-emerald-400'}`}></span>
        <span className={`relative inline-flex rounded-full h-2 w-2 ${priority >= 80 ? 'bg-red-500' : priority >= 50 ? 'bg-amber-500' : priority >= 30 ? 'bg-yellow-500' : 'bg-emerald-500'}`}></span>
      </span>
      {status.label}
      {showScore && <span>• {priority}/100</span>}
    </div>
  );
}
