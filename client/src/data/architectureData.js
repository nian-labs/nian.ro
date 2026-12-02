export const architectureOrder = [
  'infrastructure',
  'ai-automation',
  'devops-pipelines',
];

export const architecturePillars = {
  infrastructure: {
    slug: 'infrastructure',
    title: 'Infrastructure',
    subtitle: 'Self-Hosted Linux, K3s (k3d) & Zero-Trust Overlay',
    badge: 'Self-Hosted Architecture',
    accent: '#0ea5e9',
    glow: 'rgba(14, 165, 233, 0.18)',
    icon: 'fa-solid fa-server',
    overview:
      'A production-grade self-hosted Linux platform built around strict single-runtime separation: user-facing web applications and APIs run inside isolated multi-node Kubernetes (k3d / K3s) namespaces behind Traefik ingress, while host observability, DNS filtering, security posture, and hardware-accelerated media services run via Docker Compose with zero public router port forwarding.',
    metrics: [
      { value: 'Single-Runtime', label: 'Strict K8s vs. Compose Split' },
      { value: 'Zero', label: 'Public Router Port Forwards' },
      { value: '24/7', label: 'Declarative Telemetry & Uptime' },
    ],
    flowTitle: 'Traffic, Runtime & Observability Topology',
    flowSteps: [
      {
        step: '01',
        title: 'Zero-Trust Perimeter',
        detail:
          'Default-deny UFW firewall, key-only SSH + Fail2Ban hardening, zero exposed WAN ports, and an encrypted Tailscale mesh.',
      },
      {
        step: '02',
        title: 'DNS & Single Ingress',
        detail:
          'Host-level AdGuard Home DNS filtering and local rewrites feeding a unified Traefik Ingress Controller.',
      },
      {
        step: '03',
        title: 'Dual Runtime Plane',
        detail:
          'Multi-node k3d (K3s) cluster for web & SaaS workloads; Dockge-managed Docker Compose for stateful platform services.',
      },
      {
        step: '04',
        title: 'Observability & Posture',
        detail:
          'Declarative AutoKuma + Uptime Kuma probes, Beszel metrics, Dozzle live logs, Portainer unified view, and HarborGuard checks.',
      },
    ],
    pillars: [
      {
        icon: 'fa-solid fa-cubes',
        title: 'Strict Single-Runtime Placement',
        description:
          'Consumer web apps and APIs run exclusively in isolated k3d (K3s) namespaces with CoreDNS, metrics-server, local-path storage, and Traefik routing—eliminating duplicate host containers and port conflicts.',
      },
      {
        icon: 'fa-solid fa-shield-halved',
        title: 'Zero-Trust Networking & Tag-Based Mesh',
        description:
          'All host ports stay locked to trusted LAN and bridge subnets under UFW. Remote access operates over a native Tailscale overlay using ACL grants and device tags to isolate non-admin clients to specific ports with zero SSH reachability.',
      },
      {
        icon: 'fa-solid fa-chart-line',
        title: 'Declarative Observability & Security',
        description:
          'AutoKuma provisions HTTP health monitors directly from container labels into Uptime Kuma, paired with Beszel host/container telemetry, Dozzle log streaming, Portainer lifecycle visibility, and HarborGuard posture audits.',
      },
      {
        icon: 'fa-solid fa-network-wired',
        title: 'Local DNS & Hardware-Accelerated Media',
        description:
          'AdGuard Home provides network-wide tracker blocking and internal domain rewrites, while host-level Jellyfin leverages AMD VAAPI hardware transcoding alongside native LAN discovery.',
      },
    ],
    stack: [
      'Ubuntu Linux',
      'Kubernetes (k3d / K3s)',
      'Traefik Ingress',
      'Docker Compose',
      'Dockge',
      'Portainer CE',
      'Tailscale ACLs',
      'UFW & Fail2Ban',
      'AdGuard Home',
      'Uptime Kuma + AutoKuma',
      'Beszel',
      'Dozzle',
      'HarborGuard',
      'Jellyfin (AMD VAAPI)',
    ],
  },

  'ai-automation': {
    slug: 'ai-automation',
    title: 'AI Automation',
    subtitle: 'Antigravity over SSH, n8n Orchestration & Local LLMs',
    badge: 'Agentic & Local AI',
    accent: '#8b5cf6',
    glow: 'rgba(139, 92, 246, 0.18)',
    icon: 'fa-solid fa-microchip',
    overview:
      'A hybrid automation layer combining agentic engineering via Antigravity over encrypted SSH with self-hosted n8n workflows and local open-weight LLM inference. Infrastructure diagnostics, Kubernetes rollouts, and large-scale document processing run privately on dedicated hardware with zero per-call cloud API fees.',
    metrics: [
      { value: 'SSH Agent', label: 'Antigravity Live Ops' },
      { value: '8K Window', label: 'Bounded Chunk Processing' },
      { value: '100% Local', label: 'Private LLM Inference' },
    ],
    flowTitle: 'Agentic Operations & Local LLM Pipeline',
    flowSteps: [
      {
        step: '01',
        title: 'Agentic SSH Ops',
        detail:
          'Antigravity operates over encrypted SSH for live cluster diagnostics, security hardening, Compose tuning, and architecture docs.',
      },
      {
        step: '02',
        title: 'Self-Hosted Orchestration',
        detail:
          'Containerized n8n workflows coordinate file ingestion, scheduled triggers, retry pacing, and structured output routing.',
      },
      {
        step: '03',
        title: 'Context Engineering',
        detail:
          'Deterministic Markdown chunking (~10k chars) and keyword pre-filtering skip irrelevant segments before hitting the model.',
      },
      {
        step: '04',
        title: 'Local LLM Inference',
        detail:
          'LM Studio serves open-weight Gemma-family models via an OpenAI-compatible API, persisting only relevant extracted findings.',
      },
    ],
    pillars: [
      {
        icon: 'fa-solid fa-terminal',
        title: 'Antigravity over Encrypted SSH',
        description:
          'Direct agentic engineering sessions executed inside the live Linux environment over Tailscale SSH—automating multi-container health checks, firewall validation, Kubernetes troubleshooting, and synchronized documentation.',
      },
      {
        icon: 'fa-solid fa-diagram-project',
        title: 'Self-Hosted n8n Orchestration',
        description:
          'Dockerized n8n engine orchestrating multi-step file transformations, webhook integrations, and controlled execution pacing without external SaaS execution limits or recurring fees.',
      },
      {
        icon: 'fa-solid fa-brain',
        title: 'Local Open-Weight LLM Inference',
        description:
          'Connects n8n through an OpenAI-compatible local chat endpoint to open-weight Gemma models hosted in LM Studio, keeping sensitive technical documents and prompts completely on-premises.',
      },
      {
        icon: 'fa-solid fa-sliders',
        title: 'Bounded Context & Throughput Control',
        description:
          'Splits large technical Markdown datasets into bounded slices safe for an 8192-token ceiling, applying keyword pre-filtering and strict saved-vs-skipped persistence to eliminate wasted inference cycles.',
      },
    ],
    stack: [
      'Antigravity (SSH Agent)',
      'n8n',
      'LM Studio',
      'Open-Weight Gemma Models',
      'OpenAI-Compatible API',
      'Tailscale SSH',
      'Context Chunking',
      'Prompt Engineering',
      'Docker Compose',
    ],
  },

  'devops-pipelines': {
    slug: 'devops-pipelines',
    title: 'DevOps Pipelines',
    subtitle: 'Org-Wide GitHub Runner, App Scaffolding & 1:1:1 GitOps',
    badge: 'GitOps & Automation',
    accent: '#10b981',
    glow: 'rgba(16, 185, 129, 0.18)',
    icon: 'fa-solid fa-infinity',
    overview:
      'An organization-wide CI/CD and application onboarding system designed around a strict 1:1:1 sync model (Workstation -> GitHub Organization -> Self-Hosted Kubernetes). A single shared runner and an interactive scaffolding generator let any new repository ship with standardized manifests, automated rollouts, and uptime monitors in minutes.',
    metrics: [
      { value: '1:1:1 Sync', label: 'Code, GitHub & Cluster Parity' },
      { value: '5 Manifests', label: 'Standardized K8s Contract' },
      { value: 'Zero-Copy', label: 'Direct k3d Image Import' },
    ],
    flowTitle: 'Automated CI/CD & Onboarding Lifecycle',
    flowSteps: [
      {
        step: '01',
        title: 'Source Push',
        detail:
          'Commits pushed to main (or manual workflow dispatch) inside the GitHub Organization trigger deployment automatically.',
      },
      {
        step: '02',
        title: 'Org-Wide Runner',
        detail:
          'A single self-hosted GitHub Actions runner registered at the org level executes jobs without per-repo key setup.',
      },
      {
        step: '03',
        title: 'Local Image Build',
        detail:
          'Multi-stage Docker image built directly on the host, eliminating external container registry roundtrips.',
      },
      {
        step: '04',
        title: 'Cluster Import',
        detail:
          'Image imported straight into k3d nodes and wired to 5 standardized manifests (Namespace, ConfigMap, Deployment, Service, Ingress).',
      },
      {
        step: '05',
        title: 'Verified Rollout',
        detail:
          'Zero-downtime kubectl rollout restart verified via readiness timeout and monitored automatically by AutoKuma.',
      },
    ],
    pillars: [
      {
        icon: 'fa-brands fa-github',
        title: 'Organization-Level Self-Hosted Runner',
        description:
          'Registered once at the GitHub Organization scope so every new repository immediately inherits automated self-hosted CI/CD execution without duplicating runner agents or distributing SSH secrets.',
      },
      {
        icon: 'fa-solid fa-wand-magic-sparkles',
        title: 'One-Command App Scaffolding Script',
        description:
          'An interactive onboarding script takes a repo slug, domain, port, and replica count—automatically generating the GitHub Actions workflow, all 5 Kubernetes manifests, rollout scripts, and AutoKuma monitor labels.',
      },
      {
        icon: 'fa-solid fa-layer-group',
        title: 'Standardized 5-Manifest K8s Contract',
        description:
          'Every application follows an identical declarative footprint: isolated Namespace, stdout logging ConfigMap, local-image Deployment, ClusterIP Service, and dual-host Traefik Ingress (public + internal).',
      },
      {
        icon: 'fa-solid fa-rotate',
        title: '1:1:1 GitOps Sync & Rollout Verification',
        description:
          'Each deployment pulls main, builds a fresh multi-stage container, imports it into k3d, restarts the deployment, waits for rollout readiness within 90s, and confirms HTTP 200 OK health in Uptime Kuma.',
      },
    ],
    stack: [
      'GitHub Actions',
      'Self-Hosted Org Runner',
      'Bash Scaffolding',
      'Multi-Stage Docker',
      'k3d Image Import',
      'kubectl Rollouts',
      'Kubernetes YAML',
      'Traefik Dual-Host Ingress',
      'AutoKuma Monitors',
    ],
  },
};
