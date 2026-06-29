import React, { useState } from 'react'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { History, DollarSign } from "lucide-react"
import type { SubAccount } from '@/types/ledger'

interface ModalLogTransactionProps {
  account: SubAccount // 🟢 Expects one targeted sub-account interface instead of an array
  onPost: (id: string, type: 'credit' | 'debit', amount: number, desc: string) => boolean
}

export const ModalLogTransaction: React.FC<ModalLogTransactionProps> = ({ account, onPost }) => {
  const [open, setOpen] = useState(false)
  const [type, setType] = useState<'credit' | 'debit'>('credit')
  const [amount, setAmount] = useState('')
  const [desc, setDesc] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const success = onPost(account.id, type, parseFloat(amount) || 0, desc)
    if (success) {
      setAmount('')
      setDesc('')
      setOpen(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger >
        <Button size="sm" className="gap-1 bg-slate-950 text-white hover:bg-slate-800">
          <History className="h-4 w-4" /> Log Transaction
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>New Transaction Entry</DialogTitle>
            <DialogDescription>
              Posting directly to ledger container: <strong className="text-slate-900">{account.accountName}</strong>
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label>Entry Type</Label>
              <div className="flex gap-4">
                <Button type="button" variant={type === 'credit' ? 'default' : 'outline'} className="flex-1" onClick={() => setType('credit')}>Deposit (Credit)</Button>
                <Button type="button" variant={type === 'debit' ? 'destructive' : 'outline'} className="flex-1" onClick={() => setType('debit')}>Withdrawal (Debit)</Button>
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="amount">Cleared Amount (AUD)</Label>
              <div className="relative">
                <DollarSign className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input id="amount" type="number" step="0.01" className="pl-8" placeholder="0.00" value={amount} onChange={(e) => setAmount(e.target.value)} required />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="desc">Reference / Narrative</Label>
              <Input id="desc" placeholder="e.g. Wire Transfer Reference" value={desc} onChange={(e) => setDesc(e.target.value)} />
            </div>
          </div>
          <DialogFooter><Button type="submit">Execute Posting</Button></DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
