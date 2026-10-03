import { ChatOpenAI, type ChatOpenAIFields } from "@langchain/openai";

export interface ChatOpenRouterFields extends Partial<ChatOpenAIFields> {
    model?: string;
    temperature?: number;
    maxTokens?: number;
    apiKey?: string;
}

/**
 * OpenRouter Chat Model integration for LangChain.
 * Routes LLM requests through the OpenRouter unified API (https://openrouter.ai/api/v1).
 */
export class ChatOpenRouter extends ChatOpenAI {
    constructor(fields?: ChatOpenRouterFields) {
        const apiKey = fields?.apiKey || process.env.OPENROUTER_API_KEY;
        const model = fields?.model || process.env.OPENROUTER_MODEL;

        super({
            ...fields,
            model,
            apiKey,
            configuration: {
                baseURL: "https://openrouter.ai/api/v1",
                apiKey,
                defaultHeaders: {
                    "HTTP-Referer": process.env.CLIENT_URI || "http://localhost:3000",
                    "X-Title": "QuroNest",
                },
                ...fields?.configuration,
            },
        });
    }
}
