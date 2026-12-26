import {
  LockKeyhole,
  ShieldCheck,
  Infinity as InfinityIcon,
  Cloud,
  TriangleAlert,
} from "lucide-react";

const memoryIcons = {
  "authentication-authorisation": LockKeyhole,
  "application-security": ShieldCheck,
  devsecops: InfinityIcon,
  "cloud-security": Cloud,
  "common-vulnerabilities": TriangleAlert,
};

function MemoryCard({ module, onSelect }) {
  const Icon = memoryIcons[module.id] || ShieldCheck;
  return (
    <button
      type="button"
      className="memory-card"
      onClick={() => onSelect(module.id)}
    >
      <span className="memory-card-icon" aria-hidden="true">
        <Icon size={44} strokeWidth={1.5} />
      </span>

      <span className="memory-card-title">{module.title}</span>

      <span className="memory-card-description">{module.description}</span>
      <span className="memory-card-count">{module.topics?.length ?? 0} Topics</span>

      <span className="memory-card-action">Explore Knowledge →</span>
    </button>
  );
}

export default MemoryCard;
