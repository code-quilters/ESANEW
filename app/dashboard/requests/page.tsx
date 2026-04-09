"use client"
import { DashPage } from "@/components/dashboard/dash-page"
import { CustomerView } from "@/components/dashboard/customer-view"

export default function RequestsPage() {
  return (
    <DashPage allowedRoles={["customer"]}>
      {(user) => <CustomerView user={user} initialTab="My Requests" />}
    </DashPage>
  )
}
