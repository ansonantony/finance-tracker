"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Plus, Edit, Trash2, AlertTriangle, CheckCircle, TrendingUp } from "lucide-react"

// Mock budget data
const mockBudgets = [
  {
    id: 1,
    category: "Food",
    budgetAmount: 600,
    spentAmount: 450,
    period: "monthly",
    color: "bg-blue-500",
  },
  {
    id: 2,
    category: "Transportation",
    budgetAmount: 300,
    spentAmount: 280,
    period: "monthly",
    color: "bg-green-500",
  },
  {
    id: 3,
    category: "Entertainment",
    budgetAmount: 200,
    spentAmount: 180,
    period: "monthly",
    color: "bg-yellow-500",
  },
  {
    id: 4,
    category: "Utilities",
    budgetAmount: 400,
    spentAmount: 320,
    period: "monthly",
    color: "bg-purple-500",
  },
  {
    id: 5,
    category: "Healthcare",
    budgetAmount: 250,
    spentAmount: 310,
    period: "monthly",
    color: "bg-red-500",
  },
  {
    id: 6,
    category: "Shopping",
    budgetAmount: 300,
    spentAmount: 150,
    period: "monthly",
    color: "bg-indigo-500",
  },
]

const categories = ["Food", "Transportation", "Utilities", "Entertainment", "Healthcare", "Shopping", "Other"]

export function BudgetManager() {
  const [budgets, setBudgets] = useState(mockBudgets)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingBudget, setEditingBudget] = useState<(typeof mockBudgets)[0] | null>(null)

  const totalBudget = budgets.reduce((sum, budget) => sum + budget.budgetAmount, 0)
  const totalSpent = budgets.reduce((sum, budget) => sum + budget.spentAmount, 0)
  const totalRemaining = totalBudget - totalSpent

  const handleAddBudget = (formData: FormData) => {
    const newBudget = {
      id: budgets.length + 1,
      category: formData.get("category") as string,
      budgetAmount: Number.parseFloat(formData.get("budgetAmount") as string),
      spentAmount: 0,
      period: formData.get("period") as string,
      color: `bg-${["blue", "green", "yellow", "purple", "red", "indigo", "pink", "orange"][Math.floor(Math.random() * 8)]}-500`,
    }
    setBudgets([...budgets, newBudget])
    setIsAddDialogOpen(false)
  }

  const handleEditBudget = (formData: FormData) => {
    if (!editingBudget) return
    const updatedBudgets = budgets.map((budget) =>
      budget.id === editingBudget.id
        ? {
            ...budget,
            category: formData.get("category") as string,
            budgetAmount: Number.parseFloat(formData.get("budgetAmount") as string),
            period: formData.get("period") as string,
          }
        : budget,
    )
    setBudgets(updatedBudgets)
    setEditingBudget(null)
  }

  const handleDeleteBudget = (id: number) => {
    setBudgets(budgets.filter((budget) => budget.id !== id))
  }

  const getBudgetStatus = (spent: number, budget: number) => {
    const percentage = (spent / budget) * 100
    if (percentage > 100) return { status: "over", color: "text-red-600", icon: AlertTriangle }
    if (percentage > 80) return { status: "warning", color: "text-yellow-600", icon: AlertTriangle }
    return { status: "good", color: "text-green-600", icon: CheckCircle }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold">Budget Management</h1>
          <p className="text-muted-foreground">Track and manage your spending limits</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Budget
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Budget</DialogTitle>
              <DialogDescription>Set a spending limit for a category.</DialogDescription>
            </DialogHeader>
            <form action={handleAddBudget}>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="category">Category</Label>
                  <Select name="category" required>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((category) => (
                        <SelectItem key={category} value={category}>
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="budgetAmount">Budget Amount</Label>
                  <Input
                    id="budgetAmount"
                    name="budgetAmount"
                    type="number"
                    step="0.01"
                    placeholder="Enter budget amount"
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="period">Period</Label>
                  <Select name="period" defaultValue="monthly" required>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="weekly">Weekly</SelectItem>
                      <SelectItem value="monthly">Monthly</SelectItem>
                      <SelectItem value="yearly">Yearly</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit">Create Budget</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Budget Overview */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Budget</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalBudget.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">${totalSpent.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">{((totalSpent / totalBudget) * 100).toFixed(1)}% of budget</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Remaining</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${totalRemaining >= 0 ? "text-green-600" : "text-red-600"}`}>
              ${Math.abs(totalRemaining).toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">{totalRemaining >= 0 ? "Under budget" : "Over budget"}</p>
          </CardContent>
        </Card>
      </div>

      {/* Budget Progress Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Budget Progress</CardTitle>
          <CardDescription>Visual overview of all your budgets</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {budgets.map((budget) => {
              const percentage = (budget.spentAmount / budget.budgetAmount) * 100
              const status = getBudgetStatus(budget.spentAmount, budget.budgetAmount)
              const StatusIcon = status.icon

              return (
                <div key={budget.id} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className={`w-3 h-3 rounded-full ${budget.color}`} />
                      <span className="font-medium">{budget.category}</span>
                      <Badge variant="secondary" className="text-xs">
                        {budget.period}
                      </Badge>
                    </div>
                    <div className="flex items-center space-x-2">
                      <StatusIcon className={`h-4 w-4 ${status.color}`} />
                      <span className="text-sm text-muted-foreground">
                        ${budget.spentAmount} / ${budget.budgetAmount}
                      </span>
                    </div>
                  </div>
                  <Progress value={Math.min(percentage, 100)} className="h-2" />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>{percentage.toFixed(1)}% used</span>
                    <span>
                      {budget.budgetAmount - budget.spentAmount >= 0
                        ? `$${(budget.budgetAmount - budget.spentAmount).toFixed(2)} remaining`
                        : `$${(budget.spentAmount - budget.budgetAmount).toFixed(2)} over budget`}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Budget Details */}
      <Card>
        <CardHeader>
          <CardTitle>Budget Details</CardTitle>
          <CardDescription>Manage individual budget categories</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {budgets.map((budget) => {
              const percentage = (budget.spentAmount / budget.budgetAmount) * 100
              const status = getBudgetStatus(budget.spentAmount, budget.budgetAmount)
              const StatusIcon = status.icon

              return (
                <div
                  key={budget.id}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent/50 transition-colors"
                >
                  <div className="flex items-center space-x-4">
                    <div className={`h-10 w-10 rounded-full ${budget.color} flex items-center justify-center`}>
                      <span className="text-white font-semibold text-sm">
                        {budget.category.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <p className="font-medium">{budget.category}</p>
                        <Badge variant="secondary" className="text-xs">
                          {budget.period}
                        </Badge>
                        <StatusIcon className={`h-4 w-4 ${status.color}`} />
                      </div>
                      <p className="text-sm text-muted-foreground">
                        ${budget.spentAmount} of ${budget.budgetAmount} ({percentage.toFixed(1)}%)
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Dialog
                      open={editingBudget?.id === budget.id}
                      onOpenChange={(open) => setEditingBudget(open ? budget : null)}
                    >
                      <DialogTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Edit Budget</DialogTitle>
                          <DialogDescription>Update your budget settings.</DialogDescription>
                        </DialogHeader>
                        <form action={handleEditBudget}>
                          <div className="grid gap-4 py-4">
                            <div className="grid gap-2">
                              <Label htmlFor="edit-category">Category</Label>
                              <Select name="category" defaultValue={budget.category} required>
                                <SelectTrigger>
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  {categories.map((category) => (
                                    <SelectItem key={category} value={category}>
                                      {category}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>
                            <div className="grid gap-2">
                              <Label htmlFor="edit-budgetAmount">Budget Amount</Label>
                              <Input
                                id="edit-budgetAmount"
                                name="budgetAmount"
                                type="number"
                                step="0.01"
                                defaultValue={budget.budgetAmount}
                                required
                              />
                            </div>
                            <div className="grid gap-2">
                              <Label htmlFor="edit-period">Period</Label>
                              <Select name="period" defaultValue={budget.period} required>
                                <SelectTrigger>
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="weekly">Weekly</SelectItem>
                                  <SelectItem value="monthly">Monthly</SelectItem>
                                  <SelectItem value="yearly">Yearly</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          </div>
                          <DialogFooter>
                            <Button type="button" variant="outline" onClick={() => setEditingBudget(null)}>
                              Cancel
                            </Button>
                            <Button type="submit">Update Budget</Button>
                          </DialogFooter>
                        </form>
                      </DialogContent>
                    </Dialog>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDeleteBudget(budget.id)}
                      className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
