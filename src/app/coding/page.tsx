import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { codingChallenges } from "@/lib/data";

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
                    <AccordionContent>{challenge.description}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </TabsContent>
            <TabsContent value="medium" className="mt-6">
              <Accordion type="single" collapsible className="w-full">
                {codingChallenges.medium.map((challenge, index) => (
                  <AccordionItem value={`item-${index}`} key={index}>
                    <AccordionTrigger>{challenge.title}</AccordionTrigger>
                    <AccordionContent>{challenge.description}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </TabsContent>
            <TabsContent value="hard" className="mt-6">
              <Accordion type="single" collapsible className="w-full">
                {codingChallenges.hard.map((challenge, index) => (
                  <AccordionItem value={`item-${index}`} key={index}>
                    <AccordionTrigger>{challenge.title}</AccordionTrigger>
                    <AccordionContent>{challenge.description}</AccordionContent>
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
