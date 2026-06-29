import React, { useState } from 'react'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Plus } from "lucide-react"

interface ModalCreateAccountProps {
  onCreate: (name: string) => void
}

export const ModalCreateAccount: React.FC<ModalCreateAccountProps> = ({ onCreate }) => {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return
    onCreate(name)
    setName('')
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger >
        <Button size="sm" className="gap-1 bg-slate-950 text-white hover:bg-slate-800">
          <Plus className="h-4 w-4" /> Create Account
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Provision Sub-Account</DialogTitle>
            <DialogDescription>Setup a separate transactional ledger entity. Yield tiers will map from the active system parameter.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Account Holder Name</Label>
              <Input id="name" placeholder="e.g. Acme Corp (Operating)" value={name} onChange={(e) => setName(e.target.value)} required />
            </div>
          </div>
          <DialogFooter><Button type="submit">Confirm Setup</Button></DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
