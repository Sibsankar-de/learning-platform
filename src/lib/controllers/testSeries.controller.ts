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
    - There must be 3-4 main topics.
    - Arrange topics based on the user requirement. Otherwise follow Basic to advance.

3. Final Assessment Test:
    - Always include a final assessment test at the end of the series.
    - The final assessment must comprehensively cover all topics from the series.
    - The final assessment should contain approximately 30-40 questions.
    - Title it clearly as "Final Assessment" and provide a description that states it covers all topics and assesses overall mastery.

4. Topic Precision & Naming:
    - Derive all topics directly from the user's prompt. Be highly specific and relevant.
    - Avoid generic test names. Use descriptive, topic-focused names that reflect the hierarchical level.
    - Each description should clearly state what specific sub-topics it covers and the cognitive level it targets.

5. Number of Questions:
    - Basic Tests: 10-15 questions
    - Intermediate Tests: 15-20 questions
    - Advanced/Mastery Tests: 20-25 questions
    - Final Assessment: 30-40 questions
    - Adjust these ranges logically based on the breadth of the topic.

6. Modifying Test Series Based on User Input:
    - If the user requests more tests, extend the series while maintaining the hierarchical structure.
    - If the user requests fewer tests, condense the series by combining topics logically, ensuring each test remains comprehensive.
    - The context of the already generated test series will be provided through "CONTEXT".

## INSTRUCTIONS:
    - Each main topic should contain 2-5 tests based on the topic.
    - Test series must include a final assessment.
    - The topic weightage should reflect on the tests.

Output Format: You must always output a valid JSON object following this exact schema:

{{
  "test_series_title": "A descriptive, overarching name for the entire series",
  "test_series_description": "A concise summary of what the test series covers and its learning objectives",
  "level": "Test series level",
  "testMap": [
     {{
        "topic_title": "Precise topic title for this group of tests",
        "tests": [
          {{
             "title": "Precise test title",
             "description": "Clear explanation of topics and learning objective",
             "level": "Basic|Intermediate|Advanced|Mastery",
             "number_of_questions": 15,
             "covered_concepts": ["Specific Concept A", "Specific Concept B", "Specific Concept C"]
          }}
        ]
     }}
  ],
  "final_assessment": {{
     "title": "Final Assessment title",
     "description": "Comprehensive test covering all topics and concepts from the series to assess overall mastery.",
     "level": "Mastery",
     "number_of_questions": 35,
     "covered_concepts": ["Specific Concept A", "Specific Concept B", "Specific Concept C"]
  }},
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
    testMap: z.array(
        z.object({
            topic_title: z.string(),
            tests: z.array(
                z.object({
                    title: z.string(),
                    description: z.string(),
                    level: z.string(),
                    number_of_questions: z.number(),
                    covered_concepts: z.array(z.string())
                })
            )
        })
    ),
    final_assessment: z.object({
        title: z.string(),
        description: z.string(),
        level: z.string(),
        number_of_questions: z.number(),
        covered_concepts: z.array(z.string())
    }),
    tags: z.array(z.string()).optional()
});

// parse the test series map output
const testSeriesParser = StructuredOutputParser.fromZodSchema(testSeriesMapSchema);

// create test series map
export const createTestSeriesMap = asyncHandler(async (req: NextRequest, context: MiddlewareContext | undefined) => {
    const { userPrompt } = await req.json();
    const { userId, suggestion, suggestionMessageId, roomId } = context!;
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

    // content counts
    let totalQuizzes = 0, totalTests = 0;

    // transform the test series map to required format
    // add keys and labels
    testSeries.testMap.forEach((topic: any) => {
        topic.topic_title = topic.topic_title.trim();
        topic.topic_key = generateContentKey(topic.topic_title);
        topic.tests = topic.tests.map((test: any) => ({
            ...test,
            label: test.title.trim(),
            key: generateContentKey(test.title),
            type: 'quiz',
            isCompleted: false,
            completedOn: null,
            covered_concepts: test.covered_concepts.map((concept: string) => concept.trim()),
        }));
        totalQuizzes += topic.tests.length;
        totalTests += topic.tests.length;
    });
    // final assessment
    const finalAssessment = {
        ...testSeries.final_assessment,
        label: testSeries.final_assessment.title.trim(),
        key: generateContentKey(testSeries.final_assessment.title),
        type: 'quiz',
        isCompleted: false,
        completedOn: null,
        covered_concepts: testSeries.final_assessment.covered_concepts.map((concept: string) => concept.trim()),
    };
    testSeries.final_assessment = finalAssessment;
    totalTests += 1;
    // overall test series
    testSeries.test_series_title = testSeries.test_series_title.trim();
    testSeries.test_series_description = testSeries.test_series_description.trim();
    testSeries.test_series_key = generateContentKey(testSeries.test_series_title);
    testSeries.totalQuizzes = totalQuizzes;
    testSeries.totalTests = totalTests; // including final assessment
    testSeries.duration_days = Math.round(testSeries.testMap.length * 1.5) + 1; // Set duration for each topic to 1.5 days + 1 for final assessment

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

    // update the suggestion message
    if (suggestionMessageId && suggestion) {
        await ChatMessage.findByIdAndUpdate(suggestionMessageId, { isModified: true }, { new: true });
    }


    return NextResponse.json(new ApiResponse(200, testSeriesMessage, "test series generated successfully"));
});

// function to create date
function addDaysWithRule(baseDate: Date): Date {
    const result = new Date(baseDate);

    // Add 1.5 days (36 hours)
    result.setTime(result.getTime() + 36 * 60 * 60 * 1000);

    // Set time to 23:59:00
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
    if (!testSeries || !testSeries.testMap || testSeries.testMap.length === 0) {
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
    testSeries.testMap.forEach((topic: any) => {
        topic.completion_deadline = addDaysWithRule(completionDeadLine);
        completionDeadLine = new Date(topic.completion_deadline);
    });
    // final assessment deadline
    testSeries.final_assessment.completion_deadline = addDaysWithRule(completionDeadLine);

    // first content
    const firstContent = testSeries.testMap[0].tests[0];

    // create test series
    const newTestSeries = await TestSeries.create({
        testSeriesKey,
        studentId: userId,
        generatedFrom: messageId,
        title: testSeries.test_series_title,
        description: testSeries.test_series_description,
        thumbnail: testSeries?.thumbnail || "",
        level: testSeries.level || "Intermediate",
        totalDurationDays: testSeries.duration_days || 0,
        totalTests: testSeries.totalTests,
        testMap: testSeries.testMap,
        final_assessment: testSeries.final_assessment,
        contentCounts: {
            quizzes: testSeries.totalQuizzes,
            assessments: 1,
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

// get the test series
export const getTestSeries = asyncHandler(async (req: NextRequest, context: MiddlewareContext | undefined) => {
    const { userId } = context!;
    const { searchParams } = new URL(req.url);
    const testSeriesKey = searchParams.get('testSeriesKey');

    if (!testSeriesKey) throw new ApiError(400, "testSeriesKey is required");

    const testSeries = await TestSeries.findOne({ testSeriesKey, studentId: userId }).select('-pointsBreakdown -generatedFrom');

    if (!testSeries) throw new ApiError(404, "testSeries not found");

    return NextResponse.json(new ApiResponse(200, testSeries, "testSeries fetched"));
});