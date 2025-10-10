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
import { cn } from './utils';

export const Markdown = ({ text, expanded = false }: { text: string, expanded?: boolean }) => {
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
                                borderRadius: "12px",
                                marginTop: expanded ? "1em" : "0.7em",
                                marginBottom: expanded ? "2em" : "0.7em"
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
                // text tag handler
                h1: (props: any) => <h1 className={cn(expanded ? "text-3xl font-bold mb-4" : "mb-1")} {...props} />,
                h2: (props: any) => <h2 className={cn(expanded ? "text-2xl font-semibold mb-3" : "mb-1")} {...props} />,
                h3: (props: any) => <h3 className={cn(expanded ? "text-xl font-semibold mb-2" : "mb-1")} {...props} />,
                h4: (props: any) => <h4 className={cn(expanded ? "text-lg font-semibold mb-2" : "mb-1")} {...props} />,
                h5: (props: any) => <h5 className={cn("text-base font-semibold mb-1")} {...props} />,
                h6: (props: any) => <h6 className={cn("text-sm font-semibold mb-1")} {...props} />,
                p: (props: any) => <p className="leading-relaxed mb-1" {...props} />,
                ul: (props: any) => <ul className="list-disc list-inside my-2 pl-4" {...props} />,
                ol: (props: any) => <ol className="list-decimal list-inside my-2 pl-4" {...props} />,
                li: (props: any) => <li className="my-1" {...props} />,
                blockquote: (props: any) => (
                    <blockquote className="border-l-4 border-gray-600 pl-3 italic text-gray-400 my-3" {...props} />
                ),
                hr: (props: any) => <hr className="my-6 border-gray-700" {...props} />,
                strong: (props: any) => <strong className="font-semibold" {...props} />,
                em: (props: any) => <em className="italic" {...props} />,
            }}
        />
    )
}
