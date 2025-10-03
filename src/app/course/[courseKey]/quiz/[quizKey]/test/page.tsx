"use client";

import { useState, useEffect, useContext } from "react";
import { Button } from "./../../../../../../components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "./../../../../../../components/ui/card";
import { Progress } from "./../../../../../../components/ui/progress";
import { Badge } from "./../../../../../../components/ui/badge";
import { Label } from "./../../../../../../components/ui/label";
import { CheckCheck, ChevronRight, Clock, FileQuestionMark, Trophy, X } from "lucide-react";
import { RadioInput } from "@/components/ui/radio";
import { Markdown } from "@/components/ui/markdown";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import axios from "axios";
import { toast } from "react-toastify";
import { cn } from "@/components/ui/utils";
import { Loader } from "@/components/ui/loader";
import CourseContext from "@/contexts/courseContext";
import QuizContext from "@/contexts/quizContext";



export default function QuizPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pageTab = searchParams.get('tab');
  const pathname = usePathname();

  const [tab, setTab] = useState('');
  useEffect(() => {
    if (pageTab)
      setTab(pageTab)
  }, [pageTab]);

  // quiz context
  const { quizData } = useContext(QuizContext)!;
  // course context
  const { handleCourseNavigation, setCourseMap, setProgress } = useContext(CourseContext)!;

  const [questions, setQuestions] = useState<Record<string, any> | null>(null);
  const [timeLeft, setTimeLeft] = useState(0);
  const [answers, setAnswers] = useState<Record<string, any>[]>([]);
  const [report, setReport] = useState<Record<string, any> | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (tab && ((!isSubmitted && tab !== 'attempt') || (isSubmitted && tab !== 'result')))
      router.push(`/course/${quizData?.parentKey}/quiz/${quizData?.quizKey}`);
  }, [tab]);

  // update states
  useEffect(() => {
    if (!quizData || tab !== 'attempt') return;
    setQuestions(quizData.questions);
    setTimeLeft(quizData.completionTime);
  }, [tab]);

  // suffle the questions and options
  useEffect(() => {
    if (!quizData || tab !== 'attempt') return;
    let shuffledQuestions = quizData.questions.map((q: any) => ({
      ...q,
      options: q.options.sort(() => Math.random() - 0.5)
    })).sort(() => Math.random() - 0.5);
    setQuestions(shuffledQuestions);
  }, [quizData, tab]);

  // submit state
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Timer effect
  useEffect(() => {
    if (!quizData || tab !== 'attempt' || isSubmitting) return;

    if (timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [timeLeft, isSubmitting]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  // answer selector
  const handleAnswerSelect = (questionId: number, optionId: number) => {
    let answersList = answers;
    const existedAnswerIndex = answersList.findIndex((e: any) => e.questionId === questionId);
    if (existedAnswerIndex === -1) {
      answersList.push({
        questionId,
        optionId
      })
    } else {
      answersList[existedAnswerIndex] = {
        questionId,
        optionId
      }
    }

    setAnswers(answersList);
  };

  // track for focus change times
  const [focusChangeTimes, setFocusChangeTimes] = useState(0);
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (tab !== 'attempt') return;
      setFocusChangeTimes(prev => prev + 1);
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);


  // track answer progress
  const answeredQuestions = Object.keys(answers).length;
  const allQuestionsAnswered = answeredQuestions === questions?.length;

  // handle submit quiz

  const handleSubmit = async () => {
    if (!quizData || !questions) return;
    try {
      setIsSubmitting(true);
      const payLoad = {
        quizKey: quizData.quizKey,
        courseId: quizData.parentId,
        attempt: {
          answers,
          timeTaken: (quizData.completionTime - timeLeft),
          attemptDate: Date.now(),
          focusChangeTimes
        }
      }
      await axios.post('/api/content/quiz/check-answer?checkFor=course', payLoad)
        .then((res) => {
          const data = res.data.data;
          const results = data.result;
          setReport(data);
          setProgress(data.progress);
          // update the course if passed
          if (data.isPassed) {
            setCourseMap(data.courseMap);
          }
          // update the questions object with solutions
          let questionsObject = questions;
          questionsObject = questionsObject.map((q: any) => {
            const result = results.find((sol: any) => sol.questionId === q.id);
            return ({
              ...q,
              result
            })
          });
          setQuestions(questionsObject);
          setIsSubmitted(true);
          // change tab to result
          router.replace(`${pathname}?tab=result`);
          setTab('result');
        });
    } catch (error) {
      toast.error("Failed to submit answers");
    }
    setIsSubmitting(false);
  };

  // retake handler
  const handleRetake = () => {
    if (!quizData || !questions) return;
    // cahnge tab
    router.replace(`${pathname}?tab=attempt`);
    setIsSubmitted(false);
    setIsSubmitting(false);
    setTab('attempt');
    // reset all states
    setReport(null);
    setAnswers([]);
    setFocusChangeTimes(0);
    setTimeLeft(quizData.completionTime);
    setQuestions(quizData.questions);
  }

  return (

    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className=" sticky top-[62px] z-10 bg-background border-b border-border">
        <div className="max-w-4xl mx-auto p-3 mt-8 lg:mt-0">
          <div className="lg:flex justify-between mb-2">
            <h1 className="text-2xl text-foreground mb-3">{quizData?.title}</h1>
            {(tab === 'attempt') &&
              <div className="flex items-center gap-4 mb-4">
                <Badge variant="outline" className="flex items-center gap-2 text-md">
                  <Clock className="w-7 h-7" />
                  {formatTime(timeLeft)}
                </Badge>
                <Badge variant="secondary" className="text-md">
                  {answers.length} / {questions?.length} answered
                </Badge>
              </div>
            }
            {(tab === 'result' && report) &&
              <div className="flex items-center gap-4 mb-4">
                <Badge className="text-md" variant={'outline'}>
                  Status: <span className={report.isPassed ? "text-green-400" : "text-red-400"}>{report.isPassed ? "Passed" : "Failed"}</span>
                </Badge>
                <Badge variant="secondary" className="text-md">
                  Marks: {report.score}
                </Badge>
              </div>
            }
          </div>
          {tab === 'attempt' &&
            <Progress
              value={(answers.length / questions?.length) * 100}
              className="h-2 mb-2"
            />
          }
          {(tab === 'result' && report) &&
            <div className="flex items-center gap-2 justify-between">
              <div className="text-green-400">
                {report.correctCount} corrects
              </div>
              {report.isPassed
                ?
                <Button variant="outline" onClick={() => handleCourseNavigation('next')}>
                  Next
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
                :
                <Button onClick={handleRetake}>
                  <FileQuestionMark className="w-4 h-4 ml-1" />
                  Retake
                </Button>
              }
            </div>
          }
        </div>
      </div>

      {/* Quiz Content */}
      <div className="max-w-4xl mx-auto p-6 ">
        <div className="space-y-6 pb-6">
          {questions?.map((question: Record<string, any>, index: number) => (
            <Card key={question.id}>
              <CardHeader>
                {/* Check badge */}
                {question?.result &&
                  <Badge variant={'outline'} className={cn("flex items-center gap-2 mb-2", question.result.isAnswerCorrect ? "text-green-400" : "text-red-400")}>
                    {question.result.isAnswerCorrect ? <CheckCheck size={15} /> : <X size={15} />}
                    <span>{question.result.isAnswerCorrect ? "Correct" : "Incorrect"}</span>
                  </Badge>
                }
                {/* Question title */}
                <CardTitle className="flex items-start gap-3 text-lg font-semibold">
                  <Badge variant="outline" className="text-lg">{index + 1}</Badge>
                  <div>
                    <Markdown text={question.question} />
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {question.options.map((option: Record<string, any>, optionIndex: number) => (
                    <label key={option.id} htmlFor={`q${question.id}-option-${option.id}`} className="flex items-start space-x-3 p-3 rounded-lg border hover:bg-muted/50 cursor-pointer" >
                      <RadioInput
                        id={`q${question.id}-option-${option.id}`}
                        name={`q${question.id}`}
                        value={option.id}
                        onChange={e => handleAnswerSelect(question.id, Number(e.target.value))}
                        disabled={tab !== 'attempt' || isSubmitting}
                        checked={question?.result?.optionId === option.id || answers.find((e: any) => e.questionId === question.id)?.optionId === option.id}
                      />
                      <Label
                        htmlFor={`q${question.id}-option-${option.id}`}
                        className="flex-1 cursor-pointer leading-relaxed mb-0"
                      >
                        <div>
                          <Markdown text={option.value} />
                        </div>
                      </Label>
                    </label>
                  ))}
                </div>
                {/* Explaination box  */}
                {question?.result?.isAnswerCorrect &&
                  <div className="p-3 mt-6 border-1 border-green-500 rounded-lg">
                    <h5 className="text-sm mb-3 text-green-300">Explaination</h5>
                    <div className="whitespace-pre-wrap wrap-break-word">
                      <Markdown text={question?.result?.explaination} />
                    </div>
                  </div>
                }
              </CardContent>
            </Card>
          ))}

          {/* Submit Button */}
          {(quizData && tab === 'attempt') &&
            <Card className="border-primary/20 bg-primary/10 mb-4 flex flex-col justify-center items-center">
              <CardContent className="pt-2">
                <div className="text-center space-y-4  flex flex-col justify-center items-center">
                  <div>
                    <h3 className="text-lg text-foreground mb-1">
                      Ready to Submit?
                    </h3>
                    <p className="text-muted-foreground">
                      You have answered {answers.length} out of{" "}
                      {questions?.length} questions.
                    </p>
                  </div>
                  <Button
                    disabled={!allQuestionsAnswered || isSubmitting}
                    className="bg-primary hover:bg-primary/90 text-primary-foreground "
                    onClick={handleSubmit}
                  >
                    {isSubmitting ? <Loader /> : <Trophy className="w-5 h-5 mr-2" />}
                    {isSubmitting ? "Evaluating answers..." : "Submit Answers"}
                  </Button>
                  {!allQuestionsAnswered && (
                    <p className="text-sm text-muted-foreground">
                      Please answer all questions before submitting.
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          }
        </div>
      </div>
    </div>

  );
}
