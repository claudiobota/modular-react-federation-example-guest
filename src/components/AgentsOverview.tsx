import { useState } from 'react';

// Agent data - completely different from the screenshot
interface Agent {
  id: string;
  name: string;
  role: string;
  status: 'online' | 'away' | 'dnd';
  avatar: string;
  activeTasks: number;
  resolvedTasks: number;
  avgResponseTime: string;
  satisfaction: number;
  trend: 'up' | 'down' | 'stable';
}

const agents: Agent[] = [
  { id: '1', name: 'Alex Rivera', role: 'Lead Support Engineer', status: 'online', avatar: 'AR', activeTasks: 12, resolvedTasks: 156, avgResponseTime: '4.2 min', satisfaction: 98, trend: 'up' },
  { id: '2', name: 'Maya Patel', role: 'Technical Specialist', status: 'online', avatar: 'MP', activeTasks: 8, resolvedTasks: 142, avgResponseTime: '3.8 min', satisfaction: 96, trend: 'up' },
  { id: '3', name: 'Carlos Mendez', role: 'Customer Success Rep', status: 'away', avatar: 'CM', activeTasks: 5, resolvedTasks: 98, avgResponseTime: '5.1 min', satisfaction: 94, trend: 'stable' },
  { id: '4', name: 'Nina Kowalski', role: 'Senior Analyst', status: 'online', avatar: 'NK', activeTasks: 15, resolvedTasks: 187, avgResponseTime: '2.9 min', satisfaction: 99, trend: 'up' },
  { id: '5', name: 'Jordan Blake', role: 'Support Specialist', status: 'dnd', avatar: 'JB', activeTasks: 3, resolvedTasks: 67, avgResponseTime: '6.5 min', satisfaction: 91, trend: 'down' },
  { id: '6', name: 'Priya Sharma', role: 'QA Engineer', status: 'online', avatar: 'PS', activeTasks: 9, resolvedTasks: 124, avgResponseTime: '4.0 min', satisfaction: 95, trend: 'stable' },
  { id: '7', name: 'Liam O\'Connor', role: 'Integration Expert', status: 'away', avatar: 'LO', activeTasks: 7, resolvedTasks: 89, avgResponseTime: '5.8 min', satisfaction: 92, trend: 'up' },
  { id: '8', name: 'Zoe Chen', role: 'DevOps Specialist', status: 'online', avatar: 'ZC', activeTasks: 11, resolvedTasks: 134, avgResponseTime: '3.5 min', satisfaction: 97, trend: 'up' },
];

const weeklyPerformance = [
  { day: 'Mon', tasks: 45 },
  { day: 'Tue', tasks: 62 },
  { day: 'Wed', tasks: 58 },
  { day: 'Thu', tasks: 71 },
  { day: 'Fri', tasks: 49 },
  { day: 'Sat', tasks: 23 },
  { day: 'Sun', tasks: 18 },
];

const statusColors = {
  online: 'bg-emerald-500',
  away: 'bg-amber-500',
  dnd: 'bg-rose-500',
};

const statusLabels = {
  online: 'Online',
  away: 'Away',
  dnd: 'Do Not Disturb',
};

// Simple bar chart component
function MiniBarChart({ data, maxValue }: { data: typeof weeklyPerformance; maxValue: number }) {
  return (
    <div className="flex items-end justify-between h-24 gap-1">
      {data.map((item) => (
        <div key={item.day} className="flex flex-col items-center flex-1">
          <div
            className="w-full bg-indigo-500 rounded-t transition-all hover:bg-indigo-600"
            style={{ height: `${(item.tasks / maxValue) * 100}%` }}
          />
          <span className="text-[10px] text-muted mt-1">{item.day}</span>
        </div>
      ))}
    </div>
  );
}

// Circular progress component
function CircularProgress({ value, size = 48, strokeWidth = 4 }: { value: number; size?: number; strokeWidth?: number }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#e5e7eb"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={value >= 95 ? '#10b981' : value >= 90 ? '#f59e0b' : '#ef4444'}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
      </svg>
      <span className="absolute text-xs font-semibold">{value}%</span>
    </div>
  );
}

// Trend indicator
function TrendIndicator({ trend }: { trend: 'up' | 'down' | 'stable' }) {
  if (trend === 'up') {
    return (
      <svg className="w-4 h-4 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
      </svg>
    );
  }
  if (trend === 'down') {
    return (
      <svg className="w-4 h-4 text-rose-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
      </svg>
    );
  }
  return (
    <svg className="w-4 h-4 text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14" />
    </svg>
  );
}

export default function AgentsOverview() {
  const [filter, setFilter] = useState<'all' | 'online' | 'away' | 'dnd'>('all');

  const totalAgents = agents.length;
  const onlineAgents = agents.filter(a => a.status === 'online').length;
  const totalActiveTasks = agents.reduce((sum, a) => sum + a.activeTasks, 0);
  const totalResolved = agents.reduce((sum, a) => sum + a.resolvedTasks, 0);
  const avgSatisfaction = Math.round(agents.reduce((sum, a) => sum + a.satisfaction, 0) / agents.length);
  const maxWeeklyTasks = Math.max(...weeklyPerformance.map(d => d.tasks));

  const filteredAgents = filter === 'all' ? agents : agents.filter(a => a.status === filter);

  // Top performers by resolved tasks
  const topPerformers = [...agents].sort((a, b) => b.resolvedTasks - a.resolvedTasks).slice(0, 5);

  // Task distribution by role
  const roleDistribution = agents.reduce((acc, agent) => {
    const roleShort = agent.role.split(' ')[0];
    acc[roleShort] = (acc[roleShort] || 0) + agent.activeTasks;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-primary">Support Team Dashboard</h1>
          <p className="text-sm text-muted">Real-time agent performance and workload monitoring</p>
        </div>
        <button className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 transition-colors flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Invite Agent
        </button>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-5 gap-4 mb-6">
        <div className="bg-white border border-border p-4">
          <p className="text-xs font-medium text-muted uppercase tracking-wide">Team Size</p>
          <p className="mt-1 text-3xl font-bold text-primary">{totalAgents}</p>
          <p className="mt-1 text-xs text-emerald-600">+2 this month</p>
        </div>
        <div className="bg-white border border-border p-4">
          <p className="text-xs font-medium text-muted uppercase tracking-wide">Currently Online</p>
          <p className="mt-1 text-3xl font-bold text-emerald-600">{onlineAgents}</p>
          <div className="mt-1 flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs text-muted">Active now</span>
          </div>
        </div>
        <div className="bg-white border border-border p-4">
          <p className="text-xs font-medium text-muted uppercase tracking-wide">Active Tasks</p>
          <p className="mt-1 text-3xl font-bold text-amber-600">{totalActiveTasks}</p>
          <p className="mt-1 text-xs text-muted">Across all agents</p>
        </div>
        <div className="bg-white border border-border p-4">
          <p className="text-xs font-medium text-muted uppercase tracking-wide">Resolved This Month</p>
          <p className="mt-1 text-3xl font-bold text-indigo-600">{totalResolved}</p>
          <p className="mt-1 text-xs text-emerald-600">↑ 12% vs last month</p>
        </div>
        <div className="bg-white border border-border p-4">
          <p className="text-xs font-medium text-muted uppercase tracking-wide">Team Satisfaction</p>
          <div className="mt-1 flex items-center gap-2">
            <p className="text-3xl font-bold text-primary">{avgSatisfaction}%</p>
            <CircularProgress value={avgSatisfaction} size={40} strokeWidth={3} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Main Content - Agents Grid */}
        <div className="col-span-8">
          {/* Filter Tabs */}
          <div className="flex items-center gap-2 mb-4">
            <span className="text-sm font-medium text-primary">Filter:</span>
            {(['all', 'online', 'away', 'dnd'] as const).map((status) => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`px-3 py-1.5 text-xs font-medium transition-colors ${
                  filter === status
                    ? 'bg-indigo-600 text-white'
                    : 'bg-white border border-border text-muted hover:bg-gray-50'
                }`}
              >
                {status === 'all' ? 'All Agents' : statusLabels[status]}
              </button>
            ))}
          </div>

          {/* Agents Grid */}
          <div className="grid grid-cols-2 gap-4">
            {filteredAgents.map((agent) => (
              <div key={agent.id} className="bg-white border border-border p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <div className="w-12 h-12 bg-linear-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
                        {agent.avatar}
                      </div>
                      <span className={`absolute -bottom-0.5 -right-0.5 w-4 h-4 ${statusColors[agent.status]} rounded-full border-2 border-white`} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-primary">{agent.name}</h3>
                      <p className="text-xs text-muted">{agent.role}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <TrendIndicator trend={agent.trend} />
                    <CircularProgress value={agent.satisfaction} size={36} strokeWidth={3} />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 pt-3 border-t border-border">
                  <div>
                    <p className="text-xs text-muted">Active</p>
                    <p className="text-lg font-semibold text-primary">{agent.activeTasks}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted">Resolved</p>
                    <p className="text-lg font-semibold text-emerald-600">{agent.resolvedTasks}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted">Avg Time</p>
                    <p className="text-lg font-semibold text-primary">{agent.avgResponseTime}</p>
                  </div>
                </div>

                {/* Mini progress bar for workload */}
                <div className="mt-3 pt-3 border-t border-border">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-muted">Workload</span>
                    <span className="text-primary font-medium">{Math.round((agent.activeTasks / 20) * 100)}%</span>
                  </div>
                  <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${
                        agent.activeTasks > 12 ? 'bg-rose-500' : agent.activeTasks > 8 ? 'bg-amber-500' : 'bg-emerald-500'
                      }`}
                      style={{ width: `${Math.min((agent.activeTasks / 20) * 100, 100)}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div className="col-span-4 space-y-4">
          {/* Weekly Performance Chart */}
          <div className="bg-white border border-border p-4">
            <h3 className="font-semibold text-primary mb-1">Weekly Task Completion</h3>
            <p className="text-xs text-muted mb-4">Tasks resolved per day this week</p>
            <MiniBarChart data={weeklyPerformance} maxValue={maxWeeklyTasks} />
            <div className="mt-3 pt-3 border-t border-border flex justify-between text-xs">
              <span className="text-muted">Total this week</span>
              <span className="font-semibold text-primary">{weeklyPerformance.reduce((s, d) => s + d.tasks, 0)} tasks</span>
            </div>
          </div>

          {/* Task Distribution */}
          <div className="bg-white border border-border p-4">
            <h3 className="font-semibold text-primary mb-1">Task Distribution by Role</h3>
            <p className="text-xs text-muted mb-4">Active tasks breakdown</p>
            <div className="space-y-3">
              {Object.entries(roleDistribution).map(([role, count]) => (
                <div key={role}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-secondary">{role}</span>
                    <span className="font-medium text-primary">{count}</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-linear-to-r from-indigo-500 to-purple-500 rounded-full"
                      style={{ width: `${(count / totalActiveTasks) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Status Summary */}
          <div className="bg-white border border-border p-4">
            <h3 className="font-semibold text-primary mb-3">Status Summary</h3>
            <div className="space-y-2">
              {(['online', 'away', 'dnd'] as const).map((status) => {
                const count = agents.filter(a => a.status === status).length;
                return (
                  <div key={status} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className={`w-2.5 h-2.5 rounded-full ${statusColors[status]}`} />
                      <span className="text-sm text-secondary">{statusLabels[status]}</span>
                    </div>
                    <span className="font-semibold text-primary">{count}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Top Performers */}
          <div className="bg-white border border-border p-4">
            <h3 className="font-semibold text-primary mb-1">Top Performers</h3>
            <p className="text-xs text-muted mb-3">By resolved tasks this month</p>
            <div className="space-y-2">
              {topPerformers.map((agent, index) => (
                <div key={agent.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-medium ${
                      index === 0 ? 'bg-amber-100 text-amber-700' :
                      index === 1 ? 'bg-gray-200 text-gray-700' :
                      index === 2 ? 'bg-orange-100 text-orange-700' :
                      'bg-gray-100 text-gray-500'
                    }`}>
                      {index + 1}
                    </span>
                    <span className="text-sm text-secondary">{agent.name}</span>
                  </div>
                  <span className="text-sm font-medium text-emerald-600">{agent.resolvedTasks} resolved</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-linear-to-br from-indigo-600 to-purple-600 p-4 text-white">
            <h3 className="font-semibold mb-2">Quick Actions</h3>
            <div className="space-y-2">
              <button className="w-full py-2 px-3 bg-white/10 hover:bg-white/20 transition-colors text-sm text-left flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Generate Report
              </button>
              <button className="w-full py-2 px-3 bg-white/10 hover:bg-white/20 transition-colors text-sm text-left flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Schedule Review
              </button>
              <button className="w-full py-2 px-3 bg-white/10 hover:bg-white/20 transition-colors text-sm text-left flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                Team Broadcast
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
