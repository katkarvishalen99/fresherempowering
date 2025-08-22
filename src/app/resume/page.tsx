// @ts-nocheck
"use client";

import * as React from "react";
import { useFormState, useFormStatus } from "react-dom";
import { enhanceResumeAction } from "./actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Download, Sparkles } from "lucide-react";
import { resumeTemplates } from "@/lib/templates";
import { jsPDF } from "jspdf";
import { Document, Packer, Paragraph } from "docx";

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
  const [resumeText, setResumeText] = React.useState("");

  const handleTemplateClick = (template: string) => {
    setResumeText(template);
  };

  const handleDownloadPdf = () => {
    if (!state.enhancedResumeText) return;
    const doc = new jsPDF();
    // Split text into lines to fit the page width
    const splitText = doc.splitTextToSize(state.enhancedResumeText, 180);
    doc.text(splitText, 10, 10);
    doc.save("enhanced-resume.pdf");
  };

  const handleDownloadWord = () => {
    if (!state.enhancedResumeText) return;
    
    const doc = new Document({
      sections: [{
        properties: {},
        children: [
          new Paragraph({
            text: state.enhancedResumeText,
          }),
        ],
      }],
    });

    Packer.toBlob(doc).then(blob => {
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "enhanced-resume.docx";
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    });
  };

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div className="flex flex-col gap-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">AI Resume Builder</h1>
          <p className="text-muted-foreground">
            Paste your resume, use a template, and let our AI improve it.
          </p>
        </div>
        
        <Card>
           <CardHeader>
                <CardTitle>Resume Templates</CardTitle>
                <CardDescription>
                    Select a template to get started.
                </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
                {resumeTemplates.map((template, index) => (
                    <Button key={index} variant="outline" size="sm" onClick={() => handleTemplateClick(template.template)}>
                        {template.role}
                    </Button>
                ))}
            </CardContent>
        </Card>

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
                  value={resumeText}
                  onChange={(e) => setResumeText(e.target.value)}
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
        <div className="pt-0 md:pt-[190px]">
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
           {state.enhancedResumeText && (
            <CardFooter className="flex gap-4">
              <Button onClick={handleDownloadPdf}>
                <Download className="mr-2 h-4 w-4" />
                Download PDF
              </Button>
              <Button onClick={handleDownloadWord} variant="outline">
                <Download className="mr-2 h-4 w-4" />
                Download Word
              </Button>
            </CardFooter>
          )}
        </Card>
      </div>
    </div>
  );
}
