export type ProjectStatus = 'complete' | 'in-progress' | 'planned'
export type ProjectType = 'personal-lab' | 'portfolio-project'

export interface ProjectFeature {
  text: string
  status: ProjectStatus
}

export interface ArchitectureNode {
  id: string
  label: string
  detail?: string
  tier: 'ingest' | 'process' | 'serve' | 'observe' | 'secure' | 'store' | 'ci'
}

export interface Project {
  slug: string
  title: string
  tagline: string
  type: ProjectType
  status: ProjectStatus
  statusLabel: string
  roleFit: string[]
  problem: string
  approach: string
  stack: string[]
  features: ProjectFeature[]
  implementation: string[]
  decisions: string[]
  challenges: string[]
  outcomes: string[]
  architecture: {
    summary: string
    nodes: ArchitectureNode[]
    flows: Array<{ from: string; to: string; label?: string }>
  }
  repoUrl: string
  screenshotNote: string
}

export const projects: Project[] = [
  {
    slug: 'mlops-customer-churn',
    title: 'MLOps Customer Churn Pipeline',
    tagline:
      'Telco churn modeling with disciplined preprocessing, baseline Logistic Regression and MLflow tracking — ongoing MLOps maturity path.',
    type: 'portfolio-project',
    status: 'in-progress',
    statusLabel: 'In progress — core training path complete; MLOps extensions planned',
    roleFit: ['MLOps Engineer', 'DevOps Engineer', 'Platform Engineer'],
    problem:
      'Customer churn prediction needs a reproducible path from raw telco data to evaluated models. Without experiment tracking and clear train/validation/test discipline, results are hard to compare or operationalize.',
    approach:
      'Build a transparent baseline pipeline: clean and preprocess the telco churn dataset, encode categoricals, scale numerics, train Logistic Regression, evaluate honestly, and log runs with MLflow. Treat advanced serving and automation as planned next steps — not claimed as done.',
    stack: [
      'Python',
      'pandas',
      'scikit-learn',
      'Logistic Regression',
      'StandardScaler',
      'OneHotEncoder',
      'MLflow',
      'FastAPI (planned serving context)',
    ],
    features: [
      { text: 'Telco customer churn dataset ingestion and cleaning', status: 'complete' },
      { text: 'Preprocessing with StandardScaler and OneHotEncoder', status: 'complete' },
      { text: 'Train / validation / test split discipline', status: 'complete' },
      { text: 'Baseline Logistic Regression training and evaluation', status: 'complete' },
      { text: 'MLflow experiment tracking for runs and metrics', status: 'complete' },
      { text: 'Model registry and promotion workflow', status: 'planned' },
      { text: 'Automated retraining CI pipeline', status: 'planned' },
      { text: 'FastAPI inference service with health checks', status: 'planned' },
      { text: 'Containerized model serving with monitoring hooks', status: 'planned' },
    ],
    implementation: [
      'Loaded and cleaned the telco churn dataset; handled missing values and categorical fields before modeling.',
      'Applied ColumnTransformer-style preprocessing: OneHotEncoder for categoricals, StandardScaler for numeric features.',
      'Split data into train, validation and test sets to avoid leaking evaluation signal into training decisions.',
      'Trained a baseline Logistic Regression model as an interpretable starting point for churn classification.',
      'Logged parameters, metrics and artifacts to MLflow for experiment comparison.',
    ],
    decisions: [
      'Chose Logistic Regression first for interpretability and a strong baseline before complex models.',
      'Separated preprocessing from estimation so encoding/scaling can be reused consistently at inference time (planned).',
      'Adopted MLflow early so experiment history is captured as the pipeline grows.',
      'Explicitly mark registry, CI retraining and serving as planned — honest status for recruiters.',
    ],
    challenges: [
      'Class imbalance and feature leakage risks require careful split and evaluation design.',
      'Moving from notebook-style exploration to a maintainable pipeline structure.',
      'Defining what “production-ready MLOps” means without overstating a personal lab.',
    ],
    outcomes: [
      'A documented, reproducible baseline churn pipeline with MLflow tracking.',
      'Clear backlog for registry, automation and serving — aligned to junior MLOps growth.',
    ],
    architecture: {
      summary:
        'Batch-oriented training pipeline with tracked experiments; serving and registry shown as planned stages.',
      nodes: [
        { id: 'raw', label: 'Telco churn CSV', detail: 'Raw features + churn label', tier: 'ingest' },
        { id: 'clean', label: 'Clean & validate', detail: 'Missing values, types', tier: 'process' },
        { id: 'prep', label: 'Preprocess', detail: 'OneHot + StandardScaler', tier: 'process' },
        { id: 'split', label: 'Train / Val / Test', tier: 'process' },
        { id: 'train', label: 'Logistic Regression', tier: 'process' },
        { id: 'mlflow', label: 'MLflow tracking', detail: 'Params, metrics, artifacts', tier: 'observe' },
        { id: 'eval', label: 'Evaluation', detail: 'Held-out metrics', tier: 'observe' },
        { id: 'registry', label: 'Model registry', detail: 'Planned', tier: 'store' },
        { id: 'serve', label: 'Inference API', detail: 'Planned FastAPI', tier: 'serve' },
      ],
      flows: [
        { from: 'raw', to: 'clean' },
        { from: 'clean', to: 'prep' },
        { from: 'prep', to: 'split' },
        { from: 'split', to: 'train' },
        { from: 'train', to: 'mlflow', label: 'log' },
        { from: 'train', to: 'eval' },
        { from: 'eval', to: 'mlflow', label: 'metrics' },
        { from: 'mlflow', to: 'registry', label: 'planned' },
        { from: 'registry', to: 'serve', label: 'planned' },
      ],
    },
    repoUrl: 'https://github.com/[YOUR-GITHUB]/mlops-customer-churn',
    screenshotNote:
      'Add screenshots of MLflow UI runs, confusion matrix / ROC plots, and preprocessing notebooks under public/projects/mlops-churn/.',
  },
  {
    slug: 'securerelease-ci',
    title: 'SecureRelease CI',
    tagline:
      'FastAPI service with automated tests and shift-left security: Bandit, pip-audit, Docker and Trivy in CI.',
    type: 'portfolio-project',
    status: 'complete',
    statusLabel: 'Complete as a security-focused CI lab',
    roleFit: ['DevSecOps Engineer', 'DevOps Engineer', 'Platform Engineer'],
    problem:
      'Shipping Python APIs without automated tests and vulnerability scanning leaves dependency and code risks undiscovered until late. Teams need a repeatable “secure release” gate before images move forward.',
    approach:
      'Wrap a FastAPI application in a CI pipeline that runs unit tests, Bandit SAST, pip-audit for dependencies, builds a Docker image and scans it with Trivy — failing the pipeline on defined severity thresholds where configured.',
    stack: [
      'Python',
      'FastAPI',
      'pytest',
      'Bandit',
      'pip-audit',
      'Docker',
      'Trivy',
      'GitHub Actions',
    ],
    features: [
      { text: 'FastAPI application under version control', status: 'complete' },
      { text: 'Automated test job in CI', status: 'complete' },
      { text: 'Bandit static analysis for Python', status: 'complete' },
      { text: 'pip-audit dependency vulnerability checks', status: 'complete' },
      { text: 'Docker image build', status: 'complete' },
      { text: 'Trivy container vulnerability scanning', status: 'complete' },
    ],
    implementation: [
      'Structured a FastAPI project with tests that run headlessly in CI.',
      'Added Bandit to catch common Python security anti-patterns early.',
      'Integrated pip-audit to surface known vulnerable packages before release.',
      'Built a container image and scanned it with Trivy as part of the same pipeline narrative.',
    ],
    decisions: [
      'Shift-left: security scanners run in CI, not as an afterthought.',
      'Separate concerns — unit tests vs SAST vs dependency audit vs image scan — so failures are diagnosable.',
      'Use free, open-source scanners suitable for individual and team repos.',
    ],
    challenges: [
      'Tuning severity gates so the pipeline is useful without being impossibly noisy.',
      'Keeping base images and dependencies updated as advisories change.',
    ],
    outcomes: [
      'A concrete DevSecOps demo: test + SAST + dependency audit + image scan.',
      'Evidence of secure delivery thinking relevant to UAE DevOps / DevSecOps roles.',
    ],
    architecture: {
      summary: 'Linear CI security gates from source to scanned container image.',
      nodes: [
        { id: 'src', label: 'FastAPI source', tier: 'ingest' },
        { id: 'test', label: 'Automated tests', tier: 'ci' },
        { id: 'bandit', label: 'Bandit SAST', tier: 'secure' },
        { id: 'pip', label: 'pip-audit', tier: 'secure' },
        { id: 'docker', label: 'Docker build', tier: 'ci' },
        { id: 'trivy', label: 'Trivy scan', tier: 'secure' },
        { id: 'artifact', label: 'Release candidate image', tier: 'store' },
      ],
      flows: [
        { from: 'src', to: 'test' },
        { from: 'test', to: 'bandit' },
        { from: 'bandit', to: 'pip' },
        { from: 'pip', to: 'docker' },
        { from: 'docker', to: 'trivy' },
        { from: 'trivy', to: 'artifact', label: 'pass gates' },
      ],
    },
    repoUrl: 'https://github.com/[YOUR-GITHUB]/securerelease-ci',
    screenshotNote:
      'Add CI run screenshots (green checks, Bandit/pip-audit/Trivy logs) under public/projects/securerelease/.',
  },
  {
    slug: 'devops-production-lab',
    title: 'DevOps Production Lab',
    tagline:
      'Multi-service stack: Node/Express, PostgreSQL, Nginx, Docker Compose, Prometheus, Grafana and Alertmanager.',
    type: 'personal-lab',
    status: 'complete',
    statusLabel: 'Complete as a local production-style lab',
    roleFit: [
      'Site Reliability Engineer',
      'DevOps Engineer',
      'Cloud Infrastructure Engineer',
      'Platform Engineer',
    ],
    problem:
      'Understanding production operations requires more than a single container. Engineers need a safe lab that mirrors how apps, databases, reverse proxies and observability components connect.',
    approach:
      'Compose a Node.js/Express application with PostgreSQL behind Nginx, instrument the stack with Prometheus exporters, visualize in Grafana and route alerts through Alertmanager — all runnable locally via Docker Compose.',
    stack: [
      'Node.js',
      'Express',
      'PostgreSQL',
      'Docker Compose',
      'Nginx',
      'Prometheus',
      'Grafana',
      'Alertmanager',
      'Exporters',
    ],
    features: [
      { text: 'Node.js/Express application service', status: 'complete' },
      { text: 'PostgreSQL data tier in Compose', status: 'complete' },
      { text: 'Nginx reverse proxy edge', status: 'complete' },
      { text: 'Prometheus scraping + exporters', status: 'complete' },
      { text: 'Grafana dashboards', status: 'complete' },
      { text: 'Alertmanager wiring', status: 'complete' },
    ],
    implementation: [
      'Defined a Compose network with app, database, proxy and monitoring services.',
      'Fronted the app with Nginx to practice edge routing patterns.',
      'Configured Prometheus scrape targets and exporters for host/app/db-style signals in a lab context.',
      'Built Grafana dashboards and connected Alertmanager for alert routing practice.',
    ],
    decisions: [
      'Optimize for learnability: one Compose file (or small set) that boots a coherent topology.',
      'Separate app traffic path (Nginx → app → Postgres) from observability path (exporters → Prometheus → Grafana/Alertmanager).',
      'Label this as a lab — not a claim of production on-call ownership.',
    ],
    challenges: [
      'Service discovery and scrape config drift when containers restart or ports change.',
      'Keeping dashboards meaningful with synthetic or low-traffic lab metrics.',
    ],
    outcomes: [
      'A portable reliability lab demonstrating observability and multi-tier service design.',
      'Interview-ready stories about metrics, alerts and dependency topology.',
    ],
    architecture: {
      summary: 'Edge → app → database, with a parallel metrics and alerting plane.',
      nodes: [
        { id: 'user', label: 'Client', tier: 'ingest' },
        { id: 'nginx', label: 'Nginx', detail: 'Reverse proxy', tier: 'serve' },
        { id: 'app', label: 'Express API', tier: 'serve' },
        { id: 'db', label: 'PostgreSQL', tier: 'store' },
        { id: 'exp', label: 'Exporters', tier: 'observe' },
        { id: 'prom', label: 'Prometheus', tier: 'observe' },
        { id: 'graf', label: 'Grafana', tier: 'observe' },
        { id: 'am', label: 'Alertmanager', tier: 'observe' },
      ],
      flows: [
        { from: 'user', to: 'nginx' },
        { from: 'nginx', to: 'app' },
        { from: 'app', to: 'db' },
        { from: 'app', to: 'exp', label: 'metrics' },
        { from: 'db', to: 'exp', label: 'metrics' },
        { from: 'exp', to: 'prom' },
        { from: 'prom', to: 'graf' },
        { from: 'prom', to: 'am', label: 'alerts' },
      ],
    },
    repoUrl: 'https://github.com/[YOUR-GITHUB]/devops-production-lab',
    screenshotNote:
      'Add Grafana dashboard and Compose `ps` / architecture screenshots under public/projects/devops-lab/.',
  },
  {
    slug: 'github-actions-cicd',
    title: 'GitHub Actions CI/CD',
    tagline:
      'Python tests, Docker image build and publish to GitHub Container Registry.',
    type: 'portfolio-project',
    status: 'complete',
    statusLabel: 'Complete CI/CD demonstration',
    roleFit: ['DevOps Engineer', 'Platform Engineer', 'Azure Cloud Engineer'],
    problem:
      'Manual image builds and untested merges slow teams down and increase regression risk. A minimal CI/CD path should validate code and publish versioned artifacts automatically.',
    approach:
      'Implement a GitHub Actions workflow that runs Python tests, builds a Docker image and pushes it to GitHub Container Registry (GHCR) using repository permissions and tagging conventions.',
    stack: [
      'Python',
      'pytest',
      'Docker',
      'GitHub Actions',
      'GitHub Container Registry',
    ],
    features: [
      { text: 'CI workflow on push / pull request', status: 'complete' },
      { text: 'Python automated tests', status: 'complete' },
      { text: 'Docker image build', status: 'complete' },
      { text: 'Publish to GHCR', status: 'complete' },
    ],
    implementation: [
      'Authored a workflow that checks out code, sets up Python and runs the test suite.',
      'Built a Docker image tagged for GHCR after tests pass.',
      'Authenticated to GHCR and pushed the image for reusable consumption.',
    ],
    decisions: [
      'Keep the pipeline readable: test → build → push as a clear story for interviews.',
      'Use GHCR to avoid paid registries while practicing real artifact publishing.',
      'Fail fast on test failures before spending time on image publish.',
    ],
    challenges: [
      'Permissions and token scopes for GHCR in Actions.',
      'Image tagging strategy (sha / branch / semver) for traceability.',
    ],
    outcomes: [
      'End-to-end CI/CD demo from commit to published container artifact.',
      'Foundation to extend with security scans (as in SecureRelease CI).',
    ],
    architecture: {
      summary: 'GitHub-hosted pipeline producing a registry artifact.',
      nodes: [
        { id: 'commit', label: 'Git push / PR', tier: 'ingest' },
        { id: 'gha', label: 'GitHub Actions', tier: 'ci' },
        { id: 'tests', label: 'Python tests', tier: 'ci' },
        { id: 'build', label: 'Docker build', tier: 'ci' },
        { id: 'ghcr', label: 'GHCR', detail: 'Image registry', tier: 'store' },
      ],
      flows: [
        { from: 'commit', to: 'gha' },
        { from: 'gha', to: 'tests' },
        { from: 'tests', to: 'build', label: 'on pass' },
        { from: 'build', to: 'ghcr', label: 'push' },
      ],
    },
    repoUrl: 'https://github.com/[YOUR-GITHUB]/github-actions-cicd',
    screenshotNote:
      'Add Actions run and GHCR package screenshots under public/projects/gha-cicd/.',
  },
]

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug)
}
