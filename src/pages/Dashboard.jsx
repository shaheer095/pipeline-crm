import { useSelector } from 'react-redux'
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid, BarChart, Bar, Cell } from 'recharts'
import { DollarSign, Users, TrendingUp, Target } from 'lucide-react'
import StatCard from '../components/StatCard'
import { REVENUE_TREND, STAGES, STAGE_COLORS } from '../data/mockData'

export default function Dashboard() {
  const user = useSelector((state) => state.auth.user)
  const customers = useSelector((state) => state.crm.customers)

  const visible = user.role === 'Admin' ? customers : customers.filter((c) => c.owner === user.name)
  const totalValue = visible.reduce((sum, c) => sum + c.value, 0)
  const won = visible.filter((c) => c.stage === 'Won')
  const winRate = visible.length ? Math.round((won.length / visible.length) * 100) : 0

  const byStage = STAGES.map((stage) => ({
    stage,
    count: visible.filter((c) => c.stage === stage).length,
  }))

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm text-ink-500 dark:text-paper-100/45">
          {user.role === 'Admin' ? 'Team-wide pipeline snapshot' : `Your assigned pipeline, ${user.name.split(' ')[0]}`}
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Pipeline value" value={`$${totalValue.toLocaleString()}`} delta="12.4% vs last month" icon={DollarSign} accent="indigo" />
        <StatCard label="Active deals" value={visible.length} delta="4 new this week" icon={Users} accent="amber" />
        <StatCard label="Win rate" value={`${winRate}%`} delta="3.1% vs last month" icon={TrendingUp} accent="green" />
        <StatCard label="Deals won" value={won.length} delta={won.length ? undefined : 'No closes yet'} deltaPositive icon={Target} accent="green" />
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 rounded-xl border border-ink-200 dark:border-ink-700/60 bg-white dark:bg-ink-900 p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="font-display font-semibold text-ink-950 dark:text-paper-100">Revenue trend</p>
              <p className="text-xs text-ink-500 dark:text-paper-100/40">Closed revenue vs. monthly target</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={REVENUE_TREND} margin={{ left: -12, right: 8 }}>
              <defs>
                <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#5B5FEF" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="#5B5FEF" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="text-ink-200 dark:text-ink-700" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#8891A5' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#8891A5' }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v / 1000}k`} />
              <Tooltip
                contentStyle={{ borderRadius: 10, border: '1px solid #E2E5EC', fontSize: 12 }}
                formatter={(v) => [`$${v.toLocaleString()}`, '']}
              />
              <Area type="monotone" dataKey="target" stroke="#3E4863" fill="transparent" strokeDasharray="4 3" strokeWidth={1.5} />
              <Area type="monotone" dataKey="revenue" stroke="#5B5FEF" fill="url(#rev)" strokeWidth={2.5} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-xl border border-ink-200 dark:border-ink-700/60 bg-white dark:bg-ink-900 p-5">
          <p className="font-display font-semibold text-ink-950 dark:text-paper-100">Deals by stage</p>
          <p className="text-xs text-ink-500 dark:text-paper-100/40 mb-4">Current pipeline distribution</p>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={byStage} layout="vertical" margin={{ left: 8, right: 16 }}>
              <XAxis type="number" hide />
              <YAxis
                type="category"
                dataKey="stage"
                tick={{ fontSize: 11, fill: '#8891A5' }}
                axisLine={false}
                tickLine={false}
                width={80}
              />
              <Tooltip contentStyle={{ borderRadius: 10, border: '1px solid #E2E5EC', fontSize: 12 }} />
              <Bar dataKey="count" radius={[0, 6, 6, 0]}>
                {byStage.map((entry) => (
                  <Cell key={entry.stage} fill={STAGE_COLORS[entry.stage]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
