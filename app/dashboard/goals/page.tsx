import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { GoalTracker } from "@/components/goals/goal-tracker"

export default function GoalsPage() {
  return (
    <DashboardLayout>
      <GoalTracker />
    </DashboardLayout>
  )
}
