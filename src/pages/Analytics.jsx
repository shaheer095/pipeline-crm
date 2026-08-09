import { useSelector } from 'react-redux'
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from 'recharts'
import { REVENUE_TREND, SOURCE_BREAKDOWN, STAGES, STAGE_COLORS } from '../data/mockData'

const SOURCE_COLORS = ['#5B5FEF', '#F2A93B', '#34D399', '#F16565', '#3E4863']

export default function Analytics() {
  const customers = useSelector((state) => state.crm.customers)

  const avgDealSize = Math.round(customers.reduce((s, c) => s + c.value, 0) / customers.length)
  const conversion = Math.round(
    (customers.filter((c) => c.stage === 'Won').length / customers.length) * 100
  )
  const totalTarget = REVENUE_TREND.reduce((s, m) => s + m.target, 0)
  const totalRevenue = REVENUE_TREND.reduce((s, m) => s + m.revenue, 0)
  const attainment = Math.round((totalRevenue / totalTarget) * 100)

  const stageValue = STAGES.map((stage) => ({
    stage,
    value: customers.filter((c) => c.stage === stage).reduce((s, c) => s + c.value, 0),
  }))

  return (
    <div className="space-y-6">
      <p className="text-sm text-ink-500 dark:text-paper-100/45">
        Team performance across the current quarter — visible to Admin roles only.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: 'Average deal size', value: `$${avgDealSize.toLocaleString()}` },
          { label: 'Win conversion', value: `${conversion}%` },
          { label: 'Target attainment', value: `${attainment}%` },
        ].map((s) => (
          <div key={s.label} className="rounded-xl border border-ink-200 dark:border-ink-700/60 bg-white dark:bg-ink-900 p-5">
            <p className="text-xs font-mono uppercase tracking-wide text-ink-500 dark:text-paper-100/45">{s.label}</p>
            <p className="mt-2 font-display text-2xl font-semibold text-ink-950 dark:text-paper-100">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        <div className="rounded-xl border border-ink-200 dark:border-ink-700/60 bg-white dark:bg-ink-900 p-5">
          <p className="font-display font-semibold text-ink-950 dark:text-paper-100">Lead source mix</p>
          <p className="text-xs text-ink-500 dark:text-paper-100/40 mb-4">Share of leads by acquisition channel</p>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={SOURCE_BREAKDOWN} dataKey="value" nameKey="name" innerRadius={60} outerRadius={95} paddingAngle={3}>
                {SOURCE_BREAKDOWN.map((entry, i) => (
                  <Cell key={entry.name} fill={SOURCE_COLORS[i % SOURCE_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 10, border: '1px solid #E2E5EC', fontSize: 12 }} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-xl border border-ink-200 dark:border-ink-700/60 bg-white dark:bg-ink-900 p-5">
          <p className="font-display font-semibold text-ink-950 dark:text-paper-100">Pipeline value by stage</p>
          <p className="text-xs text-ink-500 dark:text-paper-100/40 mb-4">Dollar value currently sitting in each stage</p>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={stageValue} margin={{ left: -12 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="currentColor" className="text-ink-200 dark:text-ink-700" />
              <XAxis dataKey="stage" tick={{ fontSize: 10, fill: '#8891A5' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#8891A5' }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v / 1000}k`} />
              <Tooltip contentStyle={{ borderRadius: 10, border: '1px solid #E2E5EC', fontSize: 12 }} formatter={(v) => [`$${v.toLocaleString()}`, 'Value']} />
              <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                {stageValue.map((entry) => (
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
