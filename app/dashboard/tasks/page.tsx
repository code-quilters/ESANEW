"use client"

import { DashPage } from "@/components/dashboard/dash-page"
import { TasksView } from "@/components/dashboard/tasks-view"

export default function TasksPage() {
  return (
    <DashPage allowedRoles={["manager", "admin"]}>
      {(user) => <TasksView user={user} />}
    </DashPage>
  )
}
