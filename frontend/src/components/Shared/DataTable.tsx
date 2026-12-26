import React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { LoadingSkeleton } from './LoadingSkeleton';
import { EmptyState } from './EmptyState';

export interface ColumnDef<T> {
  header: string;
  accessorKey: keyof T | string;
  cell?: (row: T) => React.ReactNode;
}

interface DataTableProps<T> {
  data: T[];
  columns: ColumnDef<T>[];
  isLoading?: boolean;
  emptyMessage?: string;
}

function getCellValue<T>(row: T, key: string): unknown {
  const parts = key.split('.');
  let value: unknown = row;
  for (const part of parts) {
    if (value !== null && value !== undefined && typeof value === 'object') {
      value = (value as Record<string, unknown>)[part];
    } else {
      value = undefined;
      break;
    }
  }
  return value;
}

export function DataTable<T>({ data, columns, isLoading = false, emptyMessage }: DataTableProps<T>) {
  if (isLoading) {
    return <LoadingSkeleton rows={5} cols={columns.length} />;
  }

  if (data.length === 0) {
    return <EmptyState message={emptyMessage ?? 'No data found'} />;
  }

  return (
    <div className="rounded-xl border border-border bg-card shadow-sm overflow-hidden">
      <Table>
        <TableHeader className="bg-surface-low/90">
          <TableRow className="hover:bg-transparent border-border">
            {columns.map((col) => (
              <TableHead
                key={String(col.accessorKey)}
                className="text-xs font-bold uppercase tracking-wider text-muted-foreground"
              >
                {col.header}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((row, rowIdx) => (
            <TableRow
              key={rowIdx}
              className="border-border/60 transition-colors hover:bg-surface-container/45"
            >
              {columns.map((col) => (
                <TableCell key={String(col.accessorKey)} className="tabular-nums text-sm text-foreground">
                  {col.cell ? col.cell(row) : String(getCellValue(row, String(col.accessorKey)) ?? '')}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
