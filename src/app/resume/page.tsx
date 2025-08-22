"use client";

import { useFormState, useFormStatus } from "react-dom";
import { enhanceResumeAction } from "./actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Sparkles } from "lucide-react";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        "Enhancing..."
      ) : (
        <>
          <Sparkles className="mr-2 h-4 w-4" /> Enhance with AI
        </>
      )}
    </Button>
  );
}

export default function ResumePage() {
  const initialState = {
    enhancedResumeText: "",
    error: null,
  };
  const [state, formAction] = useFormState(enhanceResumeAction, initialState);

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div className="flex flex-col gap-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">AI Resume Builder</h1>
          <p className="text-muted-foreground">
            Paste your resume text and let our AI improve it.
          </p>
        </div>
        <form action={formAction}>
          <Card>
            <CardHeader>
              <CardTitle>Your Resume</CardTitle>
              <CardDescription>
                Enter the text from your current resume below.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="resumeText">Resume Content</Label>
                <Textarea
                  id="resumeText"
                  name="resumeText"
                  placeholder="e.g., John Doe - Software Engineer..."
                  className="min-h-[400px]"
                  required
                />
              </div>
              <SubmitButton />
               {state.error && <p className="text-sm text-destructive">{state.error}</p>}
            </CardContent>
          </Card>
        </form>
      </div>
      <div className="flex flex-col gap-8">
        <div className="md:pt-[68px]"> {/* Align with the title on the left */}
             {/* This empty div is for spacing */}
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Enhanced Resume</CardTitle>
            <CardDescription>
              Our AI has suggested the following improvements.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Textarea
              readOnly
              value={state.enhancedResumeText}
              placeholder="AI suggestions will appear here..."
              className="min-h-[400px] bg-muted"
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
