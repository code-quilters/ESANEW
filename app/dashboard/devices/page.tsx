"use client"

import { DashPage } from "@/components/dashboard/dash-page"
import { DevicesView } from "@/components/dashboard/devices-view"

export default function DevicesPage() {
  return (
    <DashPage allowedRoles={["admin"]}>
      {(user) => <DevicesView user={user} />}
    </DashPage>
  )
}
