"use client";

import * as React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { codingChallenges } from "@/lib/data";
import { Button } from "@/components/ui/button";

function Solution({ solution }: { solution: string }) {
  const [showSolution, setShowSolution] = React.useState(false);

  return (
    <div className="space-y-4">
      <Button variant="secondary" onClick={() => setShowSolution(!showSolution)}>
        {showSolution ? "Hide Solution" : "View Solution"}
      </Button>
      {showSolution && (
        <pre className="bg-muted p-4 rounded-md overflow-x-auto">
          <code className="text-sm font-code">{solution}</code>
        </pre>
      )}
    </div>
  );
}


export default function CodingPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Coding Challenges</h1>
        <p className="text-muted-foreground">
          Test your problem-solving skills with our coding challenges.
        </p>
      </div>
      <Card>
        <CardContent className="p-6">
          <Tabs defaultValue="easy" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="easy">Easy</TabsTrigger>
              <TabsTrigger value="medium">Medium</TabsTrigger>
              <TabsTrigger value="hard">Hard</TabsTrigger>
            </TabsList>
            <TabsContent value="easy" className="mt-6">
              <Accordion type="single" collapsible className="w-full">
                {codingChallenges.easy.map((challenge, index) => (
                  <AccordionItem value={`item-${index}`} key={index}>
                    <AccordionTrigger>{challenge.title}</AccordionTrigger>
                    <AccordionContent>
                      <p className="mb-4">{challenge.description}</p>
                      <Solution solution={challenge.solution} />
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </TabsContent>
            <TabsContent value="medium" className="mt-6">
              <Accordion type="single" collapsible className="w-full">
                {codingChallenges.medium.map((challenge, index) => (
                  <AccordionItem value={`item-${index}`} key={index}>
                    <AccordionTrigger>{challenge.title}</AccordionTrigger>
                    <AccordionContent>
                      <p className="mb-4">{challenge.description}</p>
                      <Solution solution={challenge.solution} />
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </TabsContent>
            <TabsContent value="hard" className="mt-6">
              <Accordion type="single" collapsible className="w-full">
                {codingChallenges.hard.map((challenge, index) => (
                  <AccordionItem value={`item-${index}`} key={index}>
                    <AccordionTrigger>{challenge.title}</AccordionTrigger>
                    <AccordionContent>
                      <p className="mb-4">{challenge.description}</p>
                      <Solution solution={challenge.solution} />
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
