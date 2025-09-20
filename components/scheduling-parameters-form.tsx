"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Building2, Users, Clock, GraduationCap, BookOpen } from "lucide-react"

interface SchedulingParameters {
  // Infrastructure Parameters
  classrooms: number
  laboratories: number

  // Student Parameters
  studentBatches: number

  // Academic Parameters
  subjectsPerSemester: number
  subjectDetails: string
  coursePrerequisites: string
  sessionTypes: string
  creditHours: string

  // Scheduling Parameters
  maxClassesPerDay: number
  classesPerSubjectPerWeek: number
  sessionDuration: number
  breakTimes: string
  shiftTimings: string

  // Faculty Parameters
  availableFaculty: number
}

export function SchedulingParametersForm() {
  const [parameters, setParameters] = useState<SchedulingParameters>({
    classrooms: 0,
    laboratories: 0,
    studentBatches: 0,
    subjectsPerSemester: 0,
    subjectDetails: "",
    coursePrerequisites: "",
    sessionTypes: "",
    creditHours: "",
    maxClassesPerDay: 6,
    classesPerSubjectPerWeek: 3,
    sessionDuration: 60,
    breakTimes: "",
    shiftTimings: "",
    availableFaculty: 0,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Scheduling Parameters:", parameters)
    // Here you would typically send the data to your backend
  }

  const updateParameter = (key: keyof SchedulingParameters, value: string | number) => {
    setParameters((prev) => ({
      ...prev,
      [key]: value,
    }))
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Infrastructure Parameters */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-card-foreground">
            <Building2 className="h-5 w-5 text-primary" />
            Infrastructure Parameters
          </CardTitle>
          <CardDescription>Configure your institution's physical infrastructure details</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="classrooms">Number of Classrooms Available</Label>
            <Input
              id="classrooms"
              type="number"
              min="0"
              value={parameters.classrooms}
              onChange={(e) => updateParameter("classrooms", Number.parseInt(e.target.value) || 0)}
              className="bg-input"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="laboratories">Number of Laboratories</Label>
            <Input
              id="laboratories"
              type="number"
              min="0"
              value={parameters.laboratories}
              onChange={(e) => updateParameter("laboratories", Number.parseInt(e.target.value) || 0)}
              className="bg-input"
            />
          </div>
        </CardContent>
      </Card>

      {/* Student Parameters */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-card-foreground">
            <Users className="h-5 w-5 text-primary" />
            Student Parameters
          </CardTitle>
          <CardDescription>Define student batch and enrollment information</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Label htmlFor="studentBatches">Number of Student Batches</Label>
            <Input
              id="studentBatches"
              type="number"
              min="0"
              value={parameters.studentBatches}
              onChange={(e) => updateParameter("studentBatches", Number.parseInt(e.target.value) || 0)}
              className="bg-input"
            />
          </div>
        </CardContent>
      </Card>

      {/* Academic Parameters */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-card-foreground">
            <BookOpen className="h-5 w-5 text-primary" />
            Academic Parameters
          </CardTitle>
          <CardDescription>Configure curriculum structure and subject details</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="subjectsPerSemester">Number of Subjects per Semester</Label>
            <Input
              id="subjectsPerSemester"
              type="number"
              min="0"
              value={parameters.subjectsPerSemester}
              onChange={(e) => updateParameter("subjectsPerSemester", Number.parseInt(e.target.value) || 0)}
              className="bg-input"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="subjectDetails">Subject Names and Codes</Label>
            <Textarea
              id="subjectDetails"
              placeholder="e.g., CS101 - Data Structures, CS102 - Algorithms, MA201 - Linear Algebra"
              value={parameters.subjectDetails}
              onChange={(e) => updateParameter("subjectDetails", e.target.value)}
              className="bg-input"
              rows={4}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="coursePrerequisites">Course Prerequisites</Label>
            <Textarea
              id="coursePrerequisites"
              placeholder="e.g., CS102 requires CS101, CS201 requires CS101 and MA201"
              value={parameters.coursePrerequisites}
              onChange={(e) => updateParameter("coursePrerequisites", e.target.value)}
              className="bg-input"
              rows={3}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="sessionTypes">Practical vs. Theory Sessions</Label>
            <Textarea
              id="sessionTypes"
              placeholder="e.g., CS101 - 2 Theory + 1 Practical, CS102 - 3 Theory, PHY101 - 2 Theory + 2 Lab"
              value={parameters.sessionTypes}
              onChange={(e) => updateParameter("sessionTypes", e.target.value)}
              className="bg-input"
              rows={3}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="creditHours">Credit Hours per Subject</Label>
            <Textarea
              id="creditHours"
              placeholder="e.g., CS101 - 4 credits, CS102 - 3 credits, MA201 - 3 credits"
              value={parameters.creditHours}
              onChange={(e) => updateParameter("creditHours", e.target.value)}
              className="bg-input"
              rows={3}
            />
          </div>
        </CardContent>
      </Card>

      {/* Scheduling Parameters */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-card-foreground">
            <Clock className="h-5 w-5 text-primary" />
            Scheduling Parameters
          </CardTitle>
          <CardDescription>Set time constraints and scheduling preferences</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="maxClassesPerDay">Maximum Classes per Day</Label>
            <Select
              value={parameters.maxClassesPerDay.toString()}
              onValueChange={(value) => updateParameter("maxClassesPerDay", Number.parseInt(value))}
            >
              <SelectTrigger className="bg-input">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="4">4 Classes</SelectItem>
                <SelectItem value="5">5 Classes</SelectItem>
                <SelectItem value="6">6 Classes</SelectItem>
                <SelectItem value="7">7 Classes</SelectItem>
                <SelectItem value="8">8 Classes</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="classesPerSubjectPerWeek">Classes per Subject per Week</Label>
            <Select
              value={parameters.classesPerSubjectPerWeek.toString()}
              onValueChange={(value) => updateParameter("classesPerSubjectPerWeek", Number.parseInt(value))}
            >
              <SelectTrigger className="bg-input">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="2">2 Classes</SelectItem>
                <SelectItem value="3">3 Classes</SelectItem>
                <SelectItem value="4">4 Classes</SelectItem>
                <SelectItem value="5">5 Classes</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="sessionDuration">Session Duration (minutes)</Label>
            <Select
              value={parameters.sessionDuration.toString()}
              onValueChange={(value) => updateParameter("sessionDuration", Number.parseInt(value))}
            >
              <SelectTrigger className="bg-input">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="45">45 minutes</SelectItem>
                <SelectItem value="50">50 minutes</SelectItem>
                <SelectItem value="60">60 minutes</SelectItem>
                <SelectItem value="90">90 minutes</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="shiftTimings">Shift Timings</Label>
            <Select value={parameters.shiftTimings} onValueChange={(value) => updateParameter("shiftTimings", value)}>
              <SelectTrigger className="bg-input">
                <SelectValue placeholder="Select shift timing" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="morning">Morning (8:00 AM - 2:00 PM)</SelectItem>
                <SelectItem value="afternoon">Afternoon (2:00 PM - 8:00 PM)</SelectItem>
                <SelectItem value="full-day">Full Day (8:00 AM - 6:00 PM)</SelectItem>
                <SelectItem value="custom">Custom Timing</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="breakTimes">Break Times and Intervals</Label>
            <Textarea
              id="breakTimes"
              placeholder="e.g., 10:30-10:45 AM (Tea Break), 1:00-2:00 PM (Lunch Break)"
              value={parameters.breakTimes}
              onChange={(e) => updateParameter("breakTimes", e.target.value)}
              className="bg-input"
              rows={3}
            />
          </div>
        </CardContent>
      </Card>

      {/* Faculty Parameters */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-card-foreground">
            <GraduationCap className="h-5 w-5 text-primary" />
            Faculty Parameters
          </CardTitle>
          <CardDescription>Configure faculty availability and constraints</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="availableFaculty">Number of Available Faculty</Label>
            <Input
              id="availableFaculty"
              type="number"
              min="0"
              value={parameters.availableFaculty}
              onChange={(e) => updateParameter("availableFaculty", Number.parseInt(e.target.value) || 0)}
              className="bg-input"
            />
          </div>
        </CardContent>
      </Card>

      {/* Submit Button */}
      <div className="flex justify-center pt-6">
        <Button type="submit" size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8">
          Generate Optimized Timetable
        </Button>
      </div>
    </form>
  )
}
