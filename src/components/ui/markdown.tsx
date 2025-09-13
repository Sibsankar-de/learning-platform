import React from 'react'
import ReactMarkdown from "react-markdown";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { atomDark } from "react-syntax-highlighter/dist/cjs/styles/prism";
import "katex/dist/katex.min.css";
import "katex/dist/katex.min.css";
import "highlight.js/styles/github.css";

export const Markdown = ({ text }: { text: string }) => {
    return (
        <ReactMarkdown
            children={text}
            remarkPlugins={[remarkMath, remarkGfm]}
            rehypePlugins={[rehypeKatex]}
            components={{
                // code block handler
                code({ children, className, node, style, ref, ...props }) {
                    // match the programming language
                    const match = /language-(\w+)/.exec(className || "");
                    return match ? (
                        <SyntaxHighlighter
                            language={match[1]}
                            PreTag="div"
                            style={atomDark}
                            {...props}
                        >
                            {String(children).replace(/\n$/, "")}
                        </SyntaxHighlighter>
                    ) : (
                        <code className={className} {...props}>
                            {children}
                        </code>
                    );
                },
                // table handler
                table: ({ node, ...props }) => (
                    <table className='border-1 border-gray-600 border-collapse rounded-sm' {...props} />
                ),
                th: ({ node, ...props }) => (
                    <th className='border-1 border-gray-500 py-[6px] px-[10px] bg-gray-600' {...props} />
                ),
                td: ({ node, ...props }) => (
                    <td className='border-1 border-gray-500 py-[6px] px-[10px]' {...props} />
                ),
            }}
        />
    )
}
