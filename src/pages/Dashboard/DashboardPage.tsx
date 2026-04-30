import { useCallback, useEffect, useMemo, useState } from 'react'
import type { ColDef } from 'ag-grid-community'
import employeesRaw from '../../data/employees.json'
import type { EmployeeRow } from '../../types/employee'
import { Card } from '../../components/common/Card'
import { StatCard } from '../../components/common/StatCard'
import { DataTable } from '../../components/common/DataTable'
import { formatCurrency, formatDate } from '../../utils/format'
import { makeNumberFormatter } from '../../utils/grid'

const employeeRows = employeesRaw as EmployeeRow[]

function ActivePill({ isActive }: { isActive: boolean }) {
  const cls = isActive ? 'pill pill-green' : 'pill pill-red'
  return <span className={cls}>{isActive ? 'Active' : 'Inactive'}</span>
}

export function DashboardPage() {
  const [rows, setRows] = useState<EmployeeRow[]>(employeeRows)
  const [selectedIds, setSelectedIds] = useState<number[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const t = window.setTimeout(() => setLoading(false), 350)
    return () => window.clearTimeout(t)
  }, [])

  const updateActive = useCallback((id: number, next: boolean) => {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, isActive: next } : r)))
  }, [])

  const stats = useMemo(() => {
    const totalEmployees = rows.length
    const activeEmployees = rows.filter((r) => r.isActive).length
    const inactiveEmployees = rows.length - activeEmployees
    const averageRating = rows.reduce((acc, r) => acc + r.performanceRating, 0) / rows.length
    const payroll = rows.reduce((acc, r) => acc + r.salary, 0)

    return {
      totalEmployees,
      activeEmployees,
      inactiveEmployees,
      averageRating,
      payroll,
    }
  }, [rows])

  const selectedRows = useMemo(() => {
    if (!selectedIds.length) return []
    const set = new Set(selectedIds)
    return rows.filter((r) => set.has(r.id))
  }, [rows, selectedIds])

  const onSelectionChange = useCallback((selected: EmployeeRow[]) => {
    setSelectedIds(selected.map((r) => r.id))
  }, [])

  const columnDefs = useMemo<ColDef<EmployeeRow>[]>(
    () => [
      {
        headerName: 'ID',
        field: 'id',
        pinned: 'left',
        width: 90,
        filter: 'agNumberColumnFilter',
        floatingFilter: true,
      },
      {
        headerName: 'First Name',
        field: 'firstName',
        minWidth: 140,
        filter: 'agTextColumnFilter',
        floatingFilter: true,
      },
      {
        headerName: 'Last Name',
        field: 'lastName',
        minWidth: 140,
        filter: 'agTextColumnFilter',
        floatingFilter: true,
      },
      {
        headerName: 'Email',
        field: 'email',
        minWidth: 240,
        filter: 'agTextColumnFilter',
        floatingFilter: true,
      },
      {
        headerName: 'Department',
        field: 'department',
        minWidth: 140,
        filter: 'agTextColumnFilter',
        floatingFilter: true,
      },
      {
        headerName: 'Position',
        field: 'position',
        minWidth: 190,
        filter: 'agTextColumnFilter',
        floatingFilter: true,
      },
      {
        headerName: 'Salary',
        field: 'salary',
        type: 'rightAligned',
        minWidth: 130,
        filter: 'agNumberColumnFilter',
        floatingFilter: true,
        valueFormatter: makeNumberFormatter<EmployeeRow>((n) => formatCurrency(n)),
      },
      {
        headerName: 'Age',
        field: 'age',
        type: 'rightAligned',
        minWidth: 100,
        filter: 'agNumberColumnFilter',
        floatingFilter: true,
      },
      {
        headerName: 'Location',
        field: 'location',
        minWidth: 130,
        filter: 'agTextColumnFilter',
        floatingFilter: true,
      },
      {
        headerName: 'Rating',
        field: 'performanceRating',
        type: 'rightAligned',
        minWidth: 110,
        filter: 'agNumberColumnFilter',
        floatingFilter: true,
        valueFormatter: (p) => (typeof p.value === 'number' ? p.value.toFixed(1) : ''),
      },
      {
        headerName: 'Projects',
        field: 'projectsCompleted',
        type: 'rightAligned',
        minWidth: 120,
        filter: 'agNumberColumnFilter',
        floatingFilter: true,
      },
      {
        headerName: 'Hire Date',
        colId: 'hireDate',
        minWidth: 160,
        valueGetter: (p) => (p.data ? new Date(p.data.hireDate) : null),
        filter: 'agDateColumnFilter',
        floatingFilter: true,
        filterParams: {
          filterOptions: ['inRange'],
          defaultOption: 'inRange',
          browserDatePicker: true,
        },
        valueFormatter: (p) => (p.value instanceof Date ? formatDate(p.value) : ''),
      },
      {
        headerName: 'Skills',
        field: 'skills',
        minWidth: 250,
        filter: 'agTextColumnFilter',
        floatingFilter: true,
        valueFormatter: (p) => (Array.isArray(p.value) ? p.value.join(', ') : ''),
      },
      {
        headerName: 'Manager',
        field: 'manager',
        minWidth: 170,
        filter: 'agTextColumnFilter',
        floatingFilter: true,
        valueFormatter: (p) => p.value ?? '—',
      },
      {
        headerName: 'Status',
        field: 'isActive',
        minWidth: 130,
        filter: 'agTextColumnFilter',
        floatingFilter: true,
        valueGetter: (p) => (p.data?.isActive ? 'Active' : 'Inactive'),
        cellRenderer: (p: { data?: EmployeeRow }) =>
          p.data ? <ActivePill isActive={p.data.isActive} /> : null,
      },
      {
        headerName: 'Actions',
        colId: 'actions',
        width: 170,
        minWidth: 150,
        suppressSizeToFit: true,
        sortable: false,
        filter: false,
        floatingFilter: false,
        cellRenderer: (p: { data?: EmployeeRow }) => {
          const row = p.data
          if (!row) return null
          return (
            <div className="tableActions" onClick={(e) => e.stopPropagation()}>
              <select
                className="select select-compact"
                value={row.isActive ? 'active' : 'inactive'}
                onChange={(e) => updateActive(row.id, e.target.value === 'active')}
                aria-label="Update employee status"
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          )
        },
      },
    ],
    [updateActive],
  )

  const selectionSummary = selectedRows.length
    ? `${selectedRows.length} selected • ${formatCurrency(selectedRows.reduce((acc, r) => acc + r.salary, 0))} salary`
    : 'Select employees to see quick totals'

  return (
    <div className="page">
      <Card
        title="Employee Workforce Overview"
        subtitle="Client-side AG Grid dashboard with rich employee analytics, filters, sorting, pagination, and CSV export."
        actions={<span className="chip">{selectionSummary}</span>}
      >
        <div className="kpiGrid">
          <StatCard
            label="Employees"
            value={stats.totalEmployees.toString()}
            hint="Total records"
          />
          <StatCard
            label="Active"
            value={stats.activeEmployees.toString()}
            hint="Currently active staff"
          />
          <StatCard
            label="Avg Rating"
            value={stats.averageRating.toFixed(2)}
            hint="Performance rating average"
          />
          <StatCard
            label="Payroll / Inactive"
            value={`${formatCurrency(stats.payroll)} / ${stats.inactiveEmployees}`}
            hint="Total salary and inactive count"
          />
        </div>

        <div className="spacer" />

        <DataTable<EmployeeRow>
          rowData={rows}
          columnDefs={columnDefs}
          title="Employees"
          subtitle="Use search, filters, date range, and sorting to explore employee records."
          loading={loading}
          pagination
          paginationPageSize={10}
          fileName="employees.csv"
          onSelectionChange={onSelectionChange}
        />
      </Card>
    </div>
  )
}
