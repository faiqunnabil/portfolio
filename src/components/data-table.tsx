import { Table, TableCell, TableHead, TableHeader, TableRow } from './ui/table'

const SHORT_VALUE = 14

interface DataTableProps {
  label: string
  columns: string[]
  rows: string[][]
}

/** First column is the row header. Every other cell is data. */
export function DataTable({ label, columns, rows }: DataTableProps) {
  return (
    <Table aria-label={label}>
      <TableHeader>
        <TableRow>
          {columns.map((column) => (
            <TableHead key={column} scope="col">
              {column}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <tbody>
        {rows.map(([heading, ...cells]) => (
          <TableRow key={heading}>
            <TableHead scope="row" className="min-w-28 font-normal sm:min-w-36">
              {heading}
            </TableHead>
            {cells.map((cell, index) => (
              <TableCell
                key={columns[index + 1]}
                className={cell.length < SHORT_VALUE ? 'whitespace-nowrap' : 'min-w-36'}
              >
                {cell}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </tbody>
    </Table>
  )
}
