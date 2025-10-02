import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { BudgetManager } from "@/components/budget/budget-manager"

export default function BudgetPage() {
  return (
    <DashboardLayout>
      <BudgetManager />
    </DashboardLayout>
  )
}
