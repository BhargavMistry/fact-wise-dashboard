import { useCallback, useMemo, useRef, useState } from 'react'
import { AgGridReact } from 'ag-grid-react'
import type { ColDef, GridApi, GridReadyEvent, SelectionChangedEvent } from 'ag-grid-community'
import { Loader } from './Loader'

type DataTableProps<T extends { id: string | number }> = {
  rowData: T[]
  columnDefs: ColDef<T>[]
  title?: string
  subtitle?: string
  loading?: boolean
  pagination?: boolean
  paginationPageSize?: number
  fileName?: string
  onSelectionChange?: (rows: T[]) => void
}

export function DataTable<T extends { id: string | number }>({
  rowData,
  columnDefs,
  title = 'Records',
  subtitle,
  loading = false,
  pagination = true,
  paginationPageSize = 10,
  fileName = 'export.csv',
  onSelectionChange,
}: DataTableProps<T>) {
  const gridRef = useRef<AgGridReact<T> | null>(null)
  const [gridApi, setGridApi] = useState<GridApi<T> | null>(null)
  const [query, setQuery] = useState('')
  const [pageSize, setPageSize] = useState(paginationPageSize)

  const defaultColDef = useMemo<ColDef<T>>(
    () => ({
      sortable: true,
      resizable: true,
      enableRowGroup: true,
      suppressMovable: false,
      minWidth: 120,
      enableCellChangeFlash: true,
    }),
    [],
  )

  const localeText = useMemo(
    () => ({
      searchOoo: 'Search…',
      noRowsToShow: 'No records to display',
    }),
    [],
  )

  const onGridReady = useCallback(
    (e: GridReadyEvent<T>) => {
      setGridApi(e.api)
      e.api.setGridOption('quickFilterText', query)
      e.api.setGridOption('paginationPageSize', pageSize)
      e.api.sizeColumnsToFit()
    },
    [query, pageSize],
  )

  const onFirstDataRendered = useCallback(() => {
    gridRef.current?.api?.sizeColumnsToFit()
  }, [])

  const onExportCsv = useCallback(() => {
    gridApi?.exportDataAsCsv({ fileName })
  }, [fileName, gridApi])

  const onSelectionChanged = useCallback(
    (e: SelectionChangedEvent<T>) => {
      if (!onSelectionChange) return
      onSelectionChange(e.api.getSelectedRows())
    },
    [onSelectionChange],
  )

  const onQueryChange = useCallback(
    (next: string) => {
      setQuery(next)
      gridApi?.setGridOption('quickFilterText', next)
    },
    [gridApi],
  )

  const onPageSizeChange = useCallback(
    (next: number) => {
      setPageSize(next)
      gridApi?.setGridOption('paginationPageSize', next)
    },
    [gridApi],
  )

  const overlayNoRowsTemplate = useMemo(
    () => `<div class="ag-overlay-no-rows-center appAgOverlay">No matching records</div>`,
    [],
  )

  return (
    <section className="tableCard">
      <div className="tableCard-header">
        <div>
          <div className="tableCard-title">{title}</div>
          {subtitle ? <div className="mutedText">{subtitle}</div> : null}
        </div>

        <div className="tableCard-actions">
          {loading ? <Loader label="Loading data" /> : null}
          <div className="inputGroup">
            <input
              className="input"
              value={query}
              placeholder="Search across all columns…"
              onChange={(e) => onQueryChange(e.target.value)}
            />
          </div>

          {pagination ? (
            <select
              className="select"
              value={pageSize}
              onChange={(e) => onPageSizeChange(Number(e.target.value))}
              aria-label="Rows per page"
            >
              <option value={10}>10 / page</option>
              <option value={20}>20 / page</option>
              <option value={50}>50 / page</option>
              <option value={100}>100 / page</option>
            </select>
          ) : null}

          <button type="button" className="button button-secondary" onClick={onExportCsv}>
            Export CSV
          </button>
        </div>
      </div>

      <div className="tableCard-grid">
        <div className="ag-theme-quartz appAgGrid">
          <AgGridReact<T>
            ref={(ref) => {
              gridRef.current = ref
            }}
            theme="legacy"
            columnMenu="legacy"
            rowData={rowData}
            columnDefs={columnDefs}
            defaultColDef={defaultColDef}
            getRowId={(p) => String(p.data.id)}
            rowSelection={{
              mode: 'multiRow',
              checkboxes: true,
              headerCheckbox: true,
              enableClickSelection: false,
            }}
            pagination={pagination}
            paginationPageSize={pageSize}
            paginationPageSizeSelector={false}
            domLayout="autoHeight"
            loading={loading}
            suppressMenuHide
            rowGroupPanelShow="always"
            animateRows
            enableCellTextSelection
            overlayNoRowsTemplate={overlayNoRowsTemplate}
            localeText={localeText}
            onGridReady={onGridReady}
            onFirstDataRendered={onFirstDataRendered}
            onSelectionChanged={onSelectionChanged}
          />
        </div>
      </div>
    </section>
  )
}
