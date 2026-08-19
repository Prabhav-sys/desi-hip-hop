export function ConfidenceBadge({ level }: { level: string | null | undefined }) {
  const l = (level || "UNVERIFIED").toUpperCase();
  const config: Record<string, { color: string; icon: string }> = {
    VERIFIED: { color: "text-archive-green", icon: "●" },
    "WELL SUPPORTED": { color: "text-green-400", icon: "●" },
    PLAUSIBLE: { color: "text-archive-yellow", icon: "◐" },
    DISPUTED: { color: "text-archive-orange", icon: "◑" },
    UNVERIFIED: { color: "text-archive-red", icon: "○" },
  };
  const c = config[l] || config.UNVERIFIED;
  return (
    <span className={`inline-flex items-center gap-1 text-[10px] tracking-wider uppercase font-mono ${c.color}`}>
      <span>{c.icon}</span>
      {l}
    </span>
  );
}
