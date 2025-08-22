"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { interviewQuestions } from "@/lib/data";

type Role = keyof typeof interviewQuestions;

export default function InterviewPage() {
  const [selectedRole, setSelectedRole] = React.useState<Role>("software-engineer");
  const [currentQuestion, setCurrentQuestion] = React.useState("");

  const getNewQuestion = React.useCallback(() => {
    const questions = interviewQuestions[selectedRole];
    if (questions && questions.length > 0) {
      const randomIndex = Math.floor(Math.random() * questions.length);
      setCurrentQuestion(questions[randomIndex]);
    } else {
      setCurrentQuestion("No questions available for this role yet.");
    }
  }, [selectedRole]);

  React.useEffect(() => {
    getNewQuestion();
  }, [selectedRole, getNewQuestion]);

  const handleRoleChange = (value: string) => {
    setSelectedRole(value as Role);
  };

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Mock Interview Questions</h1>
        <p className="text-muted-foreground">
          Prepare for your next interview by practicing common questions.
        </p>
      </div>

      <div className="flex items-center gap-4">
        <span className="font-medium">Select a role:</span>
        <Select value={selectedRole} onValueChange={handleRoleChange}>
          <SelectTrigger className="w-[280px]">
            <SelectValue placeholder="Select a job role" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="software-engineer">Software Engineer</SelectItem>
            <SelectItem value="data-analyst">Data Analyst</SelectItem>
            <SelectItem value="product-manager">Product Manager</SelectItem>
            <SelectItem value="cloud-engineer">Cloud Engineer</SelectItem>
            <SelectItem value="devops-engineer">DevOps Engineer</SelectItem>
            <SelectItem value="kubernetes-platform-engineer">Kubernetes Platform Engineer</SelectItem>
            <SelectItem value="full-stack-developer">Full Stack Developer</SelectItem>
            <SelectItem value="python-developer">Python Developer</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Card className="min-h-[300px]">
        <CardHeader>
          <CardTitle>Question</CardTitle>
          <CardDescription>Read the question carefully and think about your answer.</CardDescription>
        </CardHeader>
        <CardContent className="flex items-center justify-center p-6 text-center">
          <p className="text-xl font-semibold">{currentQuestion}</p>
        </CardContent>
        <CardFooter className="flex justify-center">
          <Button onClick={getNewQuestion}>Next Question</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
