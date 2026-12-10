import classNames from 'classnames';
import {FC, memo, useCallback, useState} from 'react';

/* ---------- 1. EDU Cloud Manager: High-Level System Architecture ---------- */
const PlatformArchitecture: FC = memo(() => (
  <div className="mt-7 rounded-xl border border-line bg-paper p-5">
    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
      <div>
        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-accent">
          System architecture
        </p>
        <p className="mt-0.5 font-headline text-sm font-bold text-ink">
          Async state-machine control plane &amp; AWS lifecycle automation
        </p>
      </div>
      <span className="rounded border border-line bg-white px-2 py-0.5 font-mono text-[10px] text-ink-muted">
        Abstracted view
      </span>
    </div>

    <div className="mt-4 grid gap-2 sm:grid-cols-3">
      {[
        {title: 'Instructor Web UI', detail: 'Bulk grade, audit log, leaderboard, lookup'},
        {title: 'Course Self-Service', detail: 'API Gateway + Lambda triggered from LMS'},
        {title: 'Scheduled Batch Jobs', detail: 'Auto-stop, expiry & cleanup state machines'},
      ].map(item => (
        <div className="rounded-lg border border-line bg-white p-3" key={item.title}>
          <div className="font-mono text-[11px] font-semibold text-ink">{item.title}</div>
          <div className="mt-1 text-xs text-ink-muted">{item.detail}</div>
        </div>
      ))}
    </div>

    <div aria-hidden className="my-2 text-center font-mono text-xs text-navy">
      ↓
    </div>

    <div className="rounded-xl border border-navy/30 bg-navy-soft p-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-headline text-xs font-extrabold uppercase tracking-wider text-navy">
          Flask Control Plane
        </span>
        <span className="font-mono text-[10px] text-ink-2">
          SQLAlchemy · PostgreSQL · APScheduler (20-worker persistent job store)
        </span>
      </div>
      <div className="mt-2.5 flex flex-wrap gap-1.5 font-mono text-[10px] text-navy">
        {['GradeAttempt', 'ProvisionLog', 'AuditLog', 'AccountInventory', 'DailyCostSync'].map(m => (
          <span className="rounded border border-navy/15 bg-white px-2 py-0.5" key={m}>
            {m}
          </span>
        ))}
      </div>
    </div>

    <div aria-hidden className="my-2 text-center font-mono text-xs text-navy">
      ↓ &nbsp; &nbsp; &nbsp; &nbsp; ↓ &nbsp; &nbsp; &nbsp; &nbsp; ↓
    </div>

    <div className="grid gap-3 md:grid-cols-3">
      <div className="rounded-lg border border-line bg-white p-3.5">
        <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-accent">
          1 · Grading State Machine
        </div>
        <ol className="mt-2 space-y-1.5 font-mono text-[11px] text-ink-2">
          <li>1. Check env state (Start if stopped)</li>
          <li>2. Reschedule poll until Ready</li>
          <li>3. Dispatch pluggable Grader (7 certs)</li>
          <li>4. Emit PASS/FAIL (+pts) log</li>
          <li>5. Generate GPT-4o study report</li>
        </ol>
      </div>

      <div className="rounded-lg border border-line bg-white p-3.5">
        <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-navy">
          2 · Cleanup &amp; Lifecycle
        </div>
        <ol className="mt-2 space-y-1.5 font-mono text-[11px] text-ink-2">
          <li>1. Provision lab &amp; auto-stop timer</li>
          <li>2. Stateful cleanup: Stop → Poll → Terminate</li>
          <li>3. Timezone-aware exam expiry</li>
          <li>4. Grace-period account deletion</li>
          <li>5. S3 sync for exam rubrics &amp; files</li>
        </ol>
      </div>

      <div className="rounded-lg border border-line bg-white p-3.5">
        <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-amber-700">
          3 · Partner AWS Factory
        </div>
        <ol className="mt-2 space-y-1.5 font-mono text-[11px] text-ink-2">
          <li>1. Create org sub-account via boto3</li>
          <li>2. Provision IAM Identity Center SSO</li>
          <li>3. Attach AWS Budgets threshold alerts</li>
          <li>4. Sync daily Cost Explorer spend</li>
          <li>5. Reset account via aws-nuke</li>
        </ol>
      </div>
    </div>

    <p className="mt-3 font-mono text-[11px] text-ink-muted">
      Persistent job IDs make every boot, grade, and teardown step idempotent across server restarts.
    </p>
  </div>
));

/* ---------- 2. AWS & Kubernetes Course: Interactive Stack Explorer ---------- */
const cloudLayers = [
  {
    id: 'iam',
    badge: 'Modules 1–2',
    title: 'AWS Account & Identity',
    services: ['AWS Organizations', 'IAM Identity Center (SSO)', 'CLI Profiles', 'AWS Budgets'],
    learnersBuild:
      'Authenticate into a dedicated sandbox AWS account via SSO, install Kubernetes/Helm/AWS CLI tooling, and validate IAM boundaries before provisioning infrastructure.',
    examFocus: 'Diagnose misconfigured IAM roles, cluster access entries, or expired permissions blocking kubectl.',
  },
  {
    id: 'network',
    badge: 'Module 3',
    title: 'VPC, Subnets & Security Groups',
    services: ['Amazon VPC', 'Public & Private Subnets', 'Subnet Load-Balancer Tags', 'Shared Security Group'],
    learnersBuild:
      'Design and build the network foundation from scratch, tag subnets for Kubernetes ingress discovery, and lock down ingress/egress traffic via shared security groups.',
    examFocus: 'Troubleshoot missing subnet tags or overly restrictive security group rules breaking ALB provisioning.',
  },
  {
    id: 'eks',
    badge: 'Modules 4–5',
    title: 'Amazon EKS & Kubernetes Add-ons',
    services: ['EKS Control Plane', 'Managed Node Groups', 'AWS Load Balancer Controller', 'EFS CSI Driver'],
    learnersBuild:
      'Create cluster/node IAM roles, stand up the EKS cluster and scheduled node groups, grant cluster access, and install core networking and storage controllers.',
    examFocus: 'Debug CrashLoopBackOff pods, unschedulable workloads, or broken CSI/controller add-ons.',
  },
  {
    id: 'data',
    badge: 'Module 6',
    title: 'Managed Data & Storage Services',
    services: ['RDS PostgreSQL', 'Amazon EFS', 'Amazon S3', 'DB Subnet Groups'],
    learnersBuild:
      'Provision persistent metadata storage (RDS PostgreSQL), shared cluster file storage (EFS), and object storage (S3) wired securely inside private subnets.',
    examFocus: 'Identify broken DB connectivity, security group mismatches, or failed persistent volume mounts.',
  },
  {
    id: 'helm',
    badge: 'Modules 7–9',
    title: 'Helm Deployment & Day 2 Operations',
    services: ['Helm Charts', 'Management & App Pods', 'N-8 Release Planning', 'Fault-Injection Exam'],
    learnersBuild:
      'Deploy the management layer and first live Strategy environment via Helm, then practice scaling, backup/restore, upgrade planning, and live fault diagnosis.',
    examFocus: 'Passing requires diagnosing and repairing real injected faults inside a live EKS deployment.',
  },
] as const;

const CloudArchitecture: FC = memo(() => {
  const [selectedId, setSelectedId] = useState<string>(cloudLayers[2].id);
  const active = cloudLayers.find(l => l.id === selectedId) ?? cloudLayers[0];

  return (
    <div className="mt-7 rounded-xl border border-line bg-paper p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
        <div>
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-accent">
            Interactive stack map
          </p>
          <p className="mt-0.5 font-headline text-sm font-bold text-ink">
            Click any layer to inspect what learners build &amp; troubleshoot
          </p>
        </div>
        <span className="font-mono text-[10px] text-ink-muted">Modules 1–9 + Live Exam</span>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-[1.05fr_1fr]">
        <div className="space-y-2" role="tablist">
          {cloudLayers.map(layer => {
            const isSelected = layer.id === active.id;
            return (
              <button
                aria-selected={isSelected}
                className={classNames(
                  'w-full rounded-lg border p-3 text-left transition',
                  isSelected
                    ? 'border-navy bg-navy-soft'
                    : 'border-line bg-white hover:border-line-strong hover:bg-white',
                )}
                key={layer.id}
                onClick={() => setSelectedId(layer.id)}
                role="tab"
                type="button">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={classNames('font-headline text-xs font-bold', isSelected ? 'text-navy' : 'text-ink')}>
                    {layer.title}
                  </span>
                  <span className="font-mono text-[10px] text-ink-muted">{layer.badge}</span>
                </div>
                <div className="mt-1.5 flex flex-wrap gap-1">
                  {layer.services.map(s => (
                    <span
                      className="rounded border border-line bg-white px-1.5 py-0.5 font-mono text-[10px] text-ink-2"
                      key={s}>
                      {s}
                    </span>
                  ))}
                </div>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-line bg-white p-4">
          <div>
            <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-accent">
              {active.badge}
            </span>
            <h5 className="mt-1 font-headline text-base font-extrabold text-ink">{active.title}</h5>

            <div className="mt-4">
              <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
                Hands-on labs
              </div>
              <p className="mt-1 text-sm leading-relaxed text-ink-2">{active.learnersBuild}</p>
            </div>

            <div className="mt-4 rounded-lg border border-accent-border bg-accent-soft p-3">
              <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-accent">
                Live troubleshooting exam
              </div>
              <p className="mt-1 text-xs leading-relaxed text-ink">{active.examFocus}</p>
            </div>
          </div>

          <p className="mt-4 border-t border-line pt-3 font-mono text-[10px] text-ink-muted">
            Each lab pairs numbered build steps with a collapsible “Why this approach?” panel.
          </p>
        </div>
      </div>
    </div>
  );
});

/* ---------- 3. Semantic Layer Cert: Isomorphic Star Schema & Rubric Explorer ---------- */
const industryTracks = [
  {
    id: 'retail',
    name: 'Retail',
    entity: 'Store',
    customer: 'Customer_ID',
    employee: 'Employee_ID',
    volume: 'Units_Sold',
    financial: 'Revenue',
    bqTable: 'retail_fact_transactions',
  },
  {
    id: 'fsi',
    name: 'Financial Services',
    entity: 'Branch',
    customer: 'Client_ID',
    employee: 'Advisor_ID',
    volume: 'New_Accounts',
    financial: 'Assets_Under_Management',
    bqTable: 'fsi_fact_transactions',
  },
  {
    id: 'lifesci',
    name: 'Life Sciences',
    entity: 'Clinic',
    customer: 'Patient_ID',
    employee: 'Provider_ID',
    volume: 'Procedures_Done',
    financial: 'Billed_Amount',
    bqTable: 'lifesci_fact_transactions',
  },
  {
    id: 'public',
    name: 'Public Sector',
    entity: 'Office',
    customer: 'Citizen_ID',
    employee: 'Officer_ID',
    volume: 'Cases_Resolved',
    financial: 'Funds_Disbursed',
    bqTable: 'public_fact_transactions',
  },
  {
    id: 'saas',
    name: 'SaaS',
    entity: 'Hub',
    customer: 'Account_ID',
    employee: 'Rep_ID',
    volume: 'Seats_Sold',
    financial: 'Annual_Recurring_Revenue',
    bqTable: 'saas_fact_transactions',
  },
] as const;

const SemanticArchitecture: FC = memo(() => {
  const [trackId, setTrackId] = useState<string>(industryTracks[0].id);
  const track = industryTracks.find(t => t.id === trackId) ?? industryTracks[0];
  const selectTrack = useCallback((id: string) => setTrackId(id), []);

  return (
    <div className="mt-7 rounded-xl border border-line bg-paper p-5">
      <div className="border-b border-line pb-3">
        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-accent">
          Isomorphic schema &amp; hybrid warehouse design
        </p>
        <p className="mt-0.5 font-headline text-sm font-bold text-ink">
          One deterministic math engine (seed=42) → 5 industry tracks → 1 automated answer key
        </p>
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5" role="tablist">
        {industryTracks.map(t => (
          <button
            aria-selected={t.id === track.id}
            className={classNames(
              'rounded-md border px-3 py-1 font-mono text-xs transition',
              t.id === track.id
                ? 'border-navy bg-navy font-semibold text-white'
                : 'border-line bg-white text-ink-muted hover:border-line-strong hover:text-ink',
            )}
            key={t.id}
            onClick={() => selectTrack(t.id)}
            role="tab"
            type="button">
            {t.name}
          </button>
        ))}
      </div>

      <div className="mt-4 grid gap-3 md:grid-cols-3">
        <div className="rounded-lg border border-line bg-white p-3.5">
          <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-navy">
            1 · Hybrid Data Sources
          </div>
          <ul className="mt-2 space-y-1.5 font-mono text-[11px] text-ink-2">
            <li>
              <span className="text-ink-muted">BigQuery:</span>{' '}
              <span className="font-semibold text-accent">{track.bqTable}</span>
            </li>
            <li>
              <span className="text-ink-muted">Local CSVs (5):</span> Entity ({track.entity}), Item, Customer, Employee,
              Channel
            </li>
            <li>
              <span className="text-ink-muted">Cross-model link:</span> Shared Reference Calendar (Dim_Date)
            </li>
          </ul>
        </div>

        <div className="rounded-lg border border-navy/30 bg-navy-soft p-3.5">
          <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-navy">
            2 · Skinned Columns ({track.name})
          </div>
          <ul className="mt-2 space-y-1 font-mono text-[11px] text-ink">
            <li>Entity grain → {track.entity}</li>
            <li>Person key → {track.customer}</li>
            <li>Staff key → {track.employee}</li>
            <li>Volume metric → {track.volume}</li>
            <li>Financial metric → {track.financial}</li>
          </ul>
        </div>

        <div className="rounded-lg border border-line bg-white p-3.5">
          <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-accent">
            3 · 100-Pt REST Grader (80 to pass)
          </div>
          <ul className="mt-2 space-y-1.5 font-mono text-[11px] text-ink-2">
            <li>
              <span className="font-bold text-ink">58%</span> Model, hierarchies &amp; seed=42 totals
            </li>
            <li>
              <span className="font-bold text-ink">20%</span> Model linking, RLS &amp; OLS ACLs
            </li>
            <li>
              <span className="font-bold text-ink">22%</span> Publishing, refresh &amp; dashboard link
            </li>
          </ul>
        </div>
      </div>

      <p className="mt-3 font-mono text-[11px] text-ink-muted">
        Underlying numeric distributions stay byte-identical across skins, so one REST grader validates all five tracks
        without industry-specific answer keys.
      </p>
    </div>
  );
});

const CaseStudyArchitecture: FC<{projectId: string}> = memo(({projectId}) => {
  switch (projectId) {
    case 'edu-cloud-manager':
      return <PlatformArchitecture />;
    case 'cmc-course':
      return <CloudArchitecture />;
    case 'semantic-layer-cert':
      return <SemanticArchitecture />;
    default:
      return null;
  }
});

export default CaseStudyArchitecture;
