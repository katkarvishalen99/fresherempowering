import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { interviewTips } from "@/lib/data";
import { Check } from "lucide-react";

export default function InterviewTipsPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Interview Tips</h1>
        <p className="text-muted-foreground">
          Tips and tricks for cracking interviews at top tech companies.
        </p>
      </div>
      <div className="space-y-6">
        {interviewTips.map((companyTips, index) => (
          <Card key={index}>
            <CardHeader>
              <CardTitle>{companyTips.company}</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4">
                {companyTips.tips.map((tip, tipIndex) => (
                  <li key={tipIndex} className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                    <span className="text-muted-foreground">{tip}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
