import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { TransactionManager } from "@/components/transactions/transaction-manager"

export default function TransactionsPage() {
  return (
    <DashboardLayout>
      <TransactionManager />
    </DashboardLayout>
  )
}
