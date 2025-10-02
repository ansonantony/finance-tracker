"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Plus,
  Target,
  Calendar,
  DollarSign,
  Edit,
  Trash2,
  CheckCircle,
  Clock,
  TrendingUp,
  Home,
  Car,
  Plane,
  GraduationCap,
} from "lucide-react"

// Mock goals data
const mockGoals = [
  {
    id: 1,
    title: "Emergency Fund",
    description: "Build a 6-month emergency fund for financial security",
    targetAmount: 15000,
    currentAmount: 8600,
    targetDate: "2024-12-31",
    category: "Emergency",
    priority: "high",
    icon: "shield",
    color: "bg-red-500",
  },
  {
    id: 2,
    title: "Vacation to Europe",
    description: "Save for a 2-week European vacation",
    targetAmount: 5000,
    currentAmount: 2800,
    targetDate: "2024-08-15",
    category: "Travel",
    priority: "medium",
    icon: "plane",
    color: "bg-blue-500",
  },
  {
    id: 3,
    title: "New Car Down Payment",
    description: "Save for a down payment on a new car",
    targetAmount: 8000,
    currentAmount: 3200,
    targetDate: "2024-10-01",
    category: "Transportation",
    priority: "medium",
    icon: "car",
    color: "bg-green-500",
  },
  {
    id: 4,
    title: "House Down Payment",
    description: "Save for a down payment on our first home",
    targetAmount: 50000,
    currentAmount: 12000,
    targetDate: "2025-06-01",
    category: "Housing",
    priority: "high",
    icon: "home",
    color: "bg-purple-500",
  },
  {
    id: 5,
    title: "Professional Certification",
    description: "Fund for professional development courses",
    targetAmount: 2000,
    currentAmount: 1800,
    targetDate: "2024-04-30",
    category: "Education",
    priority: "low",
    icon: "graduation-cap",
    color: "bg-yellow-500",
  },
]

const categories = ["Emergency", "Travel", "Transportation", "Housing", "Education", "Investment", "Other"]
const priorities = ["low", "medium", "high"]

const getIcon = (iconName: string) => {
  const icons = {
    shield: Target,
    plane: Plane,
    car: Car,
    home: Home,
    "graduation-cap": GraduationCap,
  }
  return icons[iconName as keyof typeof icons] || Target
}

export function GoalTracker() {
  const [goals, setGoals] = useState(mockGoals)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingGoal, setEditingGoal] = useState<(typeof mockGoals)[0] | null>(null)

  const totalTargetAmount = goals.reduce((sum, goal) => sum + goal.targetAmount, 0)
  const totalCurrentAmount = goals.reduce((sum, goal) => sum + goal.currentAmount, 0)
  const completedGoals = goals.filter((goal) => goal.currentAmount >= goal.targetAmount).length
  const overallProgress = (totalCurrentAmount / totalTargetAmount) * 100

  const handleAddGoal = (formData: FormData) => {
    const newGoal = {
      id: goals.length + 1,
      title: formData.get("title") as string,
      description: formData.get("description") as string,
      targetAmount: Number.parseFloat(formData.get("targetAmount") as string),
      currentAmount: Number.parseFloat(formData.get("currentAmount") as string) || 0,
      targetDate: formData.get("targetDate") as string,
      category: formData.get("category") as string,
      priority: formData.get("priority") as string,
      icon: "target",
      color: `bg-${["blue", "green", "yellow", "purple", "red", "indigo", "pink"][Math.floor(Math.random() * 7)]}-500`,
    }
    setGoals([...goals, newGoal])
    setIsAddDialogOpen(false)
  }

  const handleEditGoal = (formData: FormData) => {
    if (!editingGoal) return
    const updatedGoals = goals.map((goal) =>
      goal.id === editingGoal.id
        ? {
            ...goal,
            title: formData.get("title") as string,
            description: formData.get("description") as string,
            targetAmount: Number.parseFloat(formData.get("targetAmount") as string),
            currentAmount: Number.parseFloat(formData.get("currentAmount") as string),
            targetDate: formData.get("targetDate") as string,
            category: formData.get("category") as string,
            priority: formData.get("priority") as string,
          }
        : goal,
    )
    setGoals(updatedGoals)
    setEditingGoal(null)
  }

  const handleDeleteGoal = (id: number) => {
    setGoals(goals.filter((goal) => goal.id !== id))
  }

  const handleAddProgress = (goalId: number, amount: number) => {
    const updatedGoals = goals.map((goal) =>
      goal.id === goalId ? { ...goal, currentAmount: Math.min(goal.currentAmount + amount, goal.targetAmount) } : goal,
    )
    setGoals(updatedGoals)
  }

  const getTimeRemaining = (targetDate: string) => {
    const today = new Date()
    const target = new Date(targetDate)
    const diffTime = target.getTime() - today.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

    if (diffDays < 0) return "Overdue"
    if (diffDays === 0) return "Due today"
    if (diffDays === 1) return "1 day left"
    if (diffDays < 30) return `${diffDays} days left`
    if (diffDays < 365) return `${Math.ceil(diffDays / 30)} months left`
    return `${Math.ceil(diffDays / 365)} years left`
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
      case "medium":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
      case "low":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold">Financial Goals</h1>
          <p className="text-muted-foreground">Track and achieve your financial objectives</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Goal
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Create New Goal</DialogTitle>
              <DialogDescription>Set a new financial goal to work towards.</DialogDescription>
            </DialogHeader>
            <form action={handleAddGoal}>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="title">Goal Title</Label>
                  <Input id="title" name="title" placeholder="e.g., Emergency Fund" required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea id="description" name="description" placeholder="Describe your goal..." />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="targetAmount">Target Amount</Label>
                  <Input
                    id="targetAmount"
                    name="targetAmount"
                    type="number"
                    step="0.01"
                    placeholder="Enter target amount"
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="currentAmount">Current Amount (Optional)</Label>
                  <Input
                    id="currentAmount"
                    name="currentAmount"
                    type="number"
                    step="0.01"
                    placeholder="Enter current amount"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="targetDate">Target Date</Label>
                  <Input id="targetDate" name="targetDate" type="date" required />
                </div>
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
                  <Label htmlFor="priority">Priority</Label>
                  <Select name="priority" defaultValue="medium" required>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {priorities.map((priority) => (
                        <SelectItem key={priority} value={priority}>
                          {priority.charAt(0).toUpperCase() + priority.slice(1)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit">Create Goal</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Overview Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Goals</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{goals.length}</div>
            <p className="text-xs text-muted-foreground">{completedGoals} completed</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Target</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalTargetAmount.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Across all goals</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Saved</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">${totalCurrentAmount.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">{overallProgress.toFixed(1)}% of target</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Remaining</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${(totalTargetAmount - totalCurrentAmount).toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">To reach all goals</p>
          </CardContent>
        </Card>
      </div>

      {/* Overall Progress */}
      <Card>
        <CardHeader>
          <CardTitle>Overall Progress</CardTitle>
          <CardDescription>Your progress towards all financial goals</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Total Progress</span>
              <span>{overallProgress.toFixed(1)}%</span>
            </div>
            <Progress value={overallProgress} className="h-3" />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>${totalCurrentAmount.toLocaleString()} saved</span>
              <span>${totalTargetAmount.toLocaleString()} target</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Goals List */}
      <div className="grid gap-4 md:grid-cols-2">
        {goals.map((goal) => {
          const progress = (goal.currentAmount / goal.targetAmount) * 100
          const isCompleted = goal.currentAmount >= goal.targetAmount
          const timeRemaining = getTimeRemaining(goal.targetDate)
          const IconComponent = getIcon(goal.icon)

          return (
            <Card
              key={goal.id}
              className={`relative ${isCompleted ? "border-green-200 bg-green-50/50 dark:bg-green-900/10" : ""}`}
            >
              {isCompleted && (
                <div className="absolute top-2 right-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                </div>
              )}
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`h-10 w-10 rounded-full ${goal.color} flex items-center justify-center`}>
                      <IconComponent className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{goal.title}</CardTitle>
                      <CardDescription className="text-sm">{goal.description}</CardDescription>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <Badge variant="secondary" className="text-xs">
                    {goal.category}
                  </Badge>
                  <Badge className={`text-xs ${getPriorityColor(goal.priority)}`}>{goal.priority}</Badge>
                  <div className="flex items-center text-xs text-muted-foreground">
                    <Clock className="h-3 w-3 mr-1" />
                    {timeRemaining}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Progress</span>
                    <span className="font-medium">{progress.toFixed(1)}%</span>
                  </div>
                  <Progress value={Math.min(progress, 100)} className="h-2" />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>${goal.currentAmount.toLocaleString()}</span>
                    <span>${goal.targetAmount.toLocaleString()}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <div className="flex space-x-2">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="outline" size="sm">
                          <Plus className="h-4 w-4 mr-1" />
                          Add
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-sm">
                        <DialogHeader>
                          <DialogTitle>Add Progress</DialogTitle>
                          <DialogDescription>Add money to your goal: {goal.title}</DialogDescription>
                        </DialogHeader>
                        <form
                          onSubmit={(e) => {
                            e.preventDefault()
                            const formData = new FormData(e.currentTarget)
                            const amount = Number.parseFloat(formData.get("amount") as string)
                            handleAddProgress(goal.id, amount)
                            e.currentTarget.reset()
                          }}
                        >
                          <div className="grid gap-4 py-4">
                            <div className="grid gap-2">
                              <Label htmlFor="amount">Amount to Add</Label>
                              <Input
                                id="amount"
                                name="amount"
                                type="number"
                                step="0.01"
                                placeholder="Enter amount"
                                required
                              />
                            </div>
                          </div>
                          <DialogFooter>
                            <Button type="submit">Add Progress</Button>
                          </DialogFooter>
                        </form>
                      </DialogContent>
                    </Dialog>
                  </div>
                  <div className="flex space-x-2">
                    <Dialog
                      open={editingGoal?.id === goal.id}
                      onOpenChange={(open) => setEditingGoal(open ? goal : null)}
                    >
                      <DialogTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-md">
                        <DialogHeader>
                          <DialogTitle>Edit Goal</DialogTitle>
                          <DialogDescription>Update your goal details.</DialogDescription>
                        </DialogHeader>
                        <form action={handleEditGoal}>
                          <div className="grid gap-4 py-4">
                            <div className="grid gap-2">
                              <Label htmlFor="edit-title">Goal Title</Label>
                              <Input id="edit-title" name="title" defaultValue={goal.title} required />
                            </div>
                            <div className="grid gap-2">
                              <Label htmlFor="edit-description">Description</Label>
                              <Textarea id="edit-description" name="description" defaultValue={goal.description} />
                            </div>
                            <div className="grid gap-2">
                              <Label htmlFor="edit-targetAmount">Target Amount</Label>
                              <Input
                                id="edit-targetAmount"
                                name="targetAmount"
                                type="number"
                                step="0.01"
                                defaultValue={goal.targetAmount}
                                required
                              />
                            </div>
                            <div className="grid gap-2">
                              <Label htmlFor="edit-currentAmount">Current Amount</Label>
                              <Input
                                id="edit-currentAmount"
                                name="currentAmount"
                                type="number"
                                step="0.01"
                                defaultValue={goal.currentAmount}
                                required
                              />
                            </div>
                            <div className="grid gap-2">
                              <Label htmlFor="edit-targetDate">Target Date</Label>
                              <Input
                                id="edit-targetDate"
                                name="targetDate"
                                type="date"
                                defaultValue={goal.targetDate}
                                required
                              />
                            </div>
                            <div className="grid gap-2">
                              <Label htmlFor="edit-category">Category</Label>
                              <Select name="category" defaultValue={goal.category} required>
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
                              <Label htmlFor="edit-priority">Priority</Label>
                              <Select name="priority" defaultValue={goal.priority} required>
                                <SelectTrigger>
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  {priorities.map((priority) => (
                                    <SelectItem key={priority} value={priority}>
                                      {priority.charAt(0).toUpperCase() + priority.slice(1)}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>
                          </div>
                          <DialogFooter>
                            <Button type="button" variant="outline" onClick={() => setEditingGoal(null)}>
                              Cancel
                            </Button>
                            <Button type="submit">Update Goal</Button>
                          </DialogFooter>
                        </form>
                      </DialogContent>
                    </Dialog>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDeleteGoal(goal.id)}
                      className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
