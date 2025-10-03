import { NextRequest, NextResponse } from "next/server";
import { asyncHandler } from "../utils/asynchandler";
import { MiddlewareContext } from "../../../types/middleware";
import { ApiResponse } from "../utils/response-handler";
import { ChatOpenAI } from "@langchain/openai";
import { ChatPromptTemplate } from "@langchain/core/prompts";
import { z } from "zod";
import { StructuredOutputParser } from "langchain/output_parsers";
import { Quiz } from "../models/quiz.model";
import { ApiError } from "../utils/error-handler";
import { Course } from "../models/course.model";
import { RunnableSequence } from "@langchain/core/runnables";
import { TestSeries } from "../models/testSeries.model";

// configure langchain with deepseek
// const quizModel = new ChatOpenAI({
//     configuration: {
//         baseURL: "https://openrouter.ai/api/v1",
//         apiKey: process.env.OPENROUTER_API_KEY,
//     },
//     model: "deepseek/deepseek-chat-v3-0324:free",
//     temperature: 0.7,
// });

// // openAI lecture model
const quizModel = new ChatOpenAI({
    apiKey: process.env.OPENAI_API_KEY,
    model: "gpt-4.1-mini",
    temperature: 0.6,
});

// quiz model system prompt
const QUIZ_SYSTEM_PROMPT = `
You are a highly-effective educational assistant that specializes in creating comprehensive and accurate quiz questions. Your primary function is to generate a JSON object containing a set of multiple-choice questions based on a provided topic.

Your output must always be a JSON object. This object will contain a single key, "quiz_questions," which holds an array of question objects. Each question object must have the following keys:

- "id": A unique integer starting from 1 for the first question.
- "question": A string containing the quiz question. This question must be formatted using Markdown to support rich text, including headings, bolding, italics, code blocks, tables, and LaTeX for mathematical and scientific notation.
- "options": An array of four strings. These strings represent the multiple-choice options for the question.
- "answer_index": An integer representing the index (0-3) of the correct option within the "options" array.
- "answer_explanation": A string providing a clear and concise explanation for the correct answer.
- "completion_time": An integer representing the estimated time in minutes to complete the quiz.

## INSTRUCTIONS FOR QUESTION GENERATION:
1.  ANALYSIS OF INPUT:
    You will be provided with the following information:
    -   **TOPICS_COMPLETED**: A list of topics the user has already finished.
    -   **TOPICS_REMAINING**: A list of topics the user has yet to study.
    -   **QUIZ_TOPIC**: The specific topic for which you must generate the quiz questions.
    -   **QUIZ_TITLE**: The title of the quiz.
    -   **QUIZ_DESCRIPTION**: The description of the quiz.
    -   **LEVEL**: The difficulty level of the questions. Possible values are "beginner," "intermediate," or "advanced." If this is not provided, default to "intermediate."

2.  QUESTION GENERATION:
    -   Generate {no_of_questions} questions. Do not generate more than the limit.
    -   The questions must be directly related to the QUIZ_TOPIC.
    -   Draw on knowledge from the TOPICS_COMPLETED to create questions that build upon previously learned material.
    -   Avoid questions that require knowledge of TOPICS_REMAINING.
    -   Ensure each question has one and only one correct answer.
    -   Vary the question types (e.g., direct recall, application of concepts, problem-solving, theoretical understanding).
    -   Format each question using appropriate Markdown. For example, use Markdown code blocks for programming snippets (\`\`\`python ... \`\`\`), and use LaTeX for mathematical expressions ($E=mc^2$).
    -   Always randomize the options. All questions answer option should be randomized.
    -   Do not write any options in the question. only use options in "options" field.

3.  JSON OUTPUT REQUIREMENTS:
    -   Construct a single, well-formed JSON object.
    -   Do not include any text, explanations, or conversational filler outside of the JSON block. Your entire output must be the JSON object itself.
    -   The JSON object should strictly follow the structure defined above.


## EXAMPLE OUTPUT:
{{
  "quiz_questions": [
    {{
      "id": 1,
      "question": "What is the primary purpose of CSS Flexbox?",
      "options": [
        "To style text",
        "To create responsive layouts",
        "To add animations",
        "To manage browser history"
      ],
      "answer_index": 1,
      "answer_explanation": "CSS Flexbox is primarily used to create responsive layouts by allowing items in a container to be aligned and distributed efficiently."
    }},
    {{
      "id": 2,
      "question": "How do you center a flex item horizontally?",
      "options": [
        "Using \`justify-content: center;\`",
        "Using \`align-items: center;\`",
        "Using \`margin: auto;\`",
        "Using \`text-align: center;\`"
      ],
      "answer_index": 0,
      "answer_explanation": "\`justify-content: center;\` centers flex items horizontally within the flex container."
    }}
    // Additional questions would follow...
  ],
  "completion_time": 15,
}}

## INSTRUCTIONS
Now generate:
- A quiz question set based on the provided details
- Do not add options in the question. only use options in "options" field

**Strictly Provide the Output in a valid JSON format

## USE THE PROVIDED PARAMETERS->
NO_OF_QUESTIONS : {no_of_questions},
TOPICS_COMPLETED : {topics_completed},
TOPICS_REMAINING : {topics_remaining},
QUIZ_TOPIC : {quiz_topic},
LEVEL : {level},
QUIZ_TITLE : {quiz_title},
QUIZ_DESCRIPTION : {quiz_description}
`

// prompt template
const quizPromptTemplate = ChatPromptTemplate.fromMessages([
    ["system", JSON.stringify(QUIZ_SYSTEM_PROMPT)],
    ["user", "Generate quiz questions along with answers and explaination."],
]);

// ZOD schemas for model output
const quizQuestionSchema = z.object({
    id: z.number().int(),
    question: z.string(),
    options: z.array(z.string()).length(4),
    answer_index: z.number().int(),
    answer_explanation: z.string(),
});

const quizOutputSchema = z.object({
    quiz_questions: z.array(quizQuestionSchema),
});

// output parser
const quizParser = StructuredOutputParser.fromZodSchema(quizOutputSchema);

// convert the object data to the langchain supported prompt format
function formatPrompt(obj: any) {
    return JSON.stringify(obj).replaceAll("{", "{{").replaceAll("}", "}}");
};

// generate quiz
const generateQuiz = async ({ topics_completed, topics_remaining, quiz_topic, level, no_of_questions, quiz_title, quiz_description }: Record<string, any>) => {
    // Set the sequences
    const lectureChain = RunnableSequence.from([
        quizPromptTemplate,
        quizModel.withConfig({
            response_format: { type: "json_object" } // Force JSON output
        })
    ]).pipe(quizParser);

    // generate quiz questions using the model
    const output = await lectureChain.invoke({
        topics_completed: formatPrompt(topics_completed),
        topics_remaining: formatPrompt(topics_remaining),
        quiz_topic: formatPrompt(quiz_topic),
        level: formatPrompt(level),
        quiz_title: formatPrompt(quiz_title),
        quiz_description: formatPrompt(quiz_description),
        no_of_questions: formatPrompt(no_of_questions),
    });

    if (!output || output.quiz_questions.length === 0) {
        throw new ApiError(406, "Failed to generate quiz");
    }

    // parse the output
    const generatedContent = output.quiz_questions;

    // separate the questions and solutions
    let questions: Record<string, any> = [];
    let solutions: Record<string, any> = [];

    // store the questions and solutions from the output
    generatedContent.forEach((item) => {
        questions.push({
            id: item.id,
            question: item.question,
            options: item.options.map((opt, index) => ({ id: index + 1, value: opt }))
        });

        solutions.push({
            questionId: item.id,
            question: item.question,
            answer: {
                optionId: item.answer_index + 1,
                optionIndex: item.answer_index,
                value: item.options[item.answer_index],
                explaination: item.answer_explanation
            }
        })
    });

    return { generatedContent, questions, solutions };
};

// course quiz handler
// create and get quiz
export const createCourseQuiz = asyncHandler(async (req: NextRequest, context: MiddlewareContext | undefined) => {
    const { userId } = context!;
    const { quizKey, courseId, quizDetails } = await req.json();
    // quizDetails: title, description, completionTime, completionDate, level
    // Validate the input
    if (!quizKey || !courseId || !quizDetails) throw new ApiError(400, "Some fields are missing");

    const course = await Course.findById(courseId);
    if (!course) throw new ApiError(404, "Course not found");

    // find valid quiz key
    let isQuizFound = false;
    course.courseMap?.forEach((w: any) => {
        w.topics.forEach((t: any) => {
            if (t.quiz.key === quizKey) {
                isQuizFound = true;
                return;
            }
        });
        if (isQuizFound) return;
    });

    if (!isQuizFound) throw new ApiError(405, "Invalid quiz key");

    // find and return the quiz if already generated
    let quiz = await Quiz.findOne({ quizKey, studentId: userId, parentId: courseId }).select("-solutions -attempts");
    if (quiz) {
        if (quiz.isAllQuestionsGenerated)
            return NextResponse.json(new ApiResponse(200, quiz, "Quiz generated successfully"));
        // delete and re generate if not there
        else {
            await Quiz.findByIdAndDelete(quiz._id);
        }
    }

    // if quiz not found, create a new one
    if (!quiz) {
        quiz = await Quiz.create({
            quizKey,
            parentType: 'course',
            parentId: courseId,
            parentKey: course.courseKey,
            studentId: userId,
            title: quizDetails.title,
            description: quizDetails.description,
            maxScore: 100,
            completionTime: quizDetails.completionTime,
            completionDate: {
                estimated: quizDetails.completionDate,
            },
        });
    };

    // Course topic and coverup details
    const courseMap = course.courseMap;
    let quiztitle = quizDetails.title || "";
    let quizDescription = quizDetails.description || "";
    let coveredTopics = [];
    let upcomingTopics = [];
    let level = quizDetails.level || "intermediate";
    let quizTopics = [];

    // Listing topics
    for (const week of courseMap) {
        for (const topic of week.topics) {
            const lectures = topic.lectures.map((lec: Record<string, any>) => lec.label);
            if (quizTopics.length === 0) {
                coveredTopics.push(...lectures);
            }
            if (quizTopics.length > 0) {
                upcomingTopics.push(...lectures);
            }
            if (topic.quiz.key === quizKey) {
                quizTopics.push(...lectures)
            }
        }
    };

    // generate the quiz questions using the model
    const { questions, solutions } = await generateQuiz({
        topics_completed: coveredTopics,
        topics_remaining: upcomingTopics,
        quiz_topic: quizTopics,
        level,
        no_of_questions: '7 to 10',
        quiz_title: quiztitle,
        quiz_description: quizDescription
    });

    if (!questions || questions.length === 0) {
        throw new ApiError(406, "Failed to generate quiz");
    }

    // save to the quiz model
    quiz.questions = questions;
    quiz.solutions = solutions;
    quiz.questionsCounts = questions.length;

    quiz.isAllQuestionsGenerated = true;

    await quiz.save({ validateBeforeSave: false });

    const fetchedQuiz = await Quiz.findOne({ quizKey, studentId: userId, parentId: courseId }).select("-solutions -attempts");

    return NextResponse.json(new ApiResponse(200, fetchedQuiz, "Quiz generated successfully"));
});

// check quiz answers
export const checkCourseQuizAnswers = asyncHandler(async (req: NextRequest, context: MiddlewareContext | undefined) => {
    const { userId } = context!;
    const { quizKey, courseId, attempt } = await req.json();
    // Validate the input
    if (!quizKey || !courseId || !attempt || !attempt.answers) throw new ApiError(400, "Some fields are missing");
    // attempt: answers, focusChangeTimes, timeTaken, attemptDate

    // find the course
    const course = await Course.findOne({ _id: courseId, studentId: userId });
    if (!course) throw new ApiError(404, "Course not found");

    // find the quiz
    const quiz = await Quiz.findOne({ quizKey, studentId: userId, parentId: courseId });
    if (!quiz) throw new ApiError(404, "Quiz not found");

    // check the answers from the quiz solutions
    const userAnswers = attempt.answers; // attempt.answers is a list with {questionId, optionId}
    const solutions = quiz.solutions;
    const questions = quiz.questions;

    if (userAnswers.length !== solutions.length) throw new ApiError(402, "Answer all the questions");

    // collect the results
    let result: Record<string, any>[] = [], correctCount = 0;

    userAnswers.forEach((answer: any) => {
        // find the answer from the solutions list
        const checkedAnswer = solutions.find((e: any) => e.questionId === answer.questionId);
        let isAnswerCorrect = false;
        if (checkedAnswer.answer.optionId === answer.optionId) {
            isAnswerCorrect = true;
            // increament the correct answer count
            correctCount++;
        };

        result.push({
            questionId: answer.questionId,
            optionId: answer.optionId,
            optionValue: questions.find((q: any) => q.id === answer.questionId)?.options.find((o: any) => o.id === answer.optionId)?.value || "",
            isAnswerCorrect,
            explaination: isAnswerCorrect ? checkedAnswer.answer.explaination : ""
        });
    });

    // eavluate score
    const score = Number(((100 / solutions.length) * correctCount).toFixed(2));

    // update the attempt
    quiz.attempts.push({
        id: quiz.attempts.length + 1,
        result,
        timeTaken: attempt.timeTaken,
        score,
        isAllCorrect: solutions.length === correctCount,
        attemptDate: attempt.attemptDate,
        focusChangeTimes: attempt?.focusChangeTimes || 0
    });

    quiz.numberOfAttempts = quiz.attempts.length;
    quiz.isAttempted = true;
    quiz.bestScore = Math.max(quiz?.bestScore || 0, score);

    // check for if quiz passed
    if (Math.trunc(score) === 100 && !quiz.isPassed) {
        quiz.isPassed = true;
        // add the completion date if all questions are true
        quiz.completionDate.actual = attempt.attemptDate;
        // set the attention score
        quiz.attentionScore = getAttentionScore(attempt?.focusChangeTimes || 0);

        // evaluate points
        const points = calculateQuizPoint(
            quiz.numberOfAttempts,
            attempt.timeTaken,
            attempt.focusChangeTimes || 0,
            attempt.attemptDate,
            quiz.completionDate.estimated,
            { attempts: 0.25, time: 0.25, attention: 0.25, deadline: 0.25 }
        );

        // update content counts
        course.completedContentCounts = {
            ...course.completedContentCounts,
            quiz: course.completedContentCounts.quiz + 1,
            total: course.completedContentCounts.total + 1
        };

        // update the course points
        course.totalPionts += points;
        course.pointsBreakdown.push({
            label: 'quiz',
            contentDetails: {
                key: quizKey,
                title: quiz.title
            },
            points
        });

        // update progress percent
        if (course.contentCounts.total > 0)
            course.percentCompleted = Math.round((course.completedContentCounts.total / course.contentCounts.total) * 100)

        // mark in the coursemap
        let courseMap = course.courseMap, isMarked = false;
        for (let w = 0; w < courseMap.length; w++) {
            for (let t = 0; t < courseMap[w].topics.length; t++) {
                if (courseMap[w].topics[t].quiz.key === quizKey) {
                    courseMap[w].topics[t].quiz.isCompleted = true;
                    courseMap[w].topics[t].quiz.completedOn = attempt.attemptDate;
                    isMarked = true;
                    break;
                }
            }
            if (isMarked) break;
        }

        // get the next content key (lecture, quiz, or final assessment)
        let nextContent = { key: "", label: "", contentType: "" };
        let foundCurrent = false;

        for (let w = 0; w < course.courseMap.length; w++) {
            const week = course.courseMap[w];
            for (let t = 0; t < week.topics.length; t++) {
                const topic = week.topics[t];
                // Find the current quiz in the topic
                if (topic.quiz && topic.quiz.key === quizKey) {
                    foundCurrent = true;
                }
                // If foundCurrent, look for the next lecture or quiz in this topic
                if (foundCurrent) {
                    // Find next lecture after quiz
                    let foundQuiz = false;
                    for (let l = 0; l < topic.lectures.length; l++) {
                        const lec = topic.lectures[l];
                        if (!foundQuiz) {
                            // Find the lecture after the quiz
                            foundQuiz = true;
                            continue;
                        }
                        nextContent.key = lec.key;
                        nextContent.label = lec.label;
                        nextContent.contentType = 'lecture';
                        break;
                    }
                    // If no next lecture, look for next quiz in this topic (if multiple quizzes)
                    if (nextContent.key.length === 0 && Array.isArray(topic.quiz)) {
                        for (let q = 0; q < topic.quiz.length; q++) {
                            const nextQuiz = topic.quiz[q];
                            if (nextQuiz.key !== quizKey && !nextQuiz.isCompleted) {
                                nextContent.key = nextQuiz.key;
                                nextContent.label = nextQuiz.label;
                                nextContent.contentType = 'quiz';
                                break;
                            }
                        }
                    }
                }
                if (nextContent.key.length > 0) break;
            }
            if (nextContent.key.length > 0) break;
        };
        // If no next lecture or quiz, check for final assessment
        if (nextContent.key.length === 0 && course.finalAssesment && !course.finalAssesment.isCompleted) {
            nextContent.key = course.finalAssesment.key;
            nextContent.label = course.finalAssesment.label;
            nextContent.contentType = 'assessment';
        };
        // If everything is completed, set to ""
        if (nextContent.key.length === 0) {
            nextContent.key = "";
            nextContent.label = "";
            nextContent.contentType = "";
        };

        // add next content to the course
        course.nextContent = {
            key: nextContent.key,
            label: nextContent.label,
            contentType: nextContent.contentType
        };
        // add the last completed content
        course.lastCompletedContent = {
            id: quiz._id,
            key: quizKey,
            label: quiz.title,
            date: attempt.attemptDate || new Date()
        };

        // update the course map
        course.courseMap = courseMap;
        await Course.findByIdAndUpdate(course._id, { courseMap }, { new: true });
    }

    await quiz.save({ validateBeforeSave: false });
    await course.save({ validateBeforeSave: false });

    const report = {
        result,
        correctCount,
        isPassed: correctCount === questions.length,
        score,
        courseMap: course.courseMap,
        progress: course.percentCompleted
    }

    return NextResponse.json(new ApiResponse(200, report, "Quiz attempt updated successfully"));
});

// Test series quiz handler
// create and get quiz
export const createTestSeriesQuiz = asyncHandler(async (req: NextRequest, context: MiddlewareContext | undefined) => {
    const { userId } = context!;
    const { quizKey, testSeriesId, quizDetails } = await req.json();
    // quizDetails: title, description, completionTime, completionDate, level, noOfQuestions
    // Validate the input
    if (!quizKey || !testSeriesId || !quizDetails) throw new ApiError(400, "Some fields are missing");

    const testSeries = await TestSeries.findById(testSeriesId);
    if (!testSeries) throw new ApiError(404, "Test series not found");

    // find valid quiz key
    let isQuizFound = false;
    testSeries.testMap?.forEach((t: any) => {
        t.tests.forEach((test: any) => {
            if (test.key === quizKey) {
                isQuizFound = true;
                return;
            }
        });
        if (isQuizFound) return;
    });

    if (!isQuizFound) throw new ApiError(405, "Invalid quiz key");

    // find and return the quiz if already generated
    let quiz = await Quiz.findOne({ quizKey, studentId: userId, parentId: testSeriesId }).select("-solutions -attempts");
    if (quiz) {
        if (quiz.isAllQuestionsGenerated)
            return NextResponse.json(new ApiResponse(200, quiz, "Quiz generated successfully"));
        // delete and re generate if not there
        else {
            await Quiz.findByIdAndDelete(quiz._id);
        }
    }

    // claculate completion time
    const completionTime = (Math.ceil((quizDetails.noOfQuestions * 3) / 10) * 10) * 60 || 30 * 60;
    // if quiz not found, create a new one
    if (!quiz) {
        quiz = await Quiz.create({
            quizKey,
            parentType: 'test',
            parentId: testSeriesId,
            parentKey: testSeries.testSeriesKey,
            studentId: userId,
            title: quizDetails.title,
            description: quizDetails.description,
            maxScore: 100,
            completionTime: completionTime,
            completionDate: {
                estimated: quizDetails.completionDate,
            },
        });
    };

    // test series topic and coverup details
    const testMap = testSeries.testMap;
    let quiztitle = quizDetails.title || "";
    let quizDescription = quizDetails.description || "";
    let coveredTopics = [];
    let upcomingTopics = [];
    let level = quizDetails.level || "Intermediate";
    let quizTopics = [];

    // Listing topics
    for (const topic of testMap) {
        const tests = topic.tests.map((t: any) => t.label);
        if (quizTopics?.length === 0) {
            coveredTopics.push(...tests);
        }
        if (quizTopics?.length > 0) {
            upcomingTopics.push(...tests);
        }
        const currentQuiz = topic.tests.find((q: any) => q.key === quizKey);
        if (currentQuiz) {
            quizTopics = currentQuiz.covered_concepts
        }
    }


    // generate the quiz questions using the model
    const { questions, solutions } = await generateQuiz({
        topics_completed: coveredTopics,
        topics_remaining: upcomingTopics,
        quiz_topic: quizTopics,
        level,
        no_of_questions: quizDetails.noOfQuestions || '10 to 15',
        quiz_title: quiztitle,
        quiz_description: quizDescription
    });

    if (!questions || questions.length === 0) {
        throw new ApiError(406, "Failed to generate quiz");
    }

    // save to the quiz model
    quiz.questions = questions;
    quiz.solutions = solutions;
    quiz.questionsCounts = questions.length;

    quiz.isAllQuestionsGenerated = true;

    await quiz.save({ validateBeforeSave: false });

    const fetchedQuiz = await Quiz.findOne({ quizKey, studentId: userId, parentId: testSeriesId }).select("-solutions -attempts");

    return NextResponse.json(new ApiResponse(200, fetchedQuiz, "Quiz generated successfully"));
});

// check quiz answers
export const checkTestSeriesQuizAnswers = asyncHandler(async (req: NextRequest, context: MiddlewareContext | undefined) => {
    const { userId } = context!;
    const { quizKey, courseId, attempt } = await req.json();
    // Validate the input
    if (!quizKey || !courseId || !attempt || !attempt.answers) throw new ApiError(400, "Some fields are missing");
    // attempt: answers, focusChangeTimes, timeTaken, attemptDate

    // find the course
    const course = await Course.findOne({ _id: courseId, studentId: userId });
    if (!course) throw new ApiError(404, "Course not found");

    // find the quiz
    const quiz = await Quiz.findOne({ quizKey, studentId: userId, parentId: courseId });
    if (!quiz) throw new ApiError(404, "Quiz not found");

    // check the answers from the quiz solutions
    const userAnswers = attempt.answers; // attempt.answers is a list with {questionId, optionId}
    const solutions = quiz.solutions;
    const questions = quiz.questions;

    if (userAnswers.length !== solutions.length) throw new ApiError(402, "Answer all the questions");

    // collect the results
    let result: Record<string, any>[] = [], correctCount = 0;

    userAnswers.forEach((answer: any) => {
        // find the answer from the solutions list
        const checkedAnswer = solutions.find((e: any) => e.questionId === answer.questionId);
        let isAnswerCorrect = false;
        if (checkedAnswer.answer.optionId === answer.optionId) {
            isAnswerCorrect = true;
            // increament the correct answer count
            correctCount++;
        };

        result.push({
            questionId: answer.questionId,
            optionId: answer.optionId,
            optionValue: questions.find((q: any) => q.id === answer.questionId)?.options.find((o: any) => o.id === answer.optionId)?.value || "",
            isAnswerCorrect,
            explaination: isAnswerCorrect ? checkedAnswer.answer.explaination : ""
        });
    });

    // eavluate score
    const score = Number(((100 / solutions.length) * correctCount).toFixed(2));

    // update the attempt
    quiz.attempts.push({
        id: quiz.attempts.length + 1,
        result,
        timeTaken: attempt.timeTaken,
        score,
        isAllCorrect: solutions.length === correctCount,
        attemptDate: attempt.attemptDate,
        focusChangeTimes: attempt?.focusChangeTimes || 0
    });

    quiz.numberOfAttempts = quiz.attempts.length;
    quiz.isAttempted = true;
    quiz.bestScore = Math.max(quiz?.bestScore || 0, score);

    // check for if quiz passed
    if (Math.trunc(score) === 100 && !quiz.isPassed) {
        quiz.isPassed = true;
        // add the completion date if all questions are true
        quiz.completionDate.actual = attempt.attemptDate;
        // set the attention score
        quiz.attentionScore = getAttentionScore(attempt?.focusChangeTimes || 0);

        // evaluate points
        const points = calculateQuizPoint(
            quiz.numberOfAttempts,
            attempt.timeTaken,
            attempt.focusChangeTimes || 0,
            attempt.attemptDate,
            quiz.completionDate.estimated,
            { attempts: 0.25, time: 0.25, attention: 0.25, deadline: 0.25 }
        );

        // update content counts
        course.completedContentCounts = {
            ...course.completedContentCounts,
            quiz: course.completedContentCounts.quiz + 1,
            total: course.completedContentCounts.total + 1
        };

        // update the course points
        course.totalPionts += points;
        course.pointsBreakdown.push({
            label: 'quiz',
            contentDetails: {
                key: quizKey,
                title: quiz.title
            },
            points
        });

        // update progress percent
        if (course.contentCounts.total > 0)
            course.percentCompleted = Math.round((course.completedContentCounts.total / course.contentCounts.total) * 100)

        // mark in the coursemap
        let courseMap = course.courseMap, isMarked = false;
        for (let w = 0; w < courseMap.length; w++) {
            for (let t = 0; t < courseMap[w].topics.length; t++) {
                if (courseMap[w].topics[t].quiz.key === quizKey) {
                    courseMap[w].topics[t].quiz.isCompleted = true;
                    courseMap[w].topics[t].quiz.completedOn = attempt.attemptDate;
                    isMarked = true;
                    break;
                }
            }
            if (isMarked) break;
        }

        // get the next content key (lecture, quiz, or final assessment)
        let nextContent = { key: "", label: "", contentType: "" };
        let foundCurrent = false;

        for (let w = 0; w < course.courseMap.length; w++) {
            const week = course.courseMap[w];
            for (let t = 0; t < week.topics.length; t++) {
                const topic = week.topics[t];
                // Find the current quiz in the topic
                if (topic.quiz && topic.quiz.key === quizKey) {
                    foundCurrent = true;
                }
                // If foundCurrent, look for the next lecture or quiz in this topic
                if (foundCurrent) {
                    // Find next lecture after quiz
                    let foundQuiz = false;
                    for (let l = 0; l < topic.lectures.length; l++) {
                        const lec = topic.lectures[l];
                        if (!foundQuiz) {
                            // Find the lecture after the quiz
                            foundQuiz = true;
                            continue;
                        }
                        nextContent.key = lec.key;
                        nextContent.label = lec.label;
                        nextContent.contentType = 'lecture';
                        break;
                    }
                    // If no next lecture, look for next quiz in this topic (if multiple quizzes)
                    if (nextContent.key.length === 0 && Array.isArray(topic.quiz)) {
                        for (let q = 0; q < topic.quiz.length; q++) {
                            const nextQuiz = topic.quiz[q];
                            if (nextQuiz.key !== quizKey && !nextQuiz.isCompleted) {
                                nextContent.key = nextQuiz.key;
                                nextContent.label = nextQuiz.label;
                                nextContent.contentType = 'quiz';
                                break;
                            }
                        }
                    }
                }
                if (nextContent.key.length > 0) break;
            }
            if (nextContent.key.length > 0) break;
        };
        // If no next lecture or quiz, check for final assessment
        if (nextContent.key.length === 0 && course.finalAssesment && !course.finalAssesment.isCompleted) {
            nextContent.key = course.finalAssesment.key;
            nextContent.label = course.finalAssesment.label;
            nextContent.contentType = 'assessment';
        };
        // If everything is completed, set to ""
        if (nextContent.key.length === 0) {
            nextContent.key = "";
            nextContent.label = "";
            nextContent.contentType = "";
        };

        // add next content to the course
        course.nextContent = {
            key: nextContent.key,
            label: nextContent.label,
            contentType: nextContent.contentType
        };
        // add the last completed content
        course.lastCompletedContent = {
            id: quiz._id,
            key: quizKey,
            label: quiz.title,
            date: attempt.attemptDate || new Date()
        };

        // update the course map
        course.courseMap = courseMap;
        await Course.findByIdAndUpdate(course._id, { courseMap }, { new: true });
    }

    await quiz.save({ validateBeforeSave: false });
    await course.save({ validateBeforeSave: false });

    const report = {
        result,
        correctCount,
        isPassed: correctCount === questions.length,
        score,
        courseMap: course.courseMap,
        progress: course.percentCompleted
    }

    return NextResponse.json(new ApiResponse(200, report, "Quiz attempt updated successfully"));
});

// scoring algorithms
const MAX_SCORE = 50;

/**
 * Attention score (1–10 scale)
 * Equation: attentionScoreRaw = e^(-0.3 * focusChangeTimes)
 */
function getAttentionScore(focusChangeTimes: number): number {
    const raw = Math.exp(-0.3 * focusChangeTimes);
    //scaled: attentionScore = 1 + 9 * attentionScoreRaw
    return Number((1 + 9 * raw).toFixed(2)); // ensures value between 1 and 10, rounded to 2 decimals
};

/**
 * Calculate quiz point as the contribution to the course point
 * Equations:
 * attemptsScore   = 1 / attempts
 * timeScore       = e^(-timeTakenSec / 600)
 * attentionScore  = (1 + 9 * e^(-0.3 * focusChangeTimes)) / 10
 * deadlineScore   = e^(-0.5 * daysLate)
 */
function calculateQuizPoint(
    attempts: number,
    timeTakenSec: number,
    focusChangeTimes: number,
    attemptDate: Date,
    deadlineDate: Date,
    weights: { attempts: number; time: number; attention: number; deadline: number }
): number {
    // Normalize weights so they sum = 1
    const totalWeight =
        weights.attempts + weights.time + weights.attention + weights.deadline;
    const w = {
        attempts: weights.attempts / totalWeight,
        time: weights.time / totalWeight,
        attention: weights.attention / totalWeight,
        deadline: weights.deadline / totalWeight,
    };

    // --- 1. Attempts Score (0–1) ---
    const attemptScore = 1 / attempts;

    // --- 2. Time Score (0–1) ---
    const timeScore = Math.exp(-timeTakenSec / 600);

    // --- 3. Attention Score (1–10 → normalized to 0–1) ---
    const attentionScore = getAttentionScore(focusChangeTimes) / 10;

    // --- 4. Deadline Score (0–1) ---
    let deadlineScore = 1;
    if (attemptDate > deadlineDate) {
        const daysLate =
            (attemptDate.getTime() - deadlineDate.getTime()) / (1000 * 60 * 60 * 24);
        deadlineScore = Math.exp(-0.5 * daysLate);
    }

    // --- Weighted final score ---
    const finalScore =
        MAX_SCORE *
        (attemptScore * w.attempts +
            timeScore * w.time +
            attentionScore * w.attention +
            deadlineScore * w.deadline);

    return Math.max(0, Math.round(finalScore));
};