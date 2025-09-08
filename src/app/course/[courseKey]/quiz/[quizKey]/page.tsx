import { Button } from "./../../../../../components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "./../../../../../components/ui/card";
import {  Clock, Play, BookOpen } from "lucide-react";


export default function QuizPage() {
  const totalQuestions = 10;
  const duration = 30; 

  return (
   <div className="h-screen relative">
  <div className="absolute top-[50vh] left-1/2 -translate-x-1/2 -translate-y-1/2">
    <Card className="lg:w-[60vw] w-[90vw] lg:p-10">

          <CardHeader className="text-start">
            <CardTitle className="lg:text-4xl text-2xl ">React Fundamentals Assessment</CardTitle>
            <p className="text-muted-foreground mt-2">
              Test your knowledge of React basics including components, props, state, and hooks.
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-2 gap-4 text-center">
              <div className="p-8 bg-primary/10 rounded-lg border-1 border-primary/20  ">
                <div className="flex items-center justify-center mb-2">
                  <BookOpen className="w-6 h-6 text-primary" />
                </div>
                <p className="text-sm text-muted-foreground">Questions</p>  
                <p className="text-xl">{totalQuestions}</p>
              </div>
              <div className="p-8 bg-primary/10 rounded-lg
               border-1 border-primary/20  ">
                <div className="flex items-center justify-center mb-2">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <p className="text-sm text-muted-foreground">Duration</p>
                <p className="text-xl">{duration} min</p>
              </div>
            </div>
            <div className="p-6 bg-primary/5 rounded-lg border border-primary/20">
              <h4 className="font-medium mb-2">Instructions:</h4>
              <ul className="lg:text-md text-sm text-muted-foreground space-y-1">
                <li>• All questions are displayed in a scrollable form</li>
                <li>• You can answer questions in any order</li>
                <li>• Submit when you've answered all questions</li>
                <li>• Passing score: 70%</li>
                <li>• Time limit: {duration} minutes</li>
              </ul>
            </div>
            <Button className="lg:w-[30vw] min-h-16 mx-auto w-full bg-primary hover:bg-primary/90 text-primary-foreground flex  justify-center">
              <Play className="w-5 h-5 " />
              Start Quiz
            </Button>
          </CardContent>
        </Card>
      
      </div>
    </div>
  );
}
