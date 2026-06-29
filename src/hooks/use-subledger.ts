import { useState } from 'react'
import type{ SubAccount, LedgerEntry, RateChangeLog } from '@/types/ledger'

export function useSubledger() {
  const [subAccounts, setSubAccounts] = useState<SubAccount[]>([
    { id: '1', accountName: 'John Doe (Savings)', balance: 10045.20, rate: 5.00, createdAt: '01 Jan 2026' },
    { id: '2', accountName: 'Alice Smith (Trust)', balance: 2500.00, rate: 5.00, createdAt: '15 Feb 2026' },
  ])

  const [entries, setEntries] = useState<LedgerEntry[]>([
    { id: 'e1', subAccountId: '1', accountName: 'John Doe (Savings)', type: 'credit', amount: 1.37, description: 'Daily Interest Accrual', postedAt: '29 Jun 2026' },
  ])

  // 🟢 NEW STATE: Global Interest logs tracking storage
  const [globalRate, setGlobalRate] = useState<number>(5.00)
  const [rateLogs, setRateLogs] = useState<RateChangeLog[]>([
    { id: 'r1', previousRate: 0.00, newRate: 5.00, updatedAt: '01 Jan 2026, 00:00', operator: 'System Initialize' }
  ])

  const [selectedSubAccountId, setSelectedSubAccountId] = useState<string | null>(null)

  const createSubAccount = (accountName: string) => {
    const newAcc: SubAccount = {
      id: Date.now().toString(),
      accountName,
      balance: 0.00,
      rate: globalRate, // Automatically inherits the system active target percentage
      createdAt: new Date().toLocaleDateString('en-AU', { day: 'numeric', month: 'short', year: 'numeric' })
    }
    setSubAccounts((prev) => [...prev, newAcc])
  }

  // 🟢 NEW FUNCTION: Adjust global yield configurations across all linked portfolios
  const updateGlobalInterestRate = (newRate: number, operatorName: string = 'Admin') => {
    const log: RateChangeLog = {
      id: `r-${Date.now()}`,
      previousRate: globalRate,
      newRate,
      updatedAt: new Date().toLocaleString('en-AU', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
      operator: operatorName
    }
    setRateLogs([log, ...rateLogs])
    setGlobalRate(newRate)
    
    // Cascades the updated rate across all child subledger parameters
    setSubAccounts((prev) => prev.map(acc => ({ ...acc, rate: newRate })))
  }

  const postEntry = (subAccountId: string, type: 'credit' | 'debit', amount: number, description: string) => {
    const target = subAccounts.find(a => a.id === subAccountId)
    if (!target || amount <= 0) return false

    if (type === 'debit' && target.balance < amount) {
      alert("Transaction Declined: Insufficient cleared funds.")
      return false
    }

    setSubAccounts((prev) => prev.map(acc => 
      acc.id === subAccountId 
        ? { ...acc, balance: type === 'credit' ? acc.balance + amount : acc.balance - amount }
        : acc
    ))

    const newEntry: LedgerEntry = {
      id: `e-${Date.now()}`,
      subAccountId,
      accountName: target.accountName,
      type,
      amount,
      description: description || (type === 'credit' ? 'Manual Credit' : 'Manual Debit'),
      postedAt: new Date().toLocaleDateString('en-AU', { day: 'numeric', month: 'short', year: 'numeric' })
    }

    setEntries((prev) => [newEntry, ...prev])
    return true
  }

  return { 
    subAccounts, 
    entries, 
    globalRate,
    rateLogs,
    selectedSubAccountId, 
    createSubAccount, 
    updateGlobalInterestRate, 
    postEntry, 
    setSelectedSubAccountId 
  }
}
