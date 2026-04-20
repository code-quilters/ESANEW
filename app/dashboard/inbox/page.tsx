"use client"

import { DashPage } from "@/components/dashboard/dash-page"
import { InboxView } from "@/components/dashboard/inbox-view"

export default function InboxPage() {
  return (
    <DashPage allowedRoles={["manager", "admin"]}>
      {(user) => <InboxView user={user} />}
    </DashPage>
  )
}
