export type Branch = "dev" | "main";

export type NodeStatus =
  | "idle"
  | "pending"
  | "active"
  | "success"
  | "error"
  | "waiting"
  | "skipped";

export type PipelineRunStatus =
  | "idle"
  | "running"
  | "paused"
  | "awaiting_approval"
  | "success"
  | "failed";

export type NodeKind =
  | "source"
  | "trigger"
  | "pipeline"
  | "ci"
  | "validation"
  | "branch"
  | "environment"
  | "approval"
  | "deploy"
  | "success";

export interface PipelineNode {
  id: string;
  label: string;
  sublabel?: string;
  kind: NodeKind;
  x: number;
  y: number;
  width: number;
  height: number;
  details: string[];
  meta?: string;
  branch?: Branch | "shared";
}

export interface PipelineEdge {
  id: string;
  from: string;
  to: string;
  path: string;
  branch?: Branch | "shared";
  /** for label placement */
  label?: string;
  labelX?: number;
  labelY?: number;
}

export interface PipelineConfig {
  repo: string;
  ciImage: string;
  stagingContainer: string;
  productionContainer: string;
  productionDbContainer: string;
}

export const pipelineConfig: PipelineConfig = {
  repo: "softix_api",
  ciImage: "jenkins-php-ci:8.4",
  stagingContainer: "pgsoftix_api_php",
  productionContainer: "softix_api_php",
  productionDbContainer: "softix_api_db",
};

export const TIMING = {
  stepDuration: 1350,
  particleDuration: 1400,
  particleTravel: 1.6,
  startDelay: 350,
  successHold: 2200,
  loopRestartDelay: 900,
  autoApproveDelay: 1600,
} as const;

// Layout: 1400 x 620 viewBox
// Columns roughly: 0-140 source, 170-310 trigger/jenkins, 360-520 ci, 570-700 validation/branch, 760-900 env, 960-1350 deploy chain

const NW = 132;
const NH = 54;
const NH_SM = 48;

export const pipelineNodes: PipelineNode[] = [
  {
    id: "developer",
    label: "Developer",
    sublabel: "Git Push",
    kind: "source",
    x: 40,
    y: 283,
    width: NW,
    height: NH,
    branch: "shared",
    meta: "Code commit",
    details: [
      "Developer pushes code changes to the GitHub repository.",
      "Triggers the automated CI/CD workflow via repository webhook.",
    ],
  },
  {
    id: "github",
    label: "GitHub",
    sublabel: "Repository",
    kind: "source",
    x: 210,
    y: 283,
    width: NW,
    height: NH,
    branch: "shared",
    meta: pipelineConfig.repo,
    details: [
      "Repository: softix_api",
      "Source control for application code and Jenkinsfile pipeline definition.",
      "Push events trigger the Jenkins webhook.",
    ],
  },
  {
    id: "webhook",
    label: "Webhook",
    sublabel: "Jenkins Trigger",
    kind: "trigger",
    x: 380,
    y: 283,
    width: NW,
    height: NH,
    branch: "shared",
    meta: "Auto trigger",
    details: [
      "GitHub webhook notifies Jenkins on push events.",
      "Starts the pipeline run for the selected branch.",
    ],
  },
  {
    id: "jenkins",
    label: "Jenkins",
    sublabel: "Pipeline",
    kind: "pipeline",
    x: 550,
    y: 283,
    width: NW,
    height: NH,
    branch: "shared",
    meta: pipelineConfig.ciImage,
    details: [
      "Jenkins orchestrates the CI/CD pipeline.",
      "CI image: jenkins-php-ci:8.4",
      "Runs validation, build checks, and deployment stages.",
    ],
  },
  {
    id: "ci-deps",
    label: "CI Dependencies",
    sublabel: "Installation",
    kind: "ci",
    x: 740,
    y: 198,
    width: 148,
    height: NH,
    branch: "shared",
    meta: "Composer",
    details: [
      "composer validate --no-check-publish",
      "composer install",
      "Installs project dependencies inside the CI environment.",
    ],
  },
  {
    id: "php-lint",
    label: "PHP Validation",
    sublabel: "Syntax Checks",
    kind: "ci",
    x: 740,
    y: 368,
    width: 148,
    height: NH,
    branch: "shared",
    meta: "php -l",
    details: [
      "PHP syntax checks using php -l",
      "Validates source files before deployment steps continue.",
    ],
  },
  {
    id: "laravel-validation",
    label: "Laravel Validation",
    sublabel: "Framework Check",
    kind: "validation",
    x: 940,
    y: 283,
    width: 150,
    height: NH,
    branch: "shared",
    meta: "Artisan",
    details: [
      "php artisan --version",
      "Confirms the Laravel application boots correctly in CI.",
    ],
  },
  {
    id: "dev-branch",
    label: "Dev Branch",
    sublabel: "Staging Path",
    kind: "branch",
    x: 1132,
    y: 170,
    width: 128,
    height: NH_SM,
    branch: "dev",
    meta: "dev",
    details: [
      "Development branch selected.",
      "Automatically proceeds to staging deployment.",
    ],
  },
  {
    id: "main-branch",
    label: "Main Branch",
    sublabel: "Production Path",
    kind: "branch",
    x: 1132,
    y: 396,
    width: 128,
    height: NH_SM,
    branch: "main",
    meta: "main",
    details: [
      "Main branch selected.",
      "Requires manual approval before production deployment.",
    ],
  },
  {
    id: "staging",
    label: "Staging",
    sublabel: "Auto Deploy",
    kind: "environment",
    x: 1298,
    y: 170,
    width: 132,
    height: NH_SM,
    branch: "dev",
    meta: pipelineConfig.stagingContainer,
    details: [
      "Automatic staging deployment for dev branch.",
      "Target container: pgsoftix_api_php",
      "No manual approval required.",
    ],
  },
  {
    id: "approval",
    label: "Manual Approval",
    sublabel: "Production Gate",
    kind: "approval",
    x: 1298,
    y: 396,
    width: 132,
    height: NH_SM,
    branch: "main",
    meta: "Required",
    details: [
      "Production deployment requires manual Jenkins approval.",
      "Pipeline pauses here until an authorized approval is given.",
    ],
  },
  {
    id: "db-backup",
    label: "Database Backup",
    sublabel: "Pre-deploy Safety",
    kind: "deploy",
    x: 1298,
    y: 496,
    width: 132,
    height: NH_SM,
    branch: "main",
    meta: pipelineConfig.productionDbContainer,
    details: [
      "Read database connection configuration.",
      "Verify DB_HOST matches the production DB container.",
      "Create a PostgreSQL custom-format backup using pg_dump.",
      "Validate the backup using pg_restore --list.",
    ],
  },
  {
    id: "docker-deploy",
    label: "Docker Deployment",
    sublabel: "Release Extract",
    kind: "deploy",
    x: 1132,
    y: 520,
    width: 148,
    height: NH,
    branch: "shared",
    meta: "Container deploy",
    details: [
      "Check that the target container has .env.",
      "Verify .env is not tracked by Git.",
      "Create a Git archive.",
      "Extract release into /var/www/html.",
    ],
  },
  {
    id: "composer-install",
    label: "Composer Install",
    sublabel: "Dependencies",
    kind: "deploy",
    x: 940,
    y: 520,
    width: 148,
    height: NH,
    branch: "shared",
    meta: "composer",
    details: [
      "Run composer install.",
      "Production uses Composer --no-dev.",
      "Staging installs dependencies for the staging container.",
    ],
  },
  {
    id: "db-migration",
    label: "DB Migration",
    sublabel: "Schema Update",
    kind: "deploy",
    x: 748,
    y: 520,
    width: 148,
    height: NH,
    branch: "shared",
    meta: "artisan migrate",
    details: [
      "Run php artisan migrate --force.",
      "Applies database schema changes safely in deployment flow.",
    ],
  },
  {
    id: "laravel-optimize",
    label: "Laravel Optimize",
    sublabel: "Cache & Config",
    kind: "deploy",
    x: 556,
    y: 520,
    width: 148,
    height: NH,
    branch: "shared",
    meta: "artisan optimize",
    details: [
      "Create Laravel framework directories.",
      "Run php artisan optimize:clear.",
      "Run php artisan optimize.",
    ],
  },
  {
    id: "queue-restart",
    label: "Queue Restart",
    sublabel: "Workers Refresh",
    kind: "deploy",
    x: 364,
    y: 520,
    width: 148,
    height: NH,
    branch: "shared",
    meta: "artisan queue",
    details: [
      "Run php artisan queue:restart.",
      "Ensures queue workers pick up the new release.",
    ],
  },
  {
    id: "permissions",
    label: "Permissions",
    sublabel: "Ownership & Access",
    kind: "deploy",
    x: 192,
    y: 520,
    width: 132,
    height: NH,
    branch: "shared",
    meta: "www-data",
    details: [
      "Set www-data ownership and writable permissions.",
      "Ensures Laravel can write to required runtime directories.",
    ],
  },
  {
    id: "success",
    label: "Deploy Success",
    sublabel: "Release Live",
    kind: "success",
    x: 40,
    y: 520,
    width: 118,
    height: NH,
    branch: "shared",
    meta: "Healthy",
    details: [
      "Deployment completed successfully.",
      "Application is live on the selected environment.",
    ],
  },
];

function edgePath(from: PipelineNode, to: PipelineNode): string {
  const startX = from.x + from.width;
  const startY = from.y + from.height / 2;
  const endX = to.x;
  const endY = to.y + to.height / 2;
  const dx = Math.max(40, (endX - startX) * 0.5);
  return `M ${startX} ${startY} C ${startX + dx} ${startY}, ${endX - dx} ${endY}, ${endX} ${endY}`;
}

function edgePathVertical(from: PipelineNode, to: PipelineNode, fromSide: "bottom" | "top" = "bottom", toSide: "top" | "bottom" = "top"): string {
  const startX = from.x + from.width / 2;
  const startY = fromSide === "bottom" ? from.y + from.height : from.y;
  const endX = to.x + to.width / 2;
  const endY = toSide === "top" ? to.y : to.y + to.height;
  const dy = Math.max(30, Math.abs(endY - startY) * 0.5);
  const dir = endY > startY ? 1 : -1;
  return `M ${startX} ${startY} C ${startX} ${startY + dy * dir}, ${endX} ${endY - dy * dir}, ${endX} ${endY}`;
}

function edgePathLeft(from: PipelineNode, to: PipelineNode): string {
  const startX = from.x;
  const startY = from.y + from.height / 2;
  const endX = to.x + to.width;
  const endY = to.y + to.height / 2;
  const dx = Math.max(40, (startX - endX) * 0.5);
  return `M ${startX} ${startY} C ${startX - dx} ${startY}, ${endX + dx} ${endY}, ${endX} ${endY}`;
}

const nodeById = (id: string) => {
  const n = pipelineNodes.find((p) => p.id === id);
  if (!n) throw new Error(`Unknown node: ${id}`);
  return n;
};

const N = (id: string) => nodeById(id);

export const pipelineEdges: PipelineEdge[] = [
  { id: "e-dev-gh", from: "developer", to: "github", path: edgePath(N("developer"), N("github")), branch: "shared" },
  { id: "e-gh-wh", from: "github", to: "webhook", path: edgePath(N("github"), N("webhook")), branch: "shared" },
  { id: "e-wh-jk", from: "webhook", to: "jenkins", path: edgePath(N("webhook"), N("jenkins")), branch: "shared" },
  { id: "e-jk-ci", from: "jenkins", to: "ci-deps", path: edgePath(N("jenkins"), N("ci-deps")), branch: "shared" },
  { id: "e-jk-php", from: "jenkins", to: "php-lint", path: edgePath(N("jenkins"), N("php-lint")), branch: "shared" },
  { id: "e-ci-lv", from: "ci-deps", to: "laravel-validation", path: edgePath(N("ci-deps"), N("laravel-validation")), branch: "shared" },
  { id: "e-php-lv", from: "php-lint", to: "laravel-validation", path: edgePath(N("php-lint"), N("laravel-validation")), branch: "shared" },
  { id: "e-lv-dev", from: "laravel-validation", to: "dev-branch", path: edgePath(N("laravel-validation"), N("dev-branch")), branch: "dev" },
  { id: "e-lv-main", from: "laravel-validation", to: "main-branch", path: edgePath(N("laravel-validation"), N("main-branch")), branch: "main" },
  { id: "e-dev-stg", from: "dev-branch", to: "staging", path: edgePath(N("dev-branch"), N("staging")), branch: "dev" },
  {
    id: "e-stg-docker",
    from: "staging",
    to: "docker-deploy",
    path: (() => {
      const from = N("staging");
      const to = N("docker-deploy");
      const sx = from.x + from.width / 2;
      const sy = from.y + from.height;
      const ex = to.x + to.width - 20;
      const ey = to.y;
      return `M ${sx} ${sy} C ${sx} ${sy + 120}, ${ex} ${ey - 120}, ${ex} ${ey}`;
    })(),
    branch: "dev",
  },
  { id: "e-main-appr", from: "main-branch", to: "approval", path: edgePath(N("main-branch"), N("approval")), branch: "main" },
  { id: "e-appr-db", from: "approval", to: "db-backup", path: edgePathVertical(N("approval"), N("db-backup"), "bottom", "top"), branch: "main" },
  { id: "e-db-docker", from: "db-backup", to: "docker-deploy", path: edgePathLeft(N("db-backup"), N("docker-deploy")), branch: "main" },
  { id: "e-docker-composer", from: "docker-deploy", to: "composer-install", path: edgePathLeft(N("docker-deploy"), N("composer-install")), branch: "shared" },
  { id: "e-composer-migrate", from: "composer-install", to: "db-migration", path: edgePathLeft(N("composer-install"), N("db-migration")), branch: "shared" },
  { id: "e-migrate-opt", from: "db-migration", to: "laravel-optimize", path: edgePathLeft(N("db-migration"), N("laravel-optimize")), branch: "shared" },
  { id: "e-opt-queue", from: "laravel-optimize", to: "queue-restart", path: edgePathLeft(N("laravel-optimize"), N("queue-restart")), branch: "shared" },
  { id: "e-queue-perms", from: "queue-restart", to: "permissions", path: edgePathLeft(N("queue-restart"), N("permissions")), branch: "shared" },
  { id: "e-perms-success", from: "permissions", to: "success", path: edgePathLeft(N("permissions"), N("success")), branch: "shared" },
];

export type ExecutionStep = {
  id: string;
  nodeIds: string[];
  edgeIds: string[];
  label: string;
  requiresApproval?: boolean;
};

export function getExecutionPlan(branch: Branch): ExecutionStep[] {
  const common: ExecutionStep[] = [
    { id: "push", nodeIds: ["developer"], edgeIds: [], label: "Push code" },
    { id: "github", nodeIds: ["github"], edgeIds: ["e-dev-gh"], label: "Repository update" },
    { id: "webhook", nodeIds: ["webhook"], edgeIds: ["e-gh-wh"], label: "Webhook trigger" },
    { id: "jenkins", nodeIds: ["jenkins"], edgeIds: ["e-wh-jk"], label: "Pipeline start" },
    { id: "ci", nodeIds: ["ci-deps", "php-lint"], edgeIds: ["e-jk-ci", "e-jk-php"], label: "CI checks" },
    { id: "laravel", nodeIds: ["laravel-validation"], edgeIds: ["e-ci-lv", "e-php-lv"], label: "Laravel validation" },
  ];

  const devPath: ExecutionStep[] = [
    { id: "branch", nodeIds: ["dev-branch"], edgeIds: ["e-lv-dev"], label: "Dev branch" },
    { id: "staging", nodeIds: ["staging"], edgeIds: ["e-dev-stg"], label: "Staging deploy" },
    { id: "docker", nodeIds: ["docker-deploy"], edgeIds: ["e-stg-docker"], label: "Docker deployment" },
  ];

  const mainPath: ExecutionStep[] = [
    { id: "branch", nodeIds: ["main-branch"], edgeIds: ["e-lv-main"], label: "Main branch" },
    { id: "approval", nodeIds: ["approval"], edgeIds: ["e-main-appr"], label: "Manual approval", requiresApproval: true },
    { id: "backup", nodeIds: ["db-backup"], edgeIds: ["e-appr-db"], label: "Database backup" },
    { id: "docker", nodeIds: ["docker-deploy"], edgeIds: ["e-db-docker"], label: "Docker deployment" },
  ];

  const tail: ExecutionStep[] = [
    { id: "composer", nodeIds: ["composer-install"], edgeIds: ["e-docker-composer"], label: "Composer install" },
    { id: "migrate", nodeIds: ["db-migration"], edgeIds: ["e-composer-migrate"], label: "Database migration" },
    { id: "optimize", nodeIds: ["laravel-optimize"], edgeIds: ["e-migrate-opt"], label: "Laravel optimization" },
    { id: "queue", nodeIds: ["queue-restart"], edgeIds: ["e-opt-queue"], label: "Queue restart" },
    { id: "permissions", nodeIds: ["permissions"], edgeIds: ["e-queue-perms"], label: "Permissions" },
    { id: "success", nodeIds: ["success"], edgeIds: ["e-perms-success"], label: "Deployment successful" },
  ];

  return [...common, ...(branch === "dev" ? devPath : mainPath), ...tail];
}

export function getActiveEdgeIdsForBranch(branch: Branch): Set<string> {
  const shared = pipelineEdges.filter((e) => !e.branch || e.branch === "shared").map((e) => e.id);
  const branchEdges = pipelineEdges.filter((e) => e.branch === branch).map((e) => e.id);
  return new Set([...shared, ...branchEdges]);
}
