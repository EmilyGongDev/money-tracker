import { useSubledger } from "@/hooks/use-subledger"
import { AccountCard } from "@/components/AccountCard"
import { ModalCreateAccount } from "@/components/ModalCreateAccount"
import { ModalRateManager } from "@/components/ModalRateManager" // 🟢 New import
import { AuditTrailTable } from "@/components/AuditTrailTable"
import { SubAccountDetailPage } from "@/pages/SubAccountDetail"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Landmark } from "lucide-react"

export default function SubledgerDashboardPage() {
  const { 
    subAccounts, 
    entries, 
    globalRate,
    rateLogs,
    selectedSubAccountId, 
    createSubAccount, 
    updateGlobalInterestRate,
    postEntry, 
    setSelectedSubAccountId 
  } = useSubledger()

  if (selectedSubAccountId) {
    const activeAccount = subAccounts.find(acc => acc.id === selectedSubAccountId)
    if (activeAccount) {
      return (
        <SubAccountDetailPage 
          account={activeAccount}
          entries={entries}
          onBack={() => setSelectedSubAccountId(null)}
          onPostEntry={postEntry}
        />
      )
    }
  }

  return (
    <div className="min-h-screen bg-slate-50/50 p-8 font-sans antialiased text-slate-900">
      
      {/* HEADER COMMAND STRUCTURE */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
            <Landmark className="h-8 w-8 text-slate-800" /> OmniLedger Core
          </h1>
          <p className="text-muted-foreground mt-1">Central subledger workspace. Current base parameter yield: <strong>{globalRate.toFixed(2)}% p.a.</strong></p>
        </div>
        <div className="flex gap-3">
          {/* 🟢 Main Global Actions map here */}
          <ModalRateManager currentRate={globalRate} logs={rateLogs} onUpdateRate={updateGlobalInterestRate} />
          <ModalCreateAccount onCreate={createSubAccount} />
        </div>
      </div>

      {/* BALANCE CONTAINER CARDS GRID */}
      <h2 className="text-xl font-bold tracking-tight mb-4 text-slate-800">Sub-accounts Overview</h2>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mb-8">
        {subAccounts.map((acc) => (
          <AccountCard key={acc.id} account={acc} onClick={() => setSelectedSubAccountId(acc.id)} />
        ))}
        {subAccounts.length === 0 && (
          <div className="col-span-full border-2 border-dashed rounded-xl p-8 text-center text-slate-400 bg-white/50">
            No active sub-accounts. Provision an asset container above.
          </div>
        )}
      </div>

      {/* MASTER SYSTEM AUDIT JOURNAL LOG SHEET */}
      <Card className="shadow-sm border-slate-200 bg-white">
        <CardHeader>
          <CardTitle className="text-lg">Master Audit Journal</CardTitle>
          <CardDescription>Immutable transaction stream logging real-time client ledger variations.</CardDescription>
        </CardHeader>
        <CardContent>
          <AuditTrailTable entries={entries} />
          {entries.length === 0 && (
            <div className="text-center text-slate-400 py-8">No historical posts processed.</div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
