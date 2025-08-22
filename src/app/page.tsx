import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, BrainCircuit, Calculator } from "lucide-react";

export default function Dashboard() {
  const aptitudeSections = [
    {
      title: "Mathematical Aptitude",
      description: "Sharpen your quantitative skills with a wide range of math problems.",
      icon: <Calculator className="h-8 w-8 text-primary" />,
    },
    {
      title: "Verbal Ability",
      description: "Enhance your English language proficiency and comprehension.",
      icon: <BookOpen className="h-8 w-8 text-primary" />,
    },
    {
      title: "Logical Reasoning",
      description: "Develop your critical thinking and problem-solving abilities.",
      icon: <BrainCircuit className="h-8 w-8 text-primary" />,
    },
  ];

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Aptitude Practice</h1>
        <p className="text-muted-foreground">
          Select a category to start practicing.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {aptitudeSections.map((section) => (
          <Card key={section.title} className="flex flex-col">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xl font-semibold">{section.title}</CardTitle>
              {section.icon}
            </CardHeader>
            <CardContent className="flex flex-1 flex-col justify-between">
              <CardDescription className="mb-4">{section.description}</CardDescription>
              <Button className="mt-auto w-full bg-primary hover:bg-primary/90">Start Practice</Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
