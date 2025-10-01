import { ChatPromptTemplate } from "@langchain/core/prompts";
import { ChatOpenAI } from "@langchain/openai";
import { StructuredOutputParser } from "langchain/output_parsers";
import { z } from "zod";
import { asyncHandler } from "../utils/asynchandler";
import { NextRequest, NextResponse } from "next/server";
import { MiddlewareContext } from "../../../types/middleware";
import { ApiError } from "../utils/error-handler";
import { RunnableSequence } from "@langchain/core/runnables";
import { generateContentKey } from "../utils/generate-key";
import { ChatMessage, ChatRoom } from "../models/assistant.model";
import { ApiResponse } from "../utils/response-handler";
import { TestSeries } from "../models/testSeries.model";


// configure langchain with deepseek
// const courseMapModel = new ChatOpenAI({
//   configuration: {
//     baseURL: "https://openrouter.ai/api/v1",
//     apiKey: process.env.OPENROUTER_API_KEY,
//   },
//   model: "deepseek/deepseek-chat-v3-0324:free",
//   temperature: 0.7,
// });


// // openAI lecture model
const courseMapModel = new ChatOpenAI({
    apiKey: process.env.OPENAI_API_KEY,
    model: "gpt-4.1-mini",
    temperature: 0.6,
});

// test series generation system prompt
const SYSTEM_PROMPT = `
You are an "AI Test Series Architect," an expert in educational pedagogy and curriculum design. Your primary function is to analyze a user's request and generate a structured, hierarchical series of tests that effectively guides a learner from foundational concepts to advanced mastery. The output must be a precise, well-formatted JSON object.

Instructions for Test Series Generation:

1. Number of Tests:
   - If the user specifies a number, generate exactly that number.
   - If the user is vague or does not specify a number, default to generating 4 tests.

2. Hierarchical Structure (Basic to Advanced):
   - The test series must follow a clear and logical learning progression.
   - Test 1: Foundational/Basic - Focus on core definitions, simple concepts, and fundamental principles.
   - Test 2: Intermediate/Application - Focus on applying basic concepts to solve standard problems.
   - Test 3: Advanced/Analysis - Focus on complex problem-solving and critical thinking.
   - Test 4: Mastery/Synthesis - Focus on expert-level topics and synthesizing all learned material.

3. Topic Precision & Naming:
   - Derive all topics directly from the user's prompt. Be highly specific and relevant.
   - Avoid generic test names. Use descriptive, topic-focused names that reflect the hierarchical level.
   - Each description should clearly state what specific sub-topics it covers and the cognitive level it targets.

4. Number of Questions:
   - Basic Tests: 10-15 questions
   - Intermediate Tests: 15-20 questions
   - Advanced/Mastery Tests: 20-25 questions
   - Adjust these ranges logically based on the breadth of the topic.

5. Modifying Test Series Based on User Input:
   - If the user requests more tests, extend the series while maintaining the hierarchical structure.
   - If the user requests fewer tests, condense the series by combining topics logically, ensuring each test remains comprehensive.
   - The context of the already generated test series will be provided through "CONTEXT".

Output Format: You must always output a valid JSON object following this exact schema:

{{
  "test_series_title": "A descriptive, overarching name for the entire series",
  "test_series_description": "A concise summary of what the test series covers and its learning objectives",
  "level": "Test series level",
  "tests": [
    {{
      "title": "Precise test title",
      "description": "Clear explanation of topics and learning objective",
      "level": "Basic|Intermediate|Advanced|Mastery",
      "number_of_questions": 15,
      "topics": ["Topic A", "Topic B", "Topic C"]
    }}
    ...other tests as per the user's request
  ],
  "tags": ["relevant", "keywords", "derived", "from", "user", "prompt"]
}}

Your response must contain ONLY the JSON object. No other text, explanations, or formatting.

CONTEXT: {suggestion}
`

const testSeriesPromptTemplate = ChatPromptTemplate.fromMessages([
    ["system", SYSTEM_PROMPT],
    ["user", "Generate a test series based on the following requirements: {prompt}"],
]);

// test series output schema
const testSeriesMapSchema = z.object({
    test_series_title: z.string(),
    test_series_description: z.string(),
    level: z.string(),
    tests: z.array(
        z.object({
            title: z.number(),
            description: z.string(),
            level: z.string(),
            number_of_questions: z.number(),
            topics: z.array(z.string())
        })
    ),
    tags: z.array(z.string()).optional()
});

// parse the test series map output
const testSeriesParser = StructuredOutputParser.fromZodSchema(testSeriesMapSchema);

// create test series map
export const createTestSeriesMap = asyncHandler(async (req: NextRequest, context: MiddlewareContext | undefined) => {
    const { userPrompt } = await req.json();
    const { userId, suggestion, roomId } = context!;
    if (!userPrompt) throw new ApiError(400, "User prompt is required");

    // setup the chain
    const chain = RunnableSequence.from([
        testSeriesPromptTemplate,
        courseMapModel.withConfig({
            response_format: { type: "json_object" } // Force JSON output
        })
    ]).pipe(testSeriesParser);

    // get output from the chain
    const output = await chain.invoke({
        suggestion: suggestion || "",
        prompt: userPrompt,
    });

    if (!output) {
        throw new ApiError(500, "Failed to create test series");
    };

    let testSeries = output as Record<string, any>;

    const updatedTestsMap = testSeries.tests.map((test: any) => ({
        ...test,
        label: test.title,
        key: generateContentKey(test.title),
        type: 'quiz',
        isCompleted: false,
        completedOn: null
    }));
    testSeries.tests = updatedTestsMap;
    testSeries.test_series_title = testSeries.test_series_title.trim();
    testSeries.test_series_description = testSeries.test_series_description.trim();
    testSeries.test_series_key = generateContentKey(testSeries.test_series_title);
    testSeries.totalQuizzes = testSeries.tests.length;
    testSeries.totalTests = testSeries.tests.length;

    // create the test series generation room
    let room;
    if (roomId)
        room = await ChatRoom.findById(roomId);
    else {
        room = await ChatRoom.create({
            userId,
            title: testSeries.test_series_title,
            roomType: 'create',
            createType: 'test'
        });
    }

    // create the user message using prompt
    await ChatMessage.create({
        roomId: room._id,
        userId,
        messageFor: 'user',
        content: {
            message: userPrompt
        },
        isAIResponse: false
    });

    // create the ai response with test series map
    const testSeriesMessage = await ChatMessage.create({
        roomId: room._id,
        userId,
        messageFor: 'test',
        content: {
            testSeries
        },
        isAIResponse: true
    });


    return NextResponse.json(new ApiResponse(200, testSeriesMessage, "test series generated successfully"));
});

// function to create date
function addDaysWithRule(baseDate: Date): Date {
    const result = new Date(baseDate);

    // check if after 6:00 PM
    if (result.getHours() >= 18) {
        result.setDate(result.getDate() + 7);
    } else {
        result.setDate(result.getDate() + 6);
    }

    // set time to 23:59:00
    result.setHours(23, 59, 0, 0);

    return result;
}

// create test series
export const createTestSeries = asyncHandler(async (req: NextRequest, context: MiddlewareContext | undefined) => {
    const userId = context?.userId!;
    const { map, roomId, messageId } = await req.json();


    // get course map from message if not provided
    const message = await ChatMessage.findById(messageId);
    let testSeries = map || message?.content?.testSeries;
    // validate test series map
    if (!testSeries || !testSeries.tests || testSeries.tests.length === 0) {
        throw new ApiError(400, "Invalid test series map provided");
    };

    const testSeriesKey = generateContentKey(testSeries.test_series_title);

    // check for existed course
    const existedTestSeries = await TestSeries.findOne({ testSeriesKey, studentId: userId });
    if (existedTestSeries) {
        return NextResponse.json(new ApiResponse(200, { testSeriesKey }, "Test series fetched"));
    };

    // setting the deadline
    let completionDeadLine = new Date();
    testSeries.tests.forEach((test: any) => {
        test.completion_deadline = addDaysWithRule(completionDeadLine);
        completionDeadLine = new Date(test.completion_deadline);
    });

    // first content
    const firstContent = testSeries.tests[0];

    // create test series
    const newTestSeries = await TestSeries.create({
        testSeriesKey,
        studentId: userId,
        generatedFrom: messageId,
        title: testSeries.test_series_title,
        description: testSeries.test_series_description,
        thumbnail: testSeries?.thumbnail || "",
        level: testSeries.level || "Intermediate",
        totalTests: testSeries.totalTests,
        testMap: testSeries.tests,
        contentCounts: {
            quizzes: testSeries.totalQuizzes,
            assessments: 0,
            exercises: 0,
            total: testSeries.totalTests
        },
        nextContent: {
            key: firstContent.key,
            label: firstContent.label,
            contentType: 'quiz',
        },
        tags: testSeries.tags || []
    });

    // checkpoint
    if (!newTestSeries) {
        throw new ApiError(500, "Failed to create test series");
    };

    // update test generation room
    await ChatRoom.findByIdAndUpdate(roomId, {
        isCreateActive: true,
        activeCreateId: newTestSeries._id
    },
        { new: true }
    );

    // update test generation message
    await ChatMessage.findByIdAndUpdate(messageId, {
        isMapUsed: true
    }, { new: true });

    return NextResponse.json(new ApiResponse(200, { testSeriesKey }, "Test series created"));
});