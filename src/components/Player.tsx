"use client";

import React, { useEffect, useState } from 'react'
import { Stage, Layer } from 'react-konva';
import { Html } from 'react-konva-utils';
import ReactMarkdown from "react-markdown";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { atomDark } from "react-syntax-highlighter/dist/cjs/styles/prism";
import "katex/dist/katex.min.css";

import "katex/dist/katex.min.css";
import "highlight.js/styles/github.css";
import { Bar, BarChart, Line, LineChart, Pie, PieChart, Rectangle, ResponsiveContainer, Scatter, ScatterChart, XAxis, YAxis } from 'recharts';
import { cn } from './ui/utils';
import { Dot, Maximize, Play, RotateCcw, RotateCw, Settings } from 'lucide-react';
import { Button } from './ui/Button';
import { FaClosedCaptioning } from 'react-icons/fa';
import { Tooltip } from 'react-tooltip';


// mock data s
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

const code = `
import axios from "axios"
import { cookies } from "next/headers";
import jwt from "jsonwebtoken"

export const checkAuth = async () => {
    let isAuthenticated = false;
    try {
        const token = (await cookies()).get('accessToken')?.value;
        if (!token) return;
        const decodeToken = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);

        if (decodeToken) isAuthenticated = true;
    } catch (error) {
        isAuthenticated = false;
    }

    return isAuthenticated;
}
`

const data = [
    {
        name: 'Page A',
        uv: 4000,
        pv: 2400,
        amt: 2400,
    },
    {
        name: 'Page B',
        uv: 3000,
        pv: 1398,
        amt: 2210,
    },
    {
        name: 'Page C',
        uv: 2000,
        pv: 9800,
        amt: 2290,
    },
    {
        name: 'Page D',
        uv: 2780,
        pv: 3908,
        amt: 2000,
    },
    {
        name: 'Page E',
        uv: 1890,
        pv: 4800,
        amt: 2181,
    },
    {
        name: 'Page F',
        uv: 2390,
        pv: 3800,
        amt: 2500,
    },
    {
        name: 'Page G',
        uv: 3490,
        pv: 4300,
        amt: 2100,
    },
];

const scatterData = [
    { x: 100, y: 200, z: 200 },
    { x: 120, y: 100, z: 260 },
    { x: 170, y: 300, z: 400 },
    { x: 140, y: 250, z: 280 },
    { x: 150, y: 400, z: 500 },
    { x: 110, y: 280, z: 200 },
];

const tableData = `
| Name  | Age | City      |
|-------|-----|-----------|
| Alice | 25  | New York  |
| Bob   | 30  | London    |
| Cara  | 22  | Berlin    |
`;

export const Player = ({ width, height }: { width: number, height: number }) => {
    const [isHover, setIsHover] = useState(false);
    return (
        <div className='w-fit relative' onMouseEnter={() => setIsHover(true)} onMouseLeave={() => setIsHover(false)}>

            {/* player canvas */}
            <Stage
                width={width}
                height={height}
                draggable={false}
                className='bg-gray-800 text-white rounded-lg pointer-events-none select-none'
            >
                <Layer>
                    <TextContainer frame={{ text: markdown }} />
                    {/* <ImageContainer frame={{ image: "https://konvajs.org/assets/yoda.jpg", text: "Hello this is a testing image which you can use easily" }} /> */}
                    {/* <CodeContainer frame={{ text: code, language: 'ts' }} /> */}
                    {/* <ChartContainer frame={{ data, chartType: 'pie' }} /> */}
                    {/* <TextContainer frame={{ text: tableData }} /> */}
                </Layer>
            </Stage>

            {/* player controller */}
            <div className={cn('player-hover-backdrop absolute z-35 top-0 left-0 w-full h-full rounded-lg transition-all duration-300', isHover ? 'opacity-100' : 'opacity-0')}>
                <div className='flex justify-center items-center w-full h-full gap-3'>
                    <Button variant='none' className='backdrop-blur-3xl p-0 w-10 h-10 justify-center' tooltip='1 frame backward'>
                        <RotateCcw size={20} color='var(--text-light)' />
                    </Button>
                    <Button variant='none' className='backdrop-blur-3xl p-0 w-15 h-15 justify-center'>
                        <Play size={30} fill='var(--text-light)' color='var(--text-light)' />
                    </Button>
                    <Button variant='none' className='backdrop-blur-3xl p-0 w-10 h-10 justify-center' tooltip='1 frame forward'>
                        <RotateCw size={20} color='var(--text-light)' />
                    </Button>
                </div>
                <div className='absolute bottom-0 flex items-center justify-between gap-3 w-full px-6 pb-4'>
                    <div className='flex items-center backdrop-blur-xl bg-[#b7b7b72a] pr-3 rounded-md'>
                        <span><Dot size={30} className='text-red-400' /></span>
                        <span>8:30</span>
                    </div>
                    <div className='flex items-center gap-1'>
                        <Button variant='none' className='backdrop-blur-3xl p-0 w-10 h-10 justify-center' tooltip='Caption'>
                            <FaClosedCaptioning size={20} color='var(--text-light)' />
                        </Button>
                        <Button variant='none' className='backdrop-blur-3xl p-0 w-10 h-10 justify-center' tooltip='Player settings'>
                            <Settings size={20} color='var(--text-light)' />
                        </Button>
                        <Button variant='none' className='backdrop-blur-3xl p-0 w-10 h-10 justify-center' tooltip='Full screen'>
                            <Maximize size={20} color='var(--text-light)' />
                        </Button>
                    </div>
                </div>
            </div>
        </div>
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
};

// text content writer
const TextWriter = ({ text }: { text: string }) => {
    // process chunks and create a writing effect
    const chunks = createChunks(text, 300);
    const [displayedText, setDisplayedText] = useState("");
    const [chunkIndex, setChunkIndex] = useState(0);
    const [charIndex, setCharIndex] = useState(0);

    useEffect(() => {
        if (chunkIndex >= chunks.length) return; // stop when all chunks are done

        if (charIndex < chunks[chunkIndex].length) {
            // keep typing current chunk
            const timeout = setTimeout(() => {
                setDisplayedText((prev) => prev + chunks[chunkIndex][charIndex]);
                setCharIndex((prev) => prev + 1);
            }, 70);

            return () => clearTimeout(timeout);
        } else {
            // finished one chunk, pause before moving to next
            const timeout = setTimeout(() => {
                setDisplayedText((prev) => prev + " "); // add space between chunks
                setChunkIndex((prev) => prev + 1);
                setCharIndex(0);
            }, 100);

            return () => clearTimeout(timeout);
        }
    }, [charIndex, chunkIndex, chunks]);

    return (
        <ReactMarkdown
            children={displayedText}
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

// text box
const TextContainer = ({ frame }: { frame: Record<string, any> }) => {
    return (
        <Html>
            <div className='max-w-80%'>
                <TextWriter text={frame.text} />
            </div>
        </Html>
    )
};

// image box
const ImageContainer = ({ frame }: { frame: Record<string, any> }) => {
    return (
        <Html>
            <div className='max-w-[80%] max-h[60%] min-w-[60%] '>
                {frame?.text && <div className='mb-3'>
                    <TextWriter text={frame.text} />
                </div>}
                <img src={frame.image} alt='Loading image' className='w-full max-h-full'></img>
            </div>
        </Html>
    )
};

// code block
const CodeContainer = ({ frame }: { frame: Record<string, any> }) => {
    // process chunks and create a writing effect
    const chunks = createChunks(frame.text, 300);
    const [displayedText, setDisplayedText] = useState("");
    const [chunkIndex, setChunkIndex] = useState(0);
    const [charIndex, setCharIndex] = useState(0);

    useEffect(() => {
        if (chunkIndex >= chunks.length) return; // stop when all chunks are done

        if (charIndex < chunks[chunkIndex].length) {
            // keep typing current chunk
            const timeout = setTimeout(() => {
                setDisplayedText((prev) => prev + chunks[chunkIndex][charIndex]);
                setCharIndex((prev) => prev + 1);
            }, 40);

            return () => clearTimeout(timeout);
        } else {
            // finished one chunk, pause before moving to next
            const timeout = setTimeout(() => {
                setDisplayedText((prev) => prev + " "); // add space between chunks
                setChunkIndex((prev) => prev + 1);
                setCharIndex(0);
            }, 100);

            return () => clearTimeout(timeout);
        }
    }, [charIndex, chunkIndex, chunks]);

    // language
    const match = /language-(\w+)/.exec("");
    const language = frame.language || match && match[1];

    return (
        <Html>
            <div className='w-[80%]'>
                <SyntaxHighlighter
                    language={language}
                    PreTag="div"
                    style={atomDark}
                    wrapLongLines={true}
                    customStyle={{
                        whiteSpace: "pre-wrap",
                        wordBreak: "break-word",
                        overflowX: "auto"
                    }}
                    codeTagProps={{
                        style: {
                            whiteSpace: "pre-wrap",
                            wordBreak: "break-word"
                        }
                    }}
                >
                    {displayedText}
                </SyntaxHighlighter>
            </div>
        </Html>
    )
};

// chart block
const ChartContainer = ({ frame }: { frame: Record<string, any> }) => {
    const chartType = frame.chartType;
    return (
        <Html>
            <div>
                <div className='mb-3'>
                    <TextWriter text={'Some text'} />
                </div>
                <div>
                    {chartType === 'line' &&
                        <LineChart
                            width={500}
                            height={300}
                            data={frame.data}
                        >
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Line type={'monotone'} dataKey={'uv'} stroke="#8884d8" />
                        </LineChart>
                    }
                    {chartType === 'bar' &&
                        <BarChart
                            width={500}
                            height={300}
                            data={frame.data}
                        >
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Bar dataKey="pv" fill="#8884d8" activeBar={<Rectangle fill="pink" stroke="blue" />} />
                        </BarChart>
                    }
                    {chartType === 'scatter' &&
                        <ScatterChart
                            width={500}
                            height={300}
                        >
                            <XAxis type="number" dataKey="x" name="stature" unit="cm" />
                            <YAxis type="number" dataKey="y" name="weight" unit="kg" />
                            <Scatter name="A school" data={frame.data} fill="#8884d8" />
                        </ScatterChart>
                    }

                    {chartType === 'pie' &&
                        <PieChart
                            width={500}
                            height={300}
                        >
                            <Pie dataKey="uv" data={frame.data} fill="#8884d8" label />
                        </PieChart>
                    }
                </div>
            </div>
        </Html>
    )
};