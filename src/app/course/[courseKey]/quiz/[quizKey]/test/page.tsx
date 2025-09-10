"use client";

import { useState, useEffect } from "react";
import { Button } from "./../../../../../../components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "./../../../../../../components/ui/card";
import { Progress } from "./../../../../../../components/ui/progress";
import { Badge } from "./../../../../../../components/ui/badge";
import { RadioGroup, RadioGroupItem } from "./../../../../../../components/ui/radio-group";
import { Label } from "./../../../../../../components/ui/label";
import { ScrollArea } from "./../../../../../../components/ui/scroll-area";
import { ArrowLeft, Clock, Trophy } from "lucide-react";
import { useRouter } from "@/components/Router";

// Mock quiz data 
const mockQuiz = {
  id: 1,
  title: "React Fundamentals Assessment",
  description: "Test your knowledge of React basics including components, props, state, and hooks.",
  duration: 30, // minutes
  totalQuestions: 10,
  passingScore: 70,
  questions: [
    {
      id: 1,
      question: "What is the primary purpose of React?",
      options: [
        "To create server-side applications",
        "To build user interfaces",
        "To manage databases",
        "To handle network requests"
      ],
      correctAnswer: 1,
      explanation: "React is a JavaScript library primarily designed for building user interfaces, especially for web applications. It helps create interactive and dynamic UI components."
    },
    {
      id: 2,
      question: "Which of the following is the correct way to create a functional component in React?",
      options: [
        "function MyComponent() { return <div>Hello</div>; }",
        "const MyComponent = () => { return <div>Hello</div>; }",
        "Both A and B are correct",
        "class MyComponent extends Component { render() { return <div>Hello</div>; } }"
      ],
      correctAnswer: 2,
      explanation: "Both function declarations and arrow functions are valid ways to create functional components in React. Option D shows a class component, which is also valid but not a functional component."
    },
    {
      id: 3,
      question: "What is JSX?",
      options: [
        "A new programming language",
        "A syntax extension for JavaScript",
        "A database query language",
        "A CSS framework"
      ],
      correctAnswer: 1,
      explanation: "JSX (JavaScript XML) is a syntax extension for JavaScript that allows you to write HTML-like code within JavaScript. It makes writing React components more intuitive and readable."
    },
    {
      id: 4,
      question: "Which hook is used to manage state in functional components?",
      options: [
        "useEffect",
        "useState",
        "useContext",
        "useReducer"
      ],
      correctAnswer: 1,
      explanation: "useState is the primary hook used to add state to functional components. It returns an array with the current state value and a function to update it."
    },
    {
      id: 5,
      question: "What is the purpose of the useEffect hook?",
      options: [
        "To manage component state",
        "To handle side effects in functional components",
        "To create context providers",
        "To optimize component rendering"
      ],
      correctAnswer: 1,
      explanation: "useEffect is used to perform side effects in functional components, such as data fetching, setting up subscriptions, or manually changing the DOM."
    },
    {
      id: 6,
      question: "How do you pass data from parent to child component in React?",
      options: [
        "Through state",
        "Through props",
        "Through context",
        "Through refs"
      ],
      correctAnswer: 1,
      explanation: "Props (properties) are the primary way to pass data from parent components to child components in React. They are read-only and help maintain the unidirectional data flow."
    },
    {
      id: 7,
      question: "What is the virtual DOM?",
      options: [
        "A copy of the real DOM kept in memory",
        "A new browser API",
        "A CSS framework",
        "A database management system"
      ],
      correctAnswer: 0,
      explanation: "The virtual DOM is a JavaScript representation of the real DOM kept in memory. React uses it to optimize updates by comparing the virtual DOM with the real DOM and only updating what has changed."
    },
    {
      id: 8,
      question: "Which of the following is NOT a valid way to handle events in React?",
      options: [
        "onClick={() => handleClick()}",
        "onClick={handleClick}",
        "onclick=\"handleClick()\"",
        "onClick={(e) => handleClick(e)}"
      ],
      correctAnswer: 2,
      explanation: "In React, event handlers use camelCase (onClick) and accept functions, not strings. Option C uses lowercase 'onclick' and a string, which is HTML syntax, not React."
    },
    {
      id: 9,
      question: "What is the key prop used for in React lists?",
      options: [
        "To style list items",
        "To help React identify which items have changed",
        "To sort the list",
        "To filter the list"
      ],
      correctAnswer: 1,
      explanation: "The key prop helps React identify which items in a list have changed, been added, or removed. This enables React to efficiently update the DOM when the list changes."
    },
    {
      id: 10,
      question: "What happens when you call setState in a React component?",
      options: [
        "The component re-renders immediately",
        "The component re-renders asynchronously",
        "Nothing happens",
        "The component unmounts"
      ],
      correctAnswer: 1,
      explanation: "When setState is called, React schedules a re-render of the component. This happens asynchronously, meaning React may batch multiple setState calls for performance optimization."
    }
  ]
};


export default function QuizPage() {

  const { navigateTo } = useRouter();

  const [timeLeft, setTimeLeft] = useState(mockQuiz.duration * 60);
  const [answers, setAnswers] = useState<{ [key: number]: number }>({});

  // Timer effect
  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  const handleAnswerSelect = (questionId: number, answerIndex: number) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: answerIndex,
    }));
  };

  const answeredQuestions = Object.keys(answers).length;
  const allQuestionsAnswered = answeredQuestions === mockQuiz.questions.length;

  return (
    <div className="min-h-screen bg-background overflow-y-hidden">
      {/* Header */}
      <div className="border-b border-border  ">
        <div className="max-w-4xl mx-auto p-3 mt-8 lg:mt-0">
          <div className="flex justify-between items-center mb-4 ">
              
               <Button
              variant="ghost"
              onClick={() => navigateTo("course-detail")}
              className=""
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Course
            </Button>

            <div className="flex items-center gap-4  ">
              <Badge variant="outline" className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                {formatTime(timeLeft)}
              </Badge>

              <Badge variant="secondary">
                {answeredQuestions} / {mockQuiz.questions.length} answered
              </Badge>
            </div>
          </div>

          <div>
            <h1 className="text-2xl  text-foreground mb-3">{mockQuiz.title}</h1>
            <Progress
              value={(answeredQuestions / mockQuiz.questions.length) * 100}
              className="h-2"
            />
          </div>
        </div>
      </div>

      {/* Quiz Content */}
      <div className="max-w-4xl mx-auto p-14 lg:pb-18  ">
        <ScrollArea className="h-[calc(100vh-200px)]">
          <div className="space-y-6 pb-6">
            {mockQuiz.questions.map((question, index) => (
              <Card key={question.id}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <Badge variant="outline">{index + 1}</Badge>
                    {question.question}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <RadioGroup
                    value={answers[question.id]?.toString() || ""}
                    onValueChange={(value) =>
                      handleAnswerSelect(question.id, parseInt(value))
                    }
                    className="space-y-3"
                  >
                    {question.options.map((option, optionIndex) => (
                      <div
                        key={optionIndex}
                        className="flex items-start space-x-3 p-3 rounded-lg border hover:bg-muted/50 cursor-pointer"
                      >
                        <RadioGroupItem
                          value={optionIndex.toString()}
                          id={`q${question.id}-option-${optionIndex}`}
                          className="mt-1"
                        />
                        <Label
                          htmlFor={`q${question.id}-option-${optionIndex}`}
                          className="flex-1 cursor-pointer leading-relaxed"
                        >
                          {option}
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                </CardContent>
              </Card>
            ))}

            {/* Submit Button */}
            <Card className=" border-primary/20 bg-primary/10 flex flex-col justify-center items-center">
              <CardContent className="pt-2  flex flex-col justify-center items-center">
                <div className="text-center space-y-4">
                  <div>
                    <h3 className="text-lg text-foreground mb-1">
                      Ready to Submit?
                    </h3>
                    <p className="text-muted-foreground">
                      You have answered {answeredQuestions} out of{" "}
                      {mockQuiz.questions.length} questions.
                    </p>
                  </div>

                  <Button
                    disabled={!allQuestionsAnswered}
                    className="bg-primary  hover:bg-primary/90  text-primary-foreground ml-16"

                  >
                    <Trophy className="w-5 h-5 mr-2" />
                    Submit Quiz
                  </Button>

                  {!allQuestionsAnswered && (
                    <p className="text-sm text-muted-foreground">
                      Please answer all questions before submitting.
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}
