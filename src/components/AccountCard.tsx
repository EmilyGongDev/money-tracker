import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { SubAccount } from '@/types/ledger'

interface AccountCardProps {
  account: SubAccount
  onClick: () => void // 🟢 New interactive property click callback
}

export const AccountCard: React.FC<AccountCardProps> = ({ account, onClick }) => {
  const formatCurrency = (amount: number) => 
    new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD' }).format(amount)

  return (
    <Card 
      onClick={onClick} 
      className="shadow-sm border-slate-200 bg-white cursor-pointer transition-all duration-200 hover:shadow-md hover:scale-[1.01] active:scale-[0.99]"
    >
      <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
        <CardTitle className="text-sm font-semibold text-slate-700 truncate pr-2">{account.accountName}</CardTitle>
        <Badge variant="secondary" className="bg-emerald-50 text-emerald-700 font-bold shrink-0">
          {account.rate.toFixed(2)}% p.a.
        </Badge>
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold tracking-tight text-slate-900">{formatCurrency(account.balance)}</div>
        <div className="flex items-center justify-between mt-2">
          <p className="text-xs text-slate-400">Interest calculated daily at midnight</p>
          <span className="text-xs font-semibold text-blue-600 hover:underline">View Ledger &rarr;</span>
        </div>
      </CardContent>
    </Card>
  )
}
