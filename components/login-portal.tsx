"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { GraduationCap, Users } from "lucide-react"
import { useRouter } from "next/navigation"

export function LoginPortal() {
  const [adminCredentials, setAdminCredentials] = useState({ email: "", password: "" })
  const [facultyCredentials, setFacultyCredentials] = useState({ email: "", password: "" })
  const router = useRouter()

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real app, you'd validate credentials here
    if (adminCredentials.email && adminCredentials.password) {
      router.push("/admin/scheduling")
    }
  }

  const handleFacultyLogin = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real app, you'd validate credentials here
    if (facultyCredentials.email && facultyCredentials.password) {
      router.push("/faculty-leave")
    }
  }

  return (
    <div className="max-w-md mx-auto">
      <Tabs defaultValue="admin" className="w-full">
        <TabsList className="grid w-full grid-cols-2 mb-6">
          <TabsTrigger value="admin" className="flex items-center gap-2">
            <GraduationCap className="h-4 w-4" />
            Admin (HOD)
          </TabsTrigger>
          <TabsTrigger value="faculty" className="flex items-center gap-2">
            <Users className="h-4 w-4" />
            Faculty
          </TabsTrigger>
        </TabsList>

        <TabsContent value="admin">
          <Card className="border-amber-200 bg-amber-50/50">
            <CardHeader className="text-center">
              <CardTitle className="text-amber-900">Admin Portal</CardTitle>
              <CardDescription className="text-amber-700">
                Access timetable scheduling and management tools
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleAdminLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="admin-email" className="text-amber-900">
                    Email / Username
                  </Label>
                  <Input
                    id="admin-email"
                    type="email"
                    placeholder="admin@institution.edu"
                    value={adminCredentials.email}
                    onChange={(e) => setAdminCredentials((prev) => ({ ...prev, email: e.target.value }))}
                    className="border-amber-200 focus:border-amber-400"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="admin-password" className="text-amber-900">
                    Password
                  </Label>
                  <Input
                    id="admin-password"
                    type="password"
                    placeholder="Enter your password"
                    value={adminCredentials.password}
                    onChange={(e) => setAdminCredentials((prev) => ({ ...prev, password: e.target.value }))}
                    className="border-amber-200 focus:border-amber-400"
                    required
                  />
                </div>
                <Button type="submit" className="w-full bg-amber-600 hover:bg-amber-700 text-white">
                  Login to Admin Portal
                </Button>
                <div className="text-center">
                  <a href="#" className="text-sm text-amber-600 hover:text-amber-800">
                    Forgot Password?
                  </a>
                </div>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="faculty">
          <Card className="border-blue-200 bg-blue-50/50">
            <CardHeader className="text-center">
              <CardTitle className="text-blue-900">Faculty Portal</CardTitle>
              <CardDescription className="text-blue-700">Manage your leave requests and view schedules</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleFacultyLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="faculty-email" className="text-blue-900">
                    Email / Username
                  </Label>
                  <Input
                    id="faculty-email"
                    type="email"
                    placeholder="faculty@institution.edu"
                    value={facultyCredentials.email}
                    onChange={(e) => setFacultyCredentials((prev) => ({ ...prev, email: e.target.value }))}
                    className="border-blue-200 focus:border-blue-400"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="faculty-password" className="text-blue-900">
                    Password
                  </Label>
                  <Input
                    id="faculty-password"
                    type="password"
                    placeholder="Enter your password"
                    value={facultyCredentials.password}
                    onChange={(e) => setFacultyCredentials((prev) => ({ ...prev, password: e.target.value }))}
                    className="border-blue-200 focus:border-blue-400"
                    required
                  />
                </div>
                <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                  Login to Faculty Portal
                </Button>
                <div className="text-center">
                  <a href="#" className="text-sm text-blue-600 hover:text-blue-800">
                    Forgot Password?
                  </a>
                </div>
              </form>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
