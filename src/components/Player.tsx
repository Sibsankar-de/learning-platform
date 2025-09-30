"use client";

import React, { KeyboardEventHandler, useEffect, useRef, useState } from 'react'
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



    // handle bottom controll buttons
    const [isHover, setIsHover] = useState(true);
    const [isAutoCloseControllers, setIsAutoCloseControllers] = useState(false);
    const [isPaused, setIsPaused] = useState(true);
    const [isReplay, setIsReplay] = useState(false);
    const [frameSkipDirection, setFrameSkipDirection] = useState({ left: false, right: false });
    const [isCaptionOpen, setIsCaptionOpen] = useState(false);
    const [isAudioOpen, setIsAudioOpen] = useState(false);
    const [isMuted, setIsMuted] = useState(false);
    const [isBuffering, setIsBuffering] = useState(false);

    // hover controll

    // handle hover timeout
    useEffect(() => {
        if (isBuffering || !isAutoCloseControllers) return;
        if (isHover) {
            const timeOut = setTimeout(() => setIsHover(false), 3000);
            return () => clearTimeout(timeOut);
        }
    }, [isHover, isAutoCloseControllers]);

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
    const [currentScreenFrameIndex, setCurrentScreenFrameIndex] = useState(0);
    const [currentFrameTimeLeft, setCurrentFrameTimeLeft] = useState<number>(-1);
    const [currentFramePosition, setCurrentFramePosition] = useState({ x: 0, y: 0 });
    const [isEndStage, setIsEndStage] = useState(false);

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
        if (currentScreenFrameIndex >= visualFrames.length && !isEndStage && currentFrameTimeLeft === 0) {
            setIsBuffering(true);
            return;
        }

        // if timer already running, wait
        if (currentFrameTimeLeft > 0) return;

        // setup frame content
        const content = visualFrames[currentScreenFrameIndex];
        if (!content || !content.positionTimeline || !content.positionTimeline[0]) return;

        const time = content.positionTimeline[0].time;
        setIsBuffering(false);
        setCurrentFramePosition({ x: 0, y: 0 });
        setCurrentFrameTimeLeft(time);
        setCurrentScreenContent(content);
        setCurrentContentTime(time);

        // controller handle
        if (!isAutoCloseControllers)
            setIsAutoCloseControllers(true);

        // prepare for next frame
        setCurrentScreenFrameIndex(prev => prev + 1);

        // update skip direction
        setFrameSkipDirection({
            left: currentScreenFrameIndex > 0,
            right: currentScreenFrameIndex < visualFrames.length - 1
        });
    }, [visualFrames, currentFrameTimeLeft, isPaused, currentScreenFrameIndex]);

    // frame timer countdown
    useEffect(() => {
        if (currentFrameTimeLeft <= 0 || isPaused || isBuffering) return;
        const interval = setInterval(() => {
            if (currentFrameTimeLeft === 2 && !isEndStage) setCurrentFramePosition({ x: -1, y: -1 });
            setCurrentFrameTimeLeft(prev => (prev > 0 ? prev - 1 : 0));
        }, 1000);
        return () => clearInterval(interval);
    }, [currentFrameTimeLeft, isPaused, isBuffering, isEndStage]);

    // update the end stage status
    useEffect(() => {
        if (currentScreenContent?.stage === "SUMMARY") {
            setIsEndStage(true);
        }
    }, [currentScreenContent]);

    // auto pause at SUMMARY end
    useEffect(() => {
        if (!currentScreenContent) return;
        if (isEndStage && currentFrameTimeLeft === 0) {
            setIsReplay(true);
            setIsPaused(true);
            setIsAutoCloseControllers(false);
            setIsHover(true);
        } else {
            setIsReplay(false);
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

    // handle replay from start
    const handleReplay = () => {
        setScreenTimer(0);
        setCurrentScreenContent(null);
        setCurrentScreenFrameIndex(0);
        setCurrentFramePosition({ x: 0, y: 0 });
        setCurrentFrameTimeLeft(0);
        setIsEndStage(false);
        setIsReplay(false);
        setIsPaused(false);
    };

    // handle frame skip
    const handleFrameSkip = (direction: string) => {
        if (direction === 'left' && frameSkipDirection.left) {
            setCurrentScreenFrameIndex(prev => (prev > 1 ? prev - 2 : 0));
            setCurrentFrameTimeLeft(0);
        }
        if (direction === 'right' && frameSkipDirection.right) {
            setCurrentFrameTimeLeft(0);
        }
    };

    // handle key events
    const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
        if (e.code === 'Space' || e.code === 'KeyK') {
            e.preventDefault();
            setIsPaused(prev => !prev);
            if (!isAutoCloseControllers)
                setIsAutoCloseControllers(true);
            setIsHover(true);
        }
        if (e.code === 'ArrowRight') {
            e.preventDefault();
            handleFrameSkip('right');
            if (!isAutoCloseControllers)
                setIsAutoCloseControllers(true);
            setIsHover(true);
        }
        if (e.code === 'ArrowLeft') {
            e.preventDefault();
            handleFrameSkip('left');
            if (!isAutoCloseControllers)
                setIsAutoCloseControllers(true);
            setIsHover(true);
        }
        if (e.code === 'KeyM') {
            e.preventDefault();
            setIsMuted(prev => !prev);
            if (!isAutoCloseControllers)
                setIsAutoCloseControllers(true);
            setIsHover(true);
        }
        if (e.code === 'KeyC') {
            e.preventDefault();
            setIsCaptionOpen(prev => !prev);
            if (!isAutoCloseControllers)
                setIsAutoCloseControllers(true);
            setIsHover(true);
        }
        if (e.code === 'KeyL') {
            e.preventDefault();
            setIsAudioOpen(prev => !prev);
            if (!isAutoCloseControllers)
                setIsAutoCloseControllers(true);
            setIsHover(true);
        }
        if (e.code === 'KeyF') {
            e.preventDefault();
            if (isFullScreen) {
                handleMinimize();
            } else {
                handleMaximize();
            }
            if (!isAutoCloseControllers)
                setIsAutoCloseControllers(true);
            setIsHover(true);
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
            onMouseLeave={() => isAutoCloseControllers && setIsHover(false)}
            onMouseMove={() => setIsHover(true)}
            onContextMenu={(e) => e.preventDefault()}
            onClick={() => setIsHover(true)}
            onKeyDown={handleKeyDown}
            tabIndex={0}
        >

            {/* player canvas */}
            <Stage
                width={canvasProps.width}
                height={canvasProps.height}
                draggable={false}
                className={cn('bg-gray-800 text-white pointer-events-none select-none overflow-hidden', !isFullScreen && 'rounded-lg')}
            >
                <Layer
                    width={canvasProps.width}
                    height={canvasProps.height}
                >
                    <Html>
                        {currentScreenContent &&
                            <AutoScrollContent
                                key={`${currentScreenContent.id}-${currentContentTime}-${currentScreenContent.type}`}
                                canvasHeight={canvasProps.height}
                                className='w-full h-full p-[20px] flex flex-start justify-center overflow-hidden whitespace-pre-wrap duration-600 transition-all'
                                style={{ transform: currentFramePosition.y === -1 ? `translateY(-120%)` : `translateY(0)` }}
                            >
                                {currentScreenContent?.type === 'text' &&
                                    <TextContainer frame={currentScreenContent.content} time={currentContentTime} isPaused={isPaused} />
                                }
                                {currentScreenContent?.type === 'image' &&
                                    <ImageContainer frame={currentScreenContent.content} time={currentContentTime} isPaused={isPaused} />
                                }
                                {currentScreenContent?.type === 'code' &&
                                    <CodeContainer frame={currentScreenContent.content} time={currentContentTime} isPaused={isPaused} />
                                }
                                {currentScreenContent?.type === 'chart' &&
                                    <ChartContainer frame={currentScreenContent.content} time={currentContentTime} isPaused={isPaused} />
                                }
                                {currentScreenContent?.type === 'table' &&
                                    <TextContainer frame={currentScreenContent.content} time={currentContentTime} isPaused={isPaused} />
                                }
                            </AutoScrollContent>
                        }
                    </Html>
                </Layer>
            </Stage>

            {/* player controller */}
            <div className={cn('player-hover-backdrop absolute z-35 top-0 left-0 w-full h-full rounded-lg transition-all duration-300', (isHover || isBuffering) ? 'opacity-100' : 'opacity-0')}>
                {!isBuffering &&
                    <div className='flex justify-center items-center w-full h-full gap-3'>
                        <Button variant='none' className='backdrop-blur-3xl p-0 w-10 h-10 justify-center' tooltip='1 frame backward' disabled={!frameSkipDirection.left} onClick={() => handleFrameSkip('left')}>
                            <RotateCcw size={20} color='var(--text-light)' />
                        </Button>
                        {isReplay
                            ? <Button variant='none' className='backdrop-blur-3xl p-0 w-15 h-15 justify-center' onClick={handleReplay} tooltip='Replay'>
                                <Repeat size={30} fill='var(--text-light)' color='var(--text-light)' />
                            </Button>
                            : <Button variant='none' className='backdrop-blur-3xl p-0 w-15 h-15 justify-center' tooltip={isPaused ? 'Play (k)' : 'Pause (k)'} onClick={() => setIsPaused(!isPaused)}>
                                {isPaused
                                    ? <Play size={30} fill='var(--text-light)' color='var(--text-light)' />
                                    : <Pause size={30} fill='var(--text-light)' color='var(--text-light)' />
                                }
                            </Button>
                        }
                        <Button variant='none' className='backdrop-blur-3xl p-0 w-10 h-10 justify-center' tooltip='1 frame forward' disabled={!frameSkipDirection.right} onClick={() => handleFrameSkip('right')}>
                            <RotateCw size={20} color='var(--text-light)' />
                        </Button>
                    </div>
                }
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
                            <Button variant='none' className='backdrop-blur-3xl p-0 w-10 h-10 justify-center' tooltip='Caption (c)' onClick={() => setIsCaptionOpen(!isCaptionOpen)} disabled={isBuffering}>
                                <FaClosedCaptioning size={20} color='var(--text-light)' />
                            </Button>
                        </div>
                        <div>
                            <div className='flex items-end justify-end'>
                                <LanguageSelectorDropdown openState={isAudioOpen} onClose={() => setIsAudioOpen(false)} />
                            </div>
                            <Button variant='none' className='backdrop-blur-3xl p-0 w-10 h-10 justify-center' tooltip='Audio language (l)' onClick={() => setIsAudioOpen(!isAudioOpen)} disabled={isBuffering}>
                                <Music size={20} color='var(--text-light)' />
                            </Button>
                        </div>

                        <Button variant='none' className='backdrop-blur-3xl p-0 w-10 h-10 justify-center' tooltip={isMuted ? 'Unmute (m)' : 'Mute (m)'} onClick={() => setIsMuted(!isMuted)}>
                            {isMuted ?
                                <VolumeX size={20} color='var(--text-light)' />
                                : <Volume2 size={20} color='var(--text-light)' />
                            }
                        </Button>

                        <Button variant='none' className='backdrop-blur-3xl p-0 w-10 h-10 justify-center' tooltip={isFullScreen ? 'Minimize (f)' : 'Maximize (f)'} onClick={isFullScreen ? handleMinimize : handleMaximize}>
                            {isFullScreen ?
                                <Minimize size={20} color='var(--text-light)' />
                                : <Maximize size={20} color='var(--text-light)' />
                            }
                        </Button>
                    </div>
                </div>
                {isBuffering && <div className='flex justify-center items-center h-full'><Loader size={50} /></div>}
            </div>
        </div>
    )
};

// handle automatic scroll
function AutoScrollContent({
    children,
    canvasHeight,
    className,
    style
}: {
    children: React.ReactNode;
    canvasHeight: number;
    className?: string;
    style?: Record<string, any>
}) {
    const containerRef = useRef<HTMLDivElement>(null);
    const innerRef = useRef<HTMLDivElement>(null);
    const [translateY, setTranslateY] = useState(0);

    useEffect(() => {
        const el = innerRef.current;
        if (!el) return;

        const resizeObserver = new ResizeObserver(() => {
            const contentHeight = el.scrollHeight;

            if (contentHeight > canvasHeight) {
                // Shift upward so bottom sits at ~60% of canvas
                const offset = contentHeight - canvasHeight * 0.6;
                setTranslateY(-offset);
            } else {
                setTranslateY(0);
            }
        });

        resizeObserver.observe(el);
        return () => resizeObserver.disconnect();
    }, [canvasHeight]);

    return (
        <div
            ref={containerRef}
            className={className}
            style={{
                overflow: "hidden", // user can't scroll manually
                position: "relative",
                ...(style || {})
            }}
        >
            <div
                ref={innerRef}
                style={{
                    transform: `translateY(${translateY}px)`,
                    transition: "transform 0.3s ease-out",
                }}
            >
                {children}
            </div>
        </div>
    );
}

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
const TextWriter = ({ text, time, isPaused }: { text: string, time: number, isPaused: boolean }) => {
    const chunks = createChunks(text);

    const totalChars = chunks.join("").length;

    const [typedChunks, setTypedChunks] = useState<string[]>([]); // finalized chunks
    const [currentChunk, setCurrentChunk] = useState<string>(""); // chunk being typed
    const [chunkIndex, setChunkIndex] = useState(0);
    const [charIndex, setCharIndex] = useState(0);

    useEffect(() => {
        if (chunkIndex >= chunks.length || isPaused) return;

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
    }, [charIndex, chunkIndex, chunks, time, totalChars, currentChunk, isPaused]);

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
const TextContainer = ({ frame, time, isPaused }: { frame: Record<string, any>, time: number, isPaused: boolean }) => {

    return (
        <div className='max-w-80%'>
            <TextWriter text={frame?.data} time={time} isPaused={isPaused} />
        </div>
    )
};

// image box
const ImageContainer = ({ frame, time, isPaused }: { frame: Record<string, any>, time: number, isPaused: boolean }) => {
    return (
        <div className='max-w-[80%] max-h[60%] min-w-[60%] '>
            {frame?.data && <div className='mb-3'>
                <TextWriter text={frame.data} time={time} isPaused={isPaused} />
            </div>}
            <img src={frame.image} alt='Loading image' className='w-full max-h-full'></img>
        </div>
    )
};

// code block
const CodeContainer = ({ frame, time, isPaused }: { frame: Record<string, any>, time: number, isPaused: boolean }) => {
    // process chunks and create a writing effect
    const chunks = createChunks(frame.data, 300);
    const [displayedText, setDisplayedText] = useState("");
    const [chunkIndex, setChunkIndex] = useState(0);
    const [charIndex, setCharIndex] = useState(0);

    useEffect(() => {
        if (chunkIndex >= chunks.length || isPaused) return; // stop when all chunks are done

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
const ChartContainer = ({ frame, time, isPaused }: { frame: Record<string, any>, time: number, isPaused: boolean }) => {
    const chartType = frame.chartType;
    return (
        <div>
            <div className='mb-3'>
                <TextWriter text={frame.data} time={time} isPaused={isPaused} />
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