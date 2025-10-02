import { LoginForm } from "@/components/auth/login-form"

export default function HomePage() {
  // For now, redirect to login - in a real app, check auth status
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="flex min-h-screen items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">FinanceTracker</h1>
            <p className="text-gray-600 dark:text-gray-400">Take control of your financial future</p>
          </div>
          <LoginForm />
        </div>
      </div>
    </div>
  )
}
