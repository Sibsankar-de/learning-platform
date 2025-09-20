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
import { Dot, Maximize, Minimize, Music, Pause, Play, Repeat, RotateCcw, RotateCw, Settings, Volume2, VolumeX } from 'lucide-react';
import { Button } from './ui/Button';
import { FaClosedCaptioning } from 'react-icons/fa';
import { DropDown } from './ui/dropDown';
import languageData from "@/json/language-code.json"
import { Loader } from './ui/loader';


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

export const Player = ({ width, height, frames }: { width: number, height: number, frames: Record<string, any> }) => {
    // retrive lecture content
    const [visualFrames, setVisualFrames] = useState<Record<string, any>[] | null>(null);
    const [audioFrames, setAudioFrames] = useState<Record<string, any>[] | null>(null);

    useEffect(() => {
        if (!frames) return;
        setVisualFrames(frames.visualFrames);
        setAudioFrames(frames.audioFrames);
    }, [frames]);

    // hover controll
    const [isHover, setIsHover] = useState(false);

    // handle hover timeout
    useEffect(() => {
        if (isHover) {
            const timeOut = setTimeout(() => setIsHover(false), 3000);
            return () => clearTimeout(timeOut);
        }
    }, [isHover]);

    // handle bottom controll buttons
    const [isPaused, setIsPaused] = useState(true);
    const [isReplay, setIsReplay] = useState(false);
    const [frameSkipDirection, setFrameSkipDirection] = useState({ left: false, right: false });
    const [isCaptionOpen, setIsCaptionOpen] = useState(false);
    const [isAudioOpen, setIsAudioOpen] = useState(false);
    const [isMuted, setIsMuted] = useState(false);
    const [isBuffering, setIsBuffering] = useState(false);

    // handle canvas fullscreen
    const [canvasProps, setCanvasProps] = useState({ width, height });
    // handle width and height
    useEffect(() => {
        if (!isFullScreen)
            setCanvasProps({ width, height });
    }, [width, height]);

    const [isFullScreen, setIsFullScreen] = useState(false);
    const handleMaximize = () => {
        // make the page fullscreen
        const elem = document.documentElement;
        if (elem.requestFullscreen) {
            elem.requestFullscreen();
        }

        setIsFullScreen(true);
        // change overflow
        elem.style.overflow = 'hidden';
        // set the canvas to full screen
        setCanvasProps({ width: window.outerWidth, height: window.outerHeight });
    }

    // minimize screen
    const handleMinimize = () => {
        // exist fullscreen
        const elem = document.documentElement;

        if (document.fullscreenElement && document.exitFullscreen) {
            document.exitFullscreen();
        }

        setIsFullScreen(false);
        // change overflow
        elem.style.overflowY = 'auto';
        // set to original width and height
        setCanvasProps({ width: width, height: height });
    }

    // detect the exit fullscreen
    useEffect(() => {
        document.addEventListener('fullscreenchange', () => {
            if (isFullScreen && !(!!document.fullscreenElement)) {
                handleMinimize();
            }
        })
    });

    // handle content sync
    const [currentScreenContent, setCurrentScreenContent] = useState<Record<string, any> | null>(null);
    const [currentContentTime, setCurrentContentTime] = useState(0);
    const [currentVisualFrameIndex, setCurrentVisualFrameIndex] = useState(0);
    const [currentFrameTimeLeft, setCurrentFrameTimeLeft] = useState<number>(-1);
    const [currentFramePosition, setCurrentFramePosition] = useState({ x: 0, y: 0 });
    const [isLectureEnded, setIsLectureEnded] = useState(false);

    // main content sync
    useEffect(() => {
        // buffering check
        let checkBuffering = isBuffering;
        if (!visualFrames || visualFrames.length < 1) {
            setIsBuffering(true);
            checkBuffering = true;
            return;
        } else {
            setIsBuffering(false);
            checkBuffering = false;
        }

        if (isPaused || checkBuffering) return;

        // reached the end of frames
        if (currentVisualFrameIndex >= visualFrames.length) {
            setIsBuffering(true);
            return;
        }

        // if timer already running, wait
        if (currentFrameTimeLeft > 0) return;

        // setup frame content
        const content = visualFrames[currentVisualFrameIndex];
        if (!content || !content.positionTimeline || !content.positionTimeline[0]) return;

        console.log("Switching to frame index:", currentVisualFrameIndex, content);

        const time = content.positionTimeline[0].time;
        setIsBuffering(false);
        setCurrentFrameTimeLeft(time);
        setCurrentFramePosition({ x: 0, y: 0 });
        setCurrentScreenContent(content);
        setCurrentContentTime(time);

        // prepare for next frame
        setCurrentVisualFrameIndex(prev => prev + 1);

        // update skip direction
        setFrameSkipDirection({
            left: currentVisualFrameIndex > 0,
            right: currentVisualFrameIndex < visualFrames.length - 1
        });
    }, [visualFrames, currentFrameTimeLeft, isPaused, currentVisualFrameIndex]);

    // frame timer countdown
    useEffect(() => {
        if (currentFrameTimeLeft <= 0) return;
        const interval = setInterval(() => {
            setCurrentFrameTimeLeft(prev => (prev > 0 ? prev - 1 : 0));
        }, 1000);
        return () => clearInterval(interval);
    }, [currentFrameTimeLeft]);

    // auto pause at SUMMARY end
    useEffect(() => {
        if (!currentScreenContent) return;
        if (currentScreenContent.stage === 'SUMMARY' && currentFrameTimeLeft === 0) {
            setIsPaused(true);
        }
    }, [currentScreenContent, currentFrameTimeLeft]);

    // screen timer
    const [screenTimer, setScreenTimer] = useState(0);
    useEffect(() => {
        if (isPaused || isBuffering) return;
        const timer = setInterval(() => {
            setScreenTimer(prev => prev + 1);
        }, 1000);
        return () => clearInterval(timer);
    }, [isPaused, isBuffering]);

    // format time to min:sec
    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, "0")}:${secs
            .toString()
            .padStart(2, "0")}`;
    };

    const handleReplay = () => {
        setCurrentScreenContent(null);
        setCurrentVisualFrameIndex(0);
        setCurrentFramePosition({ x: 0, y: 0 });
        setCurrentFrameTimeLeft(0);
        setIsPaused(false);
    };

    const handleFrameSkip = (direction: string) => {
        if (direction === 'left' && frameSkipDirection.left) {
            setCurrentVisualFrameIndex(prev => (prev > 1 ? prev - 2 : 0));
            setCurrentFrameTimeLeft(0);
        }
        if (direction === 'right' && frameSkipDirection.right) {
            setCurrentFrameTimeLeft(0);
        }
    };


    return (
        <div
            className={cn('w-fit relative',
                isFullScreen && 'fixed top-0 left-0 w-screen h-screen z-100',
                !isHover && 'cursor-none'
            )}
            // mouse events
            onMouseEnter={() => setIsHover(true)}
            onMouseLeave={() => setIsHover(false)}
            onMouseMove={() => setIsHover(true)}
            onContextMenu={(e) => e.preventDefault()}
            onClick={() => setIsHover(true)}
        >

            {/* player canvas */}
            <Stage
                width={canvasProps.width}
                height={canvasProps.height}
                draggable={false}
                className={cn('bg-gray-800 text-white pointer-events-none select-none overflow-hidden', !isFullScreen && 'rounded-lg')}
            >
                {currentScreenContent &&
                    <Layer
                        width={canvasProps.width}
                        height={canvasProps.height}
                    >
                        <Html>
                            <div
                                style={{
                                    width: "100%",
                                    height: "100%",
                                    padding: "20px",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    overflowY: "auto",
                                    overflowX: "hidden",
                                    transition: "transform 0.5s cubic-bezier(0.4,0,0.2,1)",
                                    transform: currentFramePosition.x === -1 && currentFramePosition.y === -1
                                        ? "translateY(-110%)"
                                        : "translateY(0)",
                                    // wordBreak: "break-all",
                                    whiteSpace: "pre-wrap"
                                }}
                            >
                                {currentScreenContent?.type === 'text' &&
                                    <TextContainer frame={currentScreenContent.content} time={currentContentTime} />
                                }
                                {currentScreenContent?.type === 'image' &&
                                    <ImageContainer frame={currentScreenContent.content} time={currentContentTime} />
                                }
                                {currentScreenContent?.type === 'code' &&
                                    <CodeContainer frame={currentScreenContent.content} time={currentContentTime} />
                                }
                                {currentScreenContent?.type === 'chart' &&
                                    <ChartContainer frame={currentScreenContent.content} time={currentContentTime} />
                                }
                                {currentScreenContent?.type === 'table' &&
                                    <TextContainer frame={currentScreenContent.content} time={currentContentTime} />
                                }
                            </div>
                        </Html>
                    </Layer>
                }
            </Stage>

            {/* player controller */}
            <div className={cn('player-hover-backdrop absolute z-35 top-0 left-0 w-full h-full rounded-lg transition-all duration-300', (isHover || isBuffering) ? 'opacity-100' : 'opacity-0')}>
                {!isBuffering &&
                    <div className='flex justify-center items-center w-full h-full gap-3'>
                        <Button variant='none' className='backdrop-blur-3xl p-0 w-10 h-10 justify-center' tooltip='1 frame backward' disabled={frameSkipDirection.left} onClick={() => handleFrameSkip('left')}>
                            <RotateCcw size={20} color='var(--text-light)' />
                        </Button>
                        {isLectureEnded
                            ? <Button variant='none' className='backdrop-blur-3xl p-0 w-15 h-15 justify-center' onClick={handleReplay}>
                                <Repeat size={30} fill='var(--text-light)' color='var(--text-light)' />
                            </Button>
                            : <Button variant='none' className='backdrop-blur-3xl p-0 w-15 h-15 justify-center' onClick={() => setIsPaused(!isPaused)}>
                                {isPaused
                                    ? <Play size={30} fill='var(--text-light)' color='var(--text-light)' />
                                    : <Pause size={30} fill='var(--text-light)' color='var(--text-light)' />
                                }
                            </Button>
                        }
                        <Button variant='none' className='backdrop-blur-3xl p-0 w-10 h-10 justify-center' tooltip='1 frame forward' disabled={frameSkipDirection.right} onClick={() => handleFrameSkip('right')}>
                            <RotateCw size={20} color='var(--text-light)' />
                        </Button>
                    </div>
                }
                {!isBuffering &&
                    <div className='absolute bottom-0 flex items-center justify-between gap-3 w-full px-6 pb-4'>
                        <div className='flex items-center backdrop-blur-xl bg-[#b7b7b72a] pr-3 rounded-md'>
                            <span><Dot size={30} className='text-red-400' /></span>
                            <span>{formatTime(screenTimer)}</span>
                        </div>
                        <div className='flex items-center gap-1'>
                            <div>
                                <div className='flex items-end justify-center'>
                                    <LanguageSelectorDropdown openState={isCaptionOpen} onClose={() => setIsCaptionOpen(false)} />
                                </div>
                                <Button variant='none' className='backdrop-blur-3xl p-0 w-10 h-10 justify-center' tooltip='Caption' onClick={() => setIsCaptionOpen(!isCaptionOpen)}>
                                    <FaClosedCaptioning size={20} color='var(--text-light)' />
                                </Button>
                            </div>
                            <div>
                                <div className='flex items-end justify-end'>
                                    <LanguageSelectorDropdown openState={isAudioOpen} onClose={() => setIsAudioOpen(false)} />
                                </div>
                                <Button variant='none' className='backdrop-blur-3xl p-0 w-10 h-10 justify-center' tooltip='Audio language' onClick={() => setIsAudioOpen(!isAudioOpen)}>
                                    <Music size={20} color='var(--text-light)' />
                                </Button>
                            </div>

                            <Button variant='none' className='backdrop-blur-3xl p-0 w-10 h-10 justify-center' tooltip={isMuted ? 'Unmute' : 'Mute'} onClick={() => setIsMuted(!isMuted)}>
                                {isMuted ?
                                    <VolumeX size={20} color='var(--text-light)' />
                                    : <Volume2 size={20} color='var(--text-light)' />
                                }
                            </Button>

                            <Button variant='none' className='backdrop-blur-3xl p-0 w-10 h-10 justify-center' tooltip={isFullScreen ? 'Minimize' : 'Maximize'} onClick={isFullScreen ? handleMinimize : handleMaximize}>
                                {isFullScreen ?
                                    <Minimize size={20} color='var(--text-light)' />
                                    : <Maximize size={20} color='var(--text-light)' />
                                }
                            </Button>
                        </div>
                    </div>
                }
                {isBuffering && <div className='flex justify-center items-center h-full'><Loader size={50} /></div>}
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
const TextWriter = ({ text, time }: { text: string, time: number }) => {
    const chunks = createChunks(text);
    const totalChars = chunks.join("").length;

    const [typedChunks, setTypedChunks] = useState<string[]>([]); // finalized chunks
    const [currentChunk, setCurrentChunk] = useState<string>(""); // chunk being typed
    const [chunkIndex, setChunkIndex] = useState(0);
    const [charIndex, setCharIndex] = useState(0);

    useEffect(() => {
        if (chunkIndex >= chunks.length) return;

        if (charIndex < chunks[chunkIndex].length) {
            const currentChar = chunks[chunkIndex][charIndex];

            // --- adaptive timing ---
            const baseCps = 15; // chars/sec (natural typing speed)
            const naturalTime = (totalChars / baseCps) * 1000;
            const effectiveTime = Math.min(time * 1000, naturalTime);

            const avgDelay = effectiveTime / totalChars;
            let delay = avgDelay * (0.6 + Math.random() * 0.8);

            if ([",", ".", "!", "?", ";", ":"].includes(currentChar)) {
                delay += avgDelay * 2;
            }

            const timeout = setTimeout(() => {
                setCurrentChunk((prev) => prev + currentChar);
                setCharIndex((prev) => prev + 1);
            }, delay);

            return () => clearTimeout(timeout);
        } else {
            // finished current chunk → finalize it
            const timeout = setTimeout(() => {
                setTypedChunks((prev) => [...prev, currentChunk]);
                setCurrentChunk("");
                setChunkIndex((prev) => prev + 1);
                setCharIndex(0);
            }, 150);
            return () => clearTimeout(timeout);
        }
    }, [charIndex, chunkIndex, chunks, time, totalChars, currentChunk]);

    return (
        <div className="whitespace-pre-wrap">
            {/* Render finalized chunks */}
            {typedChunks.map((chunk, i) => (
                <ReactMarkdown
                    key={i}
                    children={chunk}
                    remarkPlugins={[remarkMath, remarkGfm]}
                    rehypePlugins={[rehypeKatex]}
                    components={markdownComponents}
                />
            ))}

            {/* Render currently typing chunk */}
            {currentChunk && (
                <ReactMarkdown
                    children={currentChunk}
                    remarkPlugins={[remarkMath, remarkGfm]}
                    rehypePlugins={[rehypeKatex]}
                    components={markdownComponents}
                />
            )}
        </div>
    );

};

const markdownComponents = {
    code({ children, className, ...props }: any) {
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
    table: (props: any) => (
        <table className="border-1 border-gray-600 border-collapse rounded-sm" {...props} />
    ),
    th: (props: any) => (
        <th className="border-1 border-gray-500 py-[6px] px-[10px] bg-gray-600" {...props} />
    ),
    td: (props: any) => (
        <td className="border-1 border-gray-500 py-[6px] px-[10px]" {...props} />
    ),
    h1: (props: any) => <h1 className="text-2xl font-semibold mt-4 mb-2" {...props} />,
    h2: (props: any) => <h2 className="text-xl font-semibold mt-3 mb-2" {...props} />,
    h3: (props: any) => <h3 className="text-lg font-medium mt-3 mb-1" {...props} />,
    h4: (props: any) => <h4 className="text-base font-medium mt-2 mb-1" {...props} />,
    h5: (props: any) => <h5 className="text-sm font-normal mt-2 mb-1" {...props} />,
    h6: (props: any) => <h6 className="text-xs font-normal mt-1 mb-1 uppercase" {...props} />,
    p: (props: any) => <p className="my-2 leading-relaxed" {...props} />,
    ul: (props: any) => <ul className="list-disc list-inside my-2 pl-4" {...props} />,
    ol: (props: any) => <ol className="list-decimal list-inside my-2 pl-4" {...props} />,
    li: (props: any) => <li className="my-1" {...props} />,
    blockquote: (props: any) => (
        <blockquote className="border-l-4 border-gray-600 pl-3 italic text-gray-400 my-3" {...props} />
    ),
    hr: (props: any) => <hr className="my-4 border-gray-700" {...props} />,
    strong: (props: any) => <strong className="font-semibold" {...props} />,
    em: (props: any) => <em className="italic" {...props} />,
};

// text box
const TextContainer = ({ frame, time }: { frame: Record<string, any>, time: number }) => {
    return (
        <div className='max-w-80%'>
            <TextWriter text={frame.data} time={time} />
        </div>
    )
};

// image box
const ImageContainer = ({ frame, time }: { frame: Record<string, any>, time: number }) => {
    return (
        <div className='max-w-[80%] max-h[60%] min-w-[60%] '>
            {frame?.data && <div className='mb-3'>
                <TextWriter text={frame.data} time={time} />
            </div>}
            <img src={frame.image} alt='Loading image' className='w-full max-h-full'></img>
        </div>
    )
};

// code block
const CodeContainer = ({ frame, time }: { frame: Record<string, any>, time: number }) => {
    // process chunks and create a writing effect
    const chunks = createChunks(frame.data, 300);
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
    )
};

// chart block
const ChartContainer = ({ frame, time }: { frame: Record<string, any>, time: number }) => {
    const chartType = frame.chartType;
    return (
        <div>
            <div className='mb-3'>
                <TextWriter text={frame.data} time={time} />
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
    )
};

// language selector dropdown
const LanguageSelectorDropdown = ({ openState, onClose }: { openState: boolean, onClose: () => void }) => {
    return (
        <DropDown openState={openState} className='max-w-[10em]' onClose={onClose}>
            {languageData.map((item, index) => (
                <div key={index} className='py-2 px-3 cursor-pointer hover:bg-[var(--primary-transparent)] border-1 border-transparent'>
                    {item.name}
                </div>
            ))}
        </DropDown>
    )
}