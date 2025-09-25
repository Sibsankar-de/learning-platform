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
                            wrapLongLines={true}
                            customStyle={{
                                whiteSpace: "pre-wrap",   // preserve indentation + wrap
                                wordBreak: "break-word",  // break long words if needed
                                overflowX: "auto",        // allow scrolling if still needed
                            }}
                            codeTagProps={{
                                style: {
                                    whiteSpace: "pre-wrap",  // force <code> inside to wrap
                                    wordBreak: "break-word",
                                },
                            }}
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
                p: (props: any) => <p className="leading-relaxed" {...props} />,
                ul: (props: any) => <ul className="list-disc list-inside my-2 pl-4" {...props} />,
                ol: (props: any) => <ol className="list-decimal list-inside my-2 pl-4" {...props} />,
                li: (props: any) => <li className="my-1" {...props} />,
                blockquote: (props: any) => (
                    <blockquote className="border-l-4 border-gray-600 pl-3 italic text-gray-400 my-3" {...props} />
                ),
                hr: (props: any) => <hr className="my-4 border-gray-700" {...props} />,
                strong: (props: any) => <strong className="font-semibold" {...props} />,
                em: (props: any) => <em className="italic" {...props} />,
            }}
        />
    )
}
