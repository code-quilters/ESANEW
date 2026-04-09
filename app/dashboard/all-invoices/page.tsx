"use client"
import { DashPage } from "@/components/dashboard/dash-page"
import { AdminView } from "@/components/dashboard/admin-view"

export default function AllInvoicesPage() {
  return (
    <DashPage allowedRoles={["admin"]}>
      {(user) => <AdminView user={user} initialTab="Invoices" />}
    </DashPage>
  )
}
