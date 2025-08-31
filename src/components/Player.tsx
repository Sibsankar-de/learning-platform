"use client";

import React from 'react'
import { Stage, Layer, Rect } from 'react-konva';
import { Html } from 'react-konva-utils';
import ReactMarkdown from "react-markdown";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { duotoneDark } from "react-syntax-highlighter/dist/cjs/styles/prism";
import "katex/dist/katex.min.css";

import "katex/dist/katex.min.css";
import "highlight.js/styles/github.css";


const markdown = `
# Example

Inline math: $a^2 + b^2 = c^2$

Block math:

$$
E = mc^2
$$

\`\`\`js
function hello() {
  console.log("Hello, world!");
}
\`\`\`
`;

export const Player = () => {
    return (
        <div className='border-1 w-fit'>
            <Stage width={890} height={500}>
                <Layer>
                    <TextContainer frame={{ text: markdown }} />
                </Layer>
            </Stage>
        </div>
    )
}


// text box
const TextContainer = ({ frame }: { frame: Record<string, any> }) => {
    // process chunks and create a writing effect

    return (
        <Html>
            <ReactMarkdown
                children={frame.text}
                remarkPlugins={[remarkMath, remarkGfm]}
                rehypePlugins={[rehypeKatex]}
                components={{
                    code({ children, className, node, style, ref, ...rest }) {
                        // match the programming language
                        const match = /language-(\w+)/.exec(className || "");
                        return match ? (
                            <SyntaxHighlighter
                                language={match[1]}
                                PreTag="div"
                                style={duotoneDark}
                                {...rest}
                            >
                                {String(children).replace(/\n$/, "")}
                            </SyntaxHighlighter>
                        ) : (
                            <code className={className} {...rest}>
                                {children}
                            </code>
                        );
                    }
                }}
            />
        </Html>
    )
};

// create chunks for a markdown block
function createChunks(input: string, chunkSize: number = 200): string[] {
    const chunks: string[] = [];

    // Normalize line endings and split into lines
    const lines = input.replace(/\r\n/g, "\n").split("\n");

    let buffer = "";

    for (const line of lines) {
        // If adding this line exceeds chunk size, push buffer
        if ((buffer + line + "\n").length > chunkSize) {
            chunks.push(buffer.trim());
            buffer = "";
        }
        buffer += line + "\n";
    }

    // Push remaining buffer if any
    if (buffer.trim()) {
        chunks.push(buffer.trim());
    }

    return chunks;
}
