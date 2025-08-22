"use client";

import * as React from "react";
import { mockTestQuestions } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { CheckCircle2, XCircle } from "lucide-react";

type UserAnswers = { [key: number]: string };

const TEST_DURATION = 300; // 5 minutes for the test

export default function MockTestPage() {
  const [testState, setTestState] = React.useState<"not-started" | "in-progress" | "finished">("not-started");
  const [currentQuestionIndex, setCurrentQuestionIndex] = React.useState(0);
  const [userAnswers, setUserAnswers] = React.useState<UserAnswers>({});
  const [timeLeft, setTimeLeft] = React.useState(TEST_DURATION);
  const [score, setScore] = React.useState(0);

  React.useEffect(() => {
    if (testState !== "in-progress") return;

    if (timeLeft <= 0) {
      finishTest();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prevTime) => prevTime - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [testState, timeLeft]);

  const startTest = () => {
    setTestState("in-progress");
    setTimeLeft(TEST_DURATION);
    setUserAnswers({});
    setCurrentQuestionIndex(0);
  };

  const handleAnswerChange = (value: string) => {
    setUserAnswers((prev) => ({ ...prev, [currentQuestionIndex]: value }));
  };
  
  const finishTest = () => {
    let correctAnswers = 0;
    mockTestQuestions.forEach((q, index) => {
      if (userAnswers[index] === q.answer) {
        correctAnswers++;
      }
    });
    setScore(correctAnswers);
    setTestState("finished");
  };

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds < 10 ? "0" : ""}${remainingSeconds}`;
  };

  if (testState === "not-started") {
    return (
      <div className="flex flex-col items-center justify-center h-full">
        <Card className="w-full max-w-lg">
          <CardHeader>
            <CardTitle className="text-2xl text-center">Mock Aptitude Test</CardTitle>
            <CardDescription className="text-center">
              This is a timed test covering Math, English, and Logical Reasoning.
              <br/>
              You will have {TEST_DURATION / 60} minutes to complete {mockTestQuestions.length} questions.
            </CardDescription>
          </CardHeader>
          <CardFooter>
            <Button className="w-full" onClick={startTest}>Start Test</Button>
          </CardFooter>
        </Card>
      </div>
    );
  }

  if (testState === "finished") {
    return (
        <div className="flex flex-col gap-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Test Results</h1>
                <p className="text-muted-foreground">You scored {score} out of {mockTestQuestions.length}.</p>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Review Your Answers</CardTitle>
                </CardHeader>
                <CardContent>
                    <Accordion type="single" collapsible className="w-full">
                        {mockTestQuestions.map((q, index) => {
                            const userAnswer = userAnswers[index];
                            const isCorrect = userAnswer === q.answer;
                            return (
                                <AccordionItem value={`item-${index}`} key={index}>
                                    <AccordionTrigger>
                                        <div className="flex items-center gap-4">
                                            {isCorrect ? <CheckCircle2 className="h-5 w-5 text-green-500"/> : <XCircle className="h-5 w-5 text-destructive"/>}
                                            <span className="text-left">{index + 1}. {q.question}</span>
                                        </div>
                                    </AccordionTrigger>
                                    <AccordionContent className="space-y-2">
                                        <p>Your answer: <span className={isCorrect ? "font-semibold text-green-600" : "font-semibold text-destructive"}>{userAnswer || "No answer"}</span></p>
                                        <p>Correct answer: <span className="font-semibold">{q.answer}</span></p>
                                        <p className="text-sm text-muted-foreground"><strong>Explanation:</strong> {q.explanation}</p>
                                    </AccordionContent>
                                </AccordionItem>
                            );
                        })}
                    </Accordion>
                </CardContent>
                <CardFooter>
                  <Button onClick={startTest}>Take Test Again</Button>
                </CardFooter>
            </Card>
        </div>
    );
  }

  const currentQuestion = mockTestQuestions[currentQuestionIndex];

  return (
    <div className="flex flex-col gap-6">
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>Question {currentQuestionIndex + 1}/{mockTestQuestions.length}</CardTitle>
            <div className="font-mono text-lg font-semibold rounded-md bg-muted px-3 py-1">{formatTime(timeLeft)}</div>
          </div>
          <Progress value={(currentQuestionIndex / mockTestQuestions.length) * 100} className="w-full" />
        </CardHeader>
        <CardContent className="space-y-6">
          <p className="text-lg font-medium">{currentQuestion.question}</p>
          <RadioGroup value={userAnswers[currentQuestionIndex]} onValueChange={handleAnswerChange}>
            {currentQuestion.options.map((option, index) => (
              <div key={index} className="flex items-center space-x-2">
                <RadioGroupItem value={option} id={`option-${index}`} />
                <Label htmlFor={`option-${index}`}>{option}</Label>
              </div>
            ))}
          </RadioGroup>
        </CardContent>
        <CardFooter className="flex justify-between">
          <Button
            variant="outline"
            onClick={() => setCurrentQuestionIndex(prev => prev - 1)}
            disabled={currentQuestionIndex === 0}
          >
            Previous
          </Button>
          {currentQuestionIndex < mockTestQuestions.length - 1 ? (
            <Button onClick={() => setCurrentQuestionIndex(prev => prev + 1)}>
              Next
            </Button>
          ) : (
            <Button onClick={finishTest}>Submit Test</Button>
          )}
        </CardFooter>
      </Card>
    </div>
  );
}
