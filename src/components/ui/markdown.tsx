"use client";

import React, { useState } from 'react'
import ReactMarkdown from "react-markdown";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import rehypeRaw from "rehype-raw";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { atomDark } from "react-syntax-highlighter/dist/cjs/styles/prism";
import "katex/dist/katex.min.css";
import "katex/dist/katex.min.css";
import "highlight.js/styles/github.css";
import { cn } from './utils';
import { Button } from './Button';
import { ClipboardCheck, Copy } from 'lucide-react';
import { toast } from 'react-toastify';
import rehypeHighlightText from '../plugins/rehypeHighlightText';

export const Markdown = ({ text, expanded = false, highlights = [] }: { text: string, expanded?: boolean, highlights?: Record<string, any>[] }) => {
    return (
        <ReactMarkdown
            children={text}
            remarkPlugins={[remarkMath, remarkGfm]}
            rehypePlugins={[rehypeKatex, rehypeRaw, [rehypeHighlightText, { highlights }]]}
            components={{
                // code block handler
                code({ children, className, node, style, ref, ...props }) {
                    return <CodeBlock children={children} className={className || ""} expanded={expanded} props={props} />
                },
                table: ({ node, ...props }) => (
                    <div style={{ overflowX: "auto" }}>
                        <table className="border-collapse rounded-sm min-w-full" {...props} />
                    </div>
                ),
                tr: ({ node, ...props }) => (
                    <tr className="border-b border-gray-700 last:border-b-0" {...props} />
                ),
                th: ({ node, ...props }) => (
                    <th className="border-b-1 border-gray-500 py-[8px] px-[10px] font-bold text-left" {...props} />
                ),
                td: ({ node, ...props }) => (
                    <td className="py-[8px] px-[10px]" {...props} />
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
};

// code block
const CodeBlock = ({ children, className, expanded, props }: { children: any, className: string, expanded: boolean, props: any }) => {
    // match the programming language
    const match = /language-(\w+)/.exec(className || "");
    const text = String(children).replace(/\n$/, "");

    // handle copy code
    const [isCopied, setIsCopied] = useState(false);
    const handleCopy = async () => {
        if (!text) return;
        try {
            await navigator?.clipboard?.writeText(text);
            setIsCopied(true);
            toast.info("Code copied");
            setTimeout(() => setIsCopied(false), 2500);
        } catch (error) {
            toast.error("Failed to copy code");
        }
    }
    return match ? (
        <div className={cn('relative h-fit', expanded ? 'mt-[1em] mb-[2em]' : 'my-[0.7em]')}>
            {/* copy and language details bar */}
            {expanded &&
                <div className='flex items-center gap-3 justify-between py-0 px-4 absolute w-full top-0 left-0 border-background border-b-2 rounded-t-[12px]'>
                    <div className='text-sm'>{match[1]}</div>
                    <div>
                        <Button variant='none' className='text-md p-1' onClick={handleCopy} disabled={isCopied}>
                            {isCopied ? <ClipboardCheck size={12} /> : <Copy size={12} />}
                            {isCopied ? "Copied" : "Copy"}
                        </Button>
                    </div>
                </div>
            }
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
                    margin: 0,
                    paddingTop: expanded ? "3em" : "1em"
                }}
                codeTagProps={{
                    style: {
                        whiteSpace: "pre-wrap",  // force <code> inside to wrap
                        wordBreak: "break-word",
                    },
                }}
                {...props}
            >
                {text}
            </SyntaxHighlighter>
        </div>
    ) : (
        <code className={className} {...props}>
            {children}
        </code>
    );
}
