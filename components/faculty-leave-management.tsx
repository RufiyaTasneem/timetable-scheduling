"use client"

import type React from "react"
import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar, CheckCircle, Clock, User, CalendarDays } from "lucide-react"

interface LeaveRequest {
  id: string
  facultyName: string
  startDate: string
  endDate: string
  reason: string
  status: "pending" | "approved" | "rejected"
  requestDate: string
}

interface FacultyMember {
  id: string
  name: string
  department: string
  leaveDaysUsed: number
  leaveDaysRemaining: number
}

export function FacultyLeaveManagement() {
  const [leaveRequests, setLeaveRequests] = useState<LeaveRequest[]>([
    {
      id: "1",
      facultyName: "Dr. Sarah Johnson",
      startDate: "2024-01-15",
      endDate: "2024-01-17",
      reason: "Medical appointment",
      status: "pending",
      requestDate: "2024-01-10",
    },
    {
      id: "2",
      facultyName: "Prof. Michael Chen",
      startDate: "2024-01-20",
      endDate: "2024-01-22",
      reason: "Conference attendance",
      status: "approved",
      requestDate: "2024-01-08",
    },
  ])

  const [facultyMembers] = useState<FacultyMember[]>([
    { id: "1", name: "Dr. Sarah Johnson", department: "Computer Science", leaveDaysUsed: 2, leaveDaysRemaining: 1 },
    { id: "2", name: "Prof. Michael Chen", department: "Mathematics", leaveDaysUsed: 3, leaveDaysRemaining: 0 },
    { id: "3", name: "Dr. Emily Davis", department: "Physics", leaveDaysUsed: 1, leaveDaysRemaining: 2 },
  ])

  const [newLeaveRequest, setNewLeaveRequest] = useState({
    startDate: "",
    endDate: "",
    reason: "",
  })

  const handleLeaveSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const newRequest: LeaveRequest = {
      id: Date.now().toString(),
      facultyName: "Current User", // This would be the logged-in faculty member
      startDate: newLeaveRequest.startDate,
      endDate: newLeaveRequest.endDate,
      reason: newLeaveRequest.reason,
      status: "pending",
      requestDate: new Date().toISOString().split("T")[0],
    }
    setLeaveRequests([...leaveRequests, newRequest])
    setNewLeaveRequest({ startDate: "", endDate: "", reason: "" })
  }

  const handleApproval = (id: string, status: "approved" | "rejected") => {
    setLeaveRequests((prev) => prev.map((request) => (request.id === id ? { ...request, status } : request)))
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "approved":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Approved</Badge>
      case "rejected":
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">Rejected</Badge>
      default:
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Pending</Badge>
    }
  }

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-foreground">Faculty Leave Management</h1>
        <p className="text-muted-foreground">Manage faculty leave requests and approvals</p>
      </div>

      <Tabs defaultValue="request" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="request">Request Leave</TabsTrigger>
          <TabsTrigger value="approve">Approve Requests</TabsTrigger>
          <TabsTrigger value="overview">Leave Overview</TabsTrigger>
        </TabsList>

        {/* Request Leave Tab */}
        <TabsContent value="request">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-card-foreground">
                <Calendar className="h-5 w-5 text-primary" />
                Request Leave
              </CardTitle>
              <CardDescription>Submit a new leave request (typically 2-3 days per month)</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleLeaveSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="startDate">Start Date</Label>
                    <Input
                      id="startDate"
                      type="date"
                      value={newLeaveRequest.startDate}
                      onChange={(e) => setNewLeaveRequest((prev) => ({ ...prev, startDate: e.target.value }))}
                      className="bg-input"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="endDate">End Date</Label>
                    <Input
                      id="endDate"
                      type="date"
                      value={newLeaveRequest.endDate}
                      onChange={(e) => setNewLeaveRequest((prev) => ({ ...prev, endDate: e.target.value }))}
                      className="bg-input"
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="reason">Reason for Leave</Label>
                  <Textarea
                    id="reason"
                    placeholder="Please provide a reason for your leave request..."
                    value={newLeaveRequest.reason}
                    onChange={(e) => setNewLeaveRequest((prev) => ({ ...prev, reason: e.target.value }))}
                    className="bg-input"
                    rows={3}
                    required
                  />
                </div>
                <Button type="submit" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                  Submit Leave Request
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Approve Requests Tab */}
        <TabsContent value="approve">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-card-foreground">
                <CheckCircle className="h-5 w-5 text-primary" />
                Pending Leave Requests
              </CardTitle>
              <CardDescription>Review and approve leave requests from faculty members</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {leaveRequests
                  .filter((request) => request.status === "pending")
                  .map((request) => (
                    <div key={request.id} className="border border-border rounded-lg p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <User className="h-4 w-4 text-muted-foreground" />
                          <span className="font-medium">{request.facultyName}</span>
                        </div>
                        {getStatusBadge(request.status)}
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        <div className="flex items-center gap-2">
                          <CalendarDays className="h-4 w-4 text-muted-foreground" />
                          <span>
                            {request.startDate} to {request.endDate}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          <span>Requested on {request.requestDate}</span>
                        </div>
                      </div>
                      <div className="text-sm">
                        <strong>Reason:</strong> {request.reason}
                      </div>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          onClick={() => handleApproval(request.id, "approved")}
                          className="bg-green-600 hover:bg-green-700 text-white"
                        >
                          Approve
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleApproval(request.id, "rejected")}
                          className="border-red-300 text-red-600 hover:bg-red-50"
                        >
                          Reject
                        </Button>
                      </div>
                    </div>
                  ))}
                {leaveRequests.filter((request) => request.status === "pending").length === 0 && (
                  <p className="text-center text-muted-foreground py-8">No pending leave requests</p>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Leave Overview Tab */}
        <TabsContent value="overview">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-card-foreground">
                <CalendarDays className="h-5 w-5 text-primary" />
                Faculty Leave Overview
              </CardTitle>
              <CardDescription>Monitor faculty leave patterns and availability</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {facultyMembers.map((faculty) => (
                  <div key={faculty.id} className="border border-border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h3 className="font-medium">{faculty.name}</h3>
                        <p className="text-sm text-muted-foreground">{faculty.department}</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Leave Days Used:</span>
                        <span className="ml-2 font-medium">{faculty.leaveDaysUsed}/3</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Remaining:</span>
                        <span className="ml-2 font-medium">{faculty.leaveDaysRemaining} days</span>
                      </div>
                    </div>
                    <div className="mt-3">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-primary h-2 rounded-full"
                          style={{ width: `${(faculty.leaveDaysUsed / 3) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
