import type { ReactElement, SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const stroke = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

function JavaIcon(props: IconProps) {
  return (
    <svg {...stroke} {...props}>
      <path d="M5 11h11v5a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4v-5Z" />
      <path d="M16 12h1.5a2.5 2.5 0 0 1 0 5H16" />
      <path d="M8 8c0-1.5 1-2 1-3.5M12 8c0-1.5 1-2 1-3.5" />
    </svg>
  );
}

function SpringIcon(props: IconProps) {
  return (
    <svg {...stroke} {...props}>
      <path d="M19 5C10 5 5 10 5 17c0 1.2.3 2 .8 2.5C14 19.5 19 14 19 5Z" />
      <path d="M5 19c3-5 7-8.5 12-11" />
    </svg>
  );
}

function LaravelIcon(props: IconProps) {
  return (
    <svg {...stroke} {...props}>
      <path d="M3 7.5 8.5 4l5.5 3.2v6.4L8.5 17 3 13.8V7.5Z" />
      <path d="M3 7.5 8.5 10.7 14 7.2M8.5 10.7V17" />
      <path d="m15 10 6 3.5v5L15 21v-5.5l6-3.5" />
    </svg>
  );
}

function JsIcon(props: IconProps) {
  return (
    <svg {...stroke} {...props}>
      <rect x="2.5" y="2.5" width="19" height="19" rx="2" />
      <path d="M10.5 8.5v6.8c0 1.4-.8 2.2-2 2.2-1 0-1.7-.5-2.1-1.3M14.5 17.2c.6.4 1.3.6 2 .6 1.2 0 2-.6 2-1.5 0-.9-.6-1.3-1.9-1.8-1.4-.5-2.1-1-2.1-2.2 0-1.1.9-1.8 2.1-1.8.8 0 1.5.2 2 .6" />
    </svg>
  );
}

function ReactIcon(props: IconProps) {
  return (
    <svg {...stroke} {...props}>
      <circle cx="12" cy="12" r="1.8" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
    </svg>
  );
}

function DatabaseIcon(props: IconProps) {
  return (
    <svg {...stroke} {...props}>
      <ellipse cx="12" cy="5.5" rx="7.5" ry="2.8" />
      <path d="M4.5 5.5v13c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8v-13" />
      <path d="M4.5 12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8" />
    </svg>
  );
}

function RedisIcon(props: IconProps) {
  return (
    <svg {...stroke} {...props}>
      <path d="m12 3 9 4-9 4-9-4 9-4Z" />
      <path d="m3 10 9 4 9-4M3 14l9 4 9-4M3 18l9 4 9-4" />
    </svg>
  );
}

function KafkaIcon(props: IconProps) {
  return (
    <svg {...stroke} {...props}>
      <circle cx="7" cy="12" r="2" />
      <circle cx="17" cy="6" r="2" />
      <circle cx="17" cy="18" r="2" />
      <path d="M8.8 11 15.2 7M8.8 13l6.4 4" />
    </svg>
  );
}

function DockerIcon(props: IconProps) {
  return (
    <svg {...stroke} {...props}>
      <rect x="4" y="10" width="3.5" height="3.5" />
      <rect x="8.5" y="10" width="3.5" height="3.5" />
      <rect x="13" y="10" width="3.5" height="3.5" />
      <rect x="8.5" y="6" width="3.5" height="3.5" />
      <path d="M2.5 15.5c2.8 3.5 8.5 4.5 14 2.5 1.8-.7 3.3-1.6 4.5-2.7-1.6-.6-3-.4-4.2.2" />
    </svg>
  );
}

function JenkinsIcon(props: IconProps) {
  return (
    <svg {...stroke} {...props}>
      <circle cx="12" cy="9" r="3.5" />
      <path d="M12 2.5v3M4.5 9h3M16.5 9h3M6.7 3.7l2.1 2.1M17.3 3.7l-2.1 2.1" />
      <path d="M5 20.5c1.5-3 4-4.5 7-4.5s5.5 1.5 7 4.5" />
      <path d="M9.5 12.4 8 20.5M14.5 12.4 16 20.5" />
    </svg>
  );
}

function TerminalIcon(props: IconProps) {
  return (
    <svg {...stroke} {...props}>
      <rect x="2.5" y="4" width="19" height="16" rx="2" />
      <path d="m6.5 9 3 3-3 3M12 15h5" />
    </svg>
  );
}

function KubeIcon(props: IconProps) {
  return (
    <svg {...stroke} {...props}>
      <path d="m12 2.5 8.2 4.7v9.6L12 21.5 3.8 16.8V7.2L12 2.5Z" />
      <circle cx="12" cy="12" r="2.6" />
      <path d="M12 4.5v4.9M12 14.6v4.9M4.5 8l4.3 2.4M15.2 13.6l4.3 2.4M19.5 8l-4.3 2.4M8.8 13.6l-4.3 2.4" />
    </svg>
  );
}

function TerraformIcon(props: IconProps) {
  return (
    <svg {...stroke} {...props}>
      <path d="M3 5.5 9 2v3.5L3 9V5.5ZM9 5.5 15 2v3.5L9 9V5.5ZM15 5.5 21 2v3.5L15 9V5.5Z" />
      <path d="M3 10.5 9 7v3.5L3 14v-3.5ZM9 10.5 15 7v3.5L9 14v-3.5ZM15 10.5 21 7v3.5L15 14v-3.5Z" />
      <path d="M9 15.5 15 12v3.5L9 19v-3.5Z" />
    </svg>
  );
}

function GitIcon(props: IconProps) {
  return (
    <svg {...stroke} {...props}>
      <circle cx="7" cy="5.5" r="2" />
      <circle cx="7" cy="18.5" r="2" />
      <circle cx="17" cy="12" r="2" />
      <path d="M7 7.5v9M9 6c4 0 8 1.5 8 4" />
    </svg>
  );
}

function GithubIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden={true} {...props}>
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.85-2.34 4.7-4.57 4.95.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
    </svg>
  );
}

function CloudIcon(props: IconProps) {
  return (
    <svg {...stroke} {...props}>
      <path d="M6.5 18.5h11a4 4 0 0 0 .4-7.97A6 6 0 0 0 6.2 9.5a4.5 4.5 0 0 0 .3 9Z" />
    </svg>
  );
}

function ShieldIcon(props: IconProps) {
  return (
    <svg {...stroke} {...props}>
      <path d="M12 2.5 20 6v6c0 5-3.4 8.3-8 9.5-4.6-1.2-8-4.5-8-9.5V6l8-3.5Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function LayersIcon(props: IconProps) {
  return (
    <svg {...stroke} {...props}>
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="m3 12 9 5 9-5M3 16.5l9 5 9-5" />
    </svg>
  );
}

function LoopIcon(props: IconProps) {
  return (
    <svg {...stroke} {...props}>
      <path d="M4 11a8 8 0 0 1 13.6-5.6L20 8" />
      <path d="M20 3v5h-5" />
      <path d="M20 13a8 8 0 0 1-13.6 5.6L4 16" />
      <path d="M4 21v-5h5" />
    </svg>
  );
}

function BracesIcon(props: IconProps) {
  return (
    <svg {...stroke} {...props}>
      <path d="M9 3c-2 0-2.5 1-2.5 2.5V9c0 1.5-.5 2-2 3 1.5 1 2 1.5 2 3v3.5C6.5 20 7 21 9 21M15 3c2 0 2.5 1 2.5 2.5V9c0 1.5.5 2 2 3-1.5 1-2 1.5-2 3v3.5c0 1.5-.5 2.5-2.5 2.5" />
    </svg>
  );
}

function PackageIcon(props: IconProps) {
  return (
    <svg {...stroke} {...props}>
      <path d="m12 2.5 8.5 4.5v10L12 21.5 3.5 17V7L12 2.5Z" />
      <path d="M3.5 7 12 11.5 20.5 7M12 11.5v10" />
    </svg>
  );
}

function KeyIcon(props: IconProps) {
  return (
    <svg {...stroke} {...props}>
      <circle cx="8" cy="12" r="4" />
      <path d="M12 12h9M17 12v3M20 12v2" />
    </svg>
  );
}

function SignalIcon(props: IconProps) {
  return (
    <svg {...stroke} {...props}>
      <path d="M4 18v-3M9 18v-6M14 18v-9M19 18V6" />
    </svg>
  );
}

function BoardIcon(props: IconProps) {
  return (
    <svg {...stroke} {...props}>
      <rect x="3" y="3.5" width="18" height="17" rx="2" />
      <path d="M9 3.5v17M15 3.5v17" />
    </svg>
  );
}

function WalletIcon(props: IconProps) {
  return (
    <svg {...stroke} {...props}>
      <rect x="2.5" y="5.5" width="19" height="14" rx="2" />
      <path d="M2.5 9.5h19M16 14.5h2" />
    </svg>
  );
}

const iconMap: Record<string, (props: IconProps) => ReactElement> = {
  Java: JavaIcon,
  "Java 17": JavaIcon,
  "Spring Boot": SpringIcon,
  "Spring Security": ShieldIcon,
  PHP: BracesIcon,
  Laravel: LaravelIcon,
  JavaScript: JsIcon,
  React: ReactIcon,
  MySQL: DatabaseIcon,
  PostgreSQL: DatabaseIcon,
  Redis: RedisIcon,
  Kafka: KafkaIcon,
  WebSockets: LoopIcon,
  Docker: DockerIcon,
  Jenkins: JenkinsIcon,
  "CI/CD": LoopIcon,
  Linux: TerminalIcon,
  SSH: KeyIcon,
  Kubernetes: KubeIcon,
  Terraform: TerraformIcon,
  "ELK Stack": LayersIcon,
  Git: GitIcon,
  GitHub: GithubIcon,
  Composer: PackageIcon,
  Postman: SignalIcon,
  Swagger: BracesIcon,
  Jira: BoardIcon,
  Trello: BoardIcon,
  AWS: CloudIcon,
  "Apache POI": PackageIcon,
  Pusher: SignalIcon,
  Khalti: WalletIcon,
  eSewa: WalletIcon,
  "JWT Authentication": KeyIcon,
  RBAC: ShieldIcon,
  "REST API": BracesIcon,
  "REST API Development": BracesIcon,
  MVC: LayersIcon,
  "Layered Architecture": LayersIcon,
  "SOLID Principles": LayersIcon,
  "Clean Code": BracesIcon,
  "Eloquent ORM": DatabaseIcon,
};

const monograms: Record<string, string> = {
  "CI/CD": "CI",
  "JWT Authentication": "JWT",
  "REST API": "API",
  "REST API Development": "API",
  "SOLID Principles": "SOLID",
  "Clean Code": "CODE",
  "Layered Architecture": "LAYER",
  "Eloquent ORM": "ORM",
  "ELK Stack": "ELK",
  "Apache POI": "POI",
  "Spring Security": "SEC",
  "Java 17": "J17",
};

export function TechIcon({ name, className = "h-4 w-4" }: { name: string; className?: string }) {
  const Icon = iconMap[name];
  if (Icon) return <Icon className={className} />;
  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-center justify-center font-mono text-[9px] font-bold tracking-tight ${className}`}
    >
      {monograms[name] ?? name.slice(0, 3).toUpperCase()}
    </span>
  );
}
