"use client";

import * as React from "react";
import { mockTests } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { CheckCircle2, XCircle, ArrowLeft } from "lucide-react";

type UserAnswers = { [key: number]: string };
type Test = {
  name: string;
  questions: any[];
}

const TEST_DURATION_PER_QUESTION = 30; // 30 seconds per question

export default function MockTestPage() {
  const [selectedTest, setSelectedTest] = React.useState<Test | null>(null);
  const [testState, setTestState] = React.useState<"selection" | "not-started" | "in-progress" | "finished">("selection");
  const [currentQuestionIndex, setCurrentQuestionIndex] = React.useState(0);
  const [userAnswers, setUserAnswers] = React.useState<UserAnswers>({});
  const [timeLeft, setTimeLeft] = React.useState(0);
  const [score, setScore] = React.useState(0);
  
  const totalDuration = React.useMemo(() => {
    if (!selectedTest) return 0;
    return selectedTest.questions.length * TEST_DURATION_PER_QUESTION;
  }, [selectedTest]);
  
  const mockTestQuestions = selectedTest?.questions || [];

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

  const selectTest = (test: Test) => {
    setSelectedTest(test);
    setTestState("not-started");
  };

  const startTest = () => {
    if (!selectedTest) return;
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

  const goBackToSelection = () => {
    setSelectedTest(null);
    setTestState("selection");
  }

  if (testState === "selection") {
    return (
      <div className="flex flex-col gap-8">
        <div>
            <h1 className="text-3xl font-bold tracking-tight">Mock Aptitude Tests</h1>
            <p className="text-muted-foreground">Select a test to begin.</p>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {mockTests.map((test, index) => (
            <Card key={index} className="flex flex-col">
              <CardHeader>
                <CardTitle>{test.name}</CardTitle>
                <CardDescription>{test.questions.length} Questions</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow"></CardContent>
              <CardFooter>
                <Button className="w-full" onClick={() => selectTest(test)}>Start Test</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (testState === "not-started" && selectedTest) {
    return (
      <div className="flex flex-col items-center justify-center h-full">
        <Card className="w-full max-w-lg">
          <CardHeader>
            <CardTitle className="text-2xl text-center">{selectedTest.name}</CardTitle>
            <CardDescription className="text-center">
              This is a timed test covering Math, English, and Logical Reasoning.
              <br/>
              You will have {Math.floor(totalDuration / 60)} minutes to complete {selectedTest.questions.length} questions.
            </CardDescription>
          </CardHeader>
          <CardFooter className="flex flex-col gap-4">
            <Button className="w-full" onClick={startTest}>Start Test</Button>
            <Button variant="outline" className="w-full" onClick={goBackToSelection}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Test Selection
            </Button>
          </CardFooter>
        </Card>
      </div>
    );
  }

  if (testState === "finished") {
    return (
        <div className="flex flex-col gap-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Test Results for {selectedTest?.name}</h1>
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
                <CardFooter className="flex flex-col sm:flex-row gap-4">
                  <Button onClick={startTest}>Take Test Again</Button>
                  <Button variant="outline" onClick={goBackToSelection}>Back to Test Selection</Button>
                </CardFooter>
            </Card>
        </div>
    );
  }

  const currentQuestion = mockTestQuestions[currentQuestionIndex];
  if (!currentQuestion) return null;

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
