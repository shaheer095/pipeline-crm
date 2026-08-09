import { useState, useMemo } from 'react'
import { useSelector } from 'react-redux'
import SearchFilterBar from '../components/SearchFilterBar'
import DataTable from '../components/DataTable'

export default function Customers() {
  const user = useSelector((state) => state.auth.user)
  const customers = useSelector((state) => state.crm.customers)

  const [query, setQuery] = useState('')
  const [stage, setStage] = useState('all')
  const [sort, setSort] = useState('recent')

  const scoped = user.role === 'Admin' ? customers : customers.filter((c) => c.owner === user.name)

  const rows = useMemo(() => {
    let list = scoped.filter((c) => {
      const matchesQuery =
        c.name.toLowerCase().includes(query.toLowerCase()) ||
        c.company.toLowerCase().includes(query.toLowerCase())
      const matchesStage = stage === 'all' || c.stage === stage
      return matchesQuery && matchesStage
    })

    switch (sort) {
      case 'value-desc':
        list = [...list].sort((a, b) => b.value - a.value)
        break
      case 'value-asc':
        list = [...list].sort((a, b) => a.value - b.value)
        break
      case 'name':
        list = [...list].sort((a, b) => a.name.localeCompare(b.name))
        break
      default:
        list = [...list].sort((a, b) => new Date(b.lastActivity) - new Date(a.lastActivity))
    }
    return list
  }, [scoped, query, stage, sort])

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-ink-500 dark:text-paper-100/45">
          {user.role === 'Admin'
            ? `${scoped.length} customer records across the team`
            : `${scoped.length} customer records assigned to you`}
        </p>
      </div>

      <SearchFilterBar query={query} onQuery={setQuery} stage={stage} onStage={setStage} sort={sort} onSort={setSort} />

      <DataTable rows={rows} />
    </div>
  )
}
