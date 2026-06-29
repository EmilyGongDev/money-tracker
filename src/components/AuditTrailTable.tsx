import React from 'react'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { ArrowUpRight, ArrowDownLeft } from "lucide-react"
import type { LedgerEntry } from '@/types/ledger'

interface AuditTrailTableProps {
  entries: LedgerEntry[]
}

export const AuditTrailTable: React.FC<AuditTrailTableProps> = ({ entries }) => {
  const formatCurrency = (amount: number) => 
    new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD' }).format(amount)

  return (
    <Table>
      <TableHeader className="bg-slate-50/70">
        <TableRow>
          <TableHead className="w-[150px]">Value Date</TableHead>
          <TableHead>Sub-account</TableHead>
          <TableHead>Narrative</TableHead>
          <TableHead className="w-[150px]">Classification</TableHead>
          <TableHead className="text-right w-[150px]">Balance Change</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {entries.map((tx) => (
          <TableRow key={tx.id}>
            <TableCell className="font-medium text-slate-400 text-sm">{tx.postedAt}</TableCell>
            <TableCell className="font-semibold text-slate-700">{tx.accountName}</TableCell>
            <TableCell className="text-slate-600">{tx.description}</TableCell>
            <TableCell>
              {tx.type === 'credit' ? (
                <Badge className="bg-emerald-50 text-emerald-700 hover:bg-emerald-50 border-0 flex items-center gap-1 w-fit shadow-none font-semibold">
                  <ArrowDownLeft className="h-3 w-3" /> Credit
                </Badge>
              ) : (
                <Badge className="bg-rose-50 text-rose-700 hover:bg-rose-50 border-0 flex items-center gap-1 w-fit shadow-none font-semibold">
                  <ArrowUpRight className="h-3 w-3" /> Debit
                </Badge>
              )}
            </TableCell>
            <TableCell className={`text-right font-bold tracking-tight ${tx.type === 'credit' ? 'text-emerald-600' : 'text-slate-900'}`}>
              {tx.type === 'credit' ? '+' : '-'}{formatCurrency(tx.amount)}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
