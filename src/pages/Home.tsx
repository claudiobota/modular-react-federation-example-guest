import { Link } from 'react-router-dom';
import MetricsCard from '../components/MetricsCard';
import { metrics, prospects, onboardings, cases } from '../data/mockData';

export default function Home() {
  const recentProspects = prospects.slice(0, 5);
  const recentOnboardings = onboardings.filter(
    (o) => o.status === 'pending_documents' || o.status === 'under_review'
  ).slice(0, 5);
  const priorityCases = cases.filter(
    (c) => c.priority === 'critical' || c.priority === 'high'
  ).slice(0, 5);

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-lg font-semibold text-primary">Dashboard</h1>
        <p className="text-sm text-muted">Onboarding pipeline overview</p>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <MetricsCard
          title="Prospects"
          value={metrics.prospects.total}
          subtitle={`${metrics.prospects.new} new`}
        />
        <MetricsCard
          title="Active Onboardings"
          value={metrics.onboardings.pending}
          subtitle={`${metrics.onboardings.approved} approved`}
        />
        <MetricsCard
          title="Open Cases"
          value={metrics.cases.open}
          subtitle={`${metrics.cases.critical} critical`}
        />
        <MetricsCard
          title="Pending Review"
          value={onboardings.filter((o) => o.status === 'under_review').length}
        />
      </div>

      {/* Activity Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Recent Prospects */}
        <div className="bg-white border border-border">
          <div className="px-4 py-3 border-b border-border flex items-center justify-between">
            <h2 className="text-sm font-medium text-primary">Recent Prospects</h2>
            <Link to="/prospects" className="text-xs text-muted hover:text-primary">
              View all
            </Link>
          </div>
          <div className="divide-y divide-border">
            {recentProspects.map((prospect) => (
              <div key={prospect.id} className="px-4 py-2.5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-primary">{prospect.name}</p>
                    <p className="text-xs text-muted">{prospect.company}</p>
                  </div>
                  <span className="text-xs text-muted capitalize">{prospect.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Active Onboardings */}
        <div className="bg-white border border-border">
          <div className="px-4 py-3 border-b border-border flex items-center justify-between">
            <h2 className="text-sm font-medium text-primary">Active Onboardings</h2>
            <Link to="/onboardings" className="text-xs text-muted hover:text-primary">
              View all
            </Link>
          </div>
          <div className="divide-y divide-border">
            {recentOnboardings.map((onboarding) => (
              <div key={onboarding.id} className="px-4 py-2.5">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-sm text-primary">{onboarding.customerName}</p>
                  <span className="text-xs text-muted">{onboarding.progress}%</span>
                </div>
                <div className="h-1 bg-gray-100 overflow-hidden">
                  <div
                    className="h-full bg-primary"
                    style={{ width: `${onboarding.progress}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Priority Cases */}
        <div className="bg-white border border-border">
          <div className="px-4 py-3 border-b border-border flex items-center justify-between">
            <h2 className="text-sm font-medium text-primary">Priority Cases</h2>
            <Link to="/cases" className="text-xs text-muted hover:text-primary">
              View all
            </Link>
          </div>
          <div className="divide-y divide-border">
            {priorityCases.map((caseItem) => (
              <div key={caseItem.id} className="px-4 py-2.5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-mono text-primary">{caseItem.caseNumber}</p>
                    <p className="text-xs text-muted">{caseItem.customerName}</p>
                  </div>
                  <span className="text-xs text-muted capitalize">{caseItem.priority}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
