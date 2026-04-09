"use client"
import { DashPage } from "@/components/dashboard/dash-page"
import { ManagerView } from "@/components/dashboard/manager-view"

export default function ManageOffersPage() {
  return (
    <DashPage allowedRoles={["manager", "admin"]}>
      {(user) => <ManagerView user={user} initialTab="Offers" />}
    </DashPage>
  )
}
