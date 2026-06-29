import React from 'react'
import type { SubAccount, LedgerEntry } from '@/types/ledger'
import { AuditTrailTable } from '@/components/AuditTrailTable'
import { ModalLogTransaction } from '@/components/ModalLogTransaction'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Landmark, Calendar } from "lucide-react"

interface SubAccountDetailPageProps {
  account: SubAccount
  entries: LedgerEntry[]
  onBack: () => void
  onPostEntry: (id: string, type: 'credit' | 'debit', amount: number, desc: string) => boolean
}

export const SubAccountDetailPage: React.FC<SubAccountDetailPageProps> = ({
  account,
  entries,
  onBack,
  onPostEntry
}) => {
  const formatCurrency = (amount: number) => 
    new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD' }).format(amount)

  const filteredEntries = entries.filter(e => e.subAccountId === account.id)

  return (
    <div className="min-h-screen bg-slate-50/50 p-8 font-sans antialiased text-slate-900">
      
      <div className="mb-6">
        <Button variant="ghost" size="sm" onClick={onBack} className="gap-1 text-slate-500 hover:text-slate-900">
          <ArrowLeft className="h-4 w-4" /> Back to Dashboard
        </Button>
      </div>

      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-8 pb-6 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">{account.accountName}</h1>
            <Badge className="bg-emerald-50 text-emerald-700 border-0 font-bold text-sm">
              {account.rate.toFixed(2)}% p.a.
            </Badge>
          </div>
          <div className="flex items-center gap-4 text-sm text-slate-400 mt-2">
            <span className="flex items-center gap-1"><Landmark className="h-4 w-4" /> ID: {account.id}</span>
            <span className="flex items-center gap-1"><Calendar className="h-4 w-4" /> Opened: {account.createdAt}</span>
          </div>
        </div>
        
        <div>
          {/* 🟢 Passing the singular explicit account interface container dependency down directly */}
          <ModalLogTransaction account={account} onPost={onPostEntry} />
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3 mb-8">
        <Card className="shadow-sm border-slate-200 bg-white md:col-span-1">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-400 uppercase tracking-wider">Statement Balance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-extrabold tracking-tight text-slate-900">{formatCurrency(account.balance)}</div>
            <p className="text-xs text-emerald-600 font-medium mt-2">Fully cleared liquid funds</p>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-sm border-slate-200 bg-white">
        <CardHeader>
          <CardTitle className="text-lg">Account Ledger Activity</CardTitle>
          <CardDescription>Comprehensive ledger statement mapping accounting transaction logs for this sub-account identity.</CardDescription>
        </CardHeader>
        <CardContent>
          <AuditTrailTable entries={filteredEntries} />
          {filteredEntries.length === 0 && (
            <div className="text-center text-slate-400 py-12">No account transactional statements logged.</div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
