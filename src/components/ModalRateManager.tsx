import React, { useState } from 'react'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Percent, TrendingUp } from "lucide-react"
import type { RateChangeLog } from '@/types/ledger'

interface ModalRateManagerProps {
  currentRate: number
  logs: RateChangeLog[]
  onUpdateRate: (rate: number) => void
}

export const ModalRateManager: React.FC<ModalRateManagerProps> = ({ currentRate, logs, onUpdateRate }) => {
  const [open, setOpen] = useState(false)
  const [newRate, setNewRate] = useState(currentRate.toFixed(2))

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onUpdateRate(parseFloat(newRate) || 0)
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger >
        <Button variant="outline" size="sm" className="gap-1 border-slate-200 bg-white">
          <TrendingUp className="h-4 w-4" /> Global Interest Rate
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px] max-h-[85vh] flex flex-col">
        <DialogHeader>
          <DialogTitle>Global Yield Configuration</DialogTitle>
          <DialogDescription>Modify active yield tiers across all child portfolios and review system logs.</DialogDescription>
        </DialogHeader>
        
        {/* Adjustment Form Block */}
        <form onSubmit={handleSubmit} className="flex items-end gap-3 py-4 border-b border-slate-100">
          <div className="grid gap-2 flex-1">
            <Label htmlFor="globalRate">Target Annual Yield Ratio (% p.a.)</Label>
            <div className="relative">
              <Percent className="absolute right-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input id="globalRate" type="number" step="0.01" value={newRate} onChange={(e) => setNewRate(e.target.value)} required />
            </div>
          </div>
          <Button type="submit">Update Core Yield</Button>
        </form>

        {/* History Audit Sheet Wrapper */}
        <div className="flex-1 overflow-y-auto mt-4">
          <h4 className="text-sm font-semibold text-slate-700 mb-2">Historical Adjustment Stream</h4>
          <Table>
            <TableHeader className="bg-slate-50">
              <TableRow>
                <TableHead>Timestamp</TableHead>
                <TableHead>Previous</TableHead>
                <TableHead>Assigned</TableHead>
                <TableHead className="text-right">Operator</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {logs.map((log) => (
                <TableRow key={log.id} className="text-xs">
                  <TableCell className="text-slate-400 font-medium">{log.updatedAt}</TableCell>
                  <TableCell className="text-slate-500">{log.previousRate.toFixed(2)}%</TableCell>
                  <TableCell className="font-bold text-slate-900">{log.newRate.toFixed(2)}%</TableCell>
                  <TableCell className="text-right text-slate-600">{log.operator}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </DialogContent>
    </Dialog>
  )
}
