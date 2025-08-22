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

const TEST_DURATION_PER_QUESTION = 30; // 30 seconds per question

export default function MockTestPage() {
  const [testState, setTestState] = React.useState<"not-started" | "in-progress" | "finished">("not-started");
  const [currentQuestionIndex, setCurrentQuestionIndex] = React.useState(0);
  const [userAnswers, setUserAnswers] = React.useState<UserAnswers>({});
  const [timeLeft, setTimeLeft] = React.useState(0);
  const [score, setScore] = React.useState(0);
  const totalDuration = React.useMemo(() => mockTestQuestions.length * TEST_DURATION_PER_QUESTION, []);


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
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [testState, timeLeft]);

  const startTest = () => {
    setTestState("in-progress");
    setTimeLeft(totalDuration);
    setUserAnswers({});
    setCurrentQuestionIndex(0);
    setScore(0);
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
              You will have {Math.floor(totalDuration / 60)} minutes to complete {mockTestQuestions.length} questions.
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
                                        <div className="flex items-center gap-4 text-left">
                                            {isCorrect ? <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0"/> : <XCircle className="h-5 w-5 text-destructive flex-shrink-0"/>}
                                            <span>{index + 1}. {q.question}</span>
                                        </div>
                                    </AccordionTrigger>
                                    <AccordionContent className="space-y-2 pl-11">
                                        <p>Your answer: <span className={isCorrect ? "font-semibold text-green-600" : "font-semibold text-destructive"}>{userAnswer || "No answer"}</span></p>
                                        {!isCorrect && <p>Correct answer: <span className="font-semibold">{q.answer}</span></p>}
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
          <div className="flex justify-between items-center mb-2">
            <CardTitle>Question {currentQuestionIndex + 1}/{mockTestQuestions.length}</CardTitle>
            <div className="font-mono text-lg font-semibold rounded-md bg-muted px-3 py-1">{formatTime(timeLeft)}</div>
          </div>
          <CardDescription>Category: {currentQuestion.category}</CardDescription>
          <Progress value={((currentQuestionIndex + 1) / mockTestQuestions.length) * 100} className="w-full mt-2" />
        </CardHeader>
        <CardContent className="space-y-6">
          <p className="text-lg font-medium">{currentQuestion.question}</p>
          <RadioGroup value={userAnswers[currentQuestionIndex]} onValueChange={handleAnswerChange} className="gap-4">
            {currentQuestion.options.map((option, index) => (
              <div key={index} className="flex items-center space-x-3">
                <RadioGroupItem value={option} id={`option-${index}`} />
                <Label htmlFor={`option-${index}`} className="text-base font-normal">{option}</Label>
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
