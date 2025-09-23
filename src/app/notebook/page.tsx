"use client";

import { useState, useRef, useEffect } from 'react';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/input';

import NotePopover from "../../components/ui/NotePopover";
import { Badge } from '../../components/ui/badge';
import { Card } from '../../components/ui/card';
import ColorPopover from '../../components/ui/ColorPopover';
import {
  Pen,
  Eraser,
  Mic,
  Type,
  Save,
  Info,
  Circle,
  Square,
  Minus,
  MoreHorizontal,
  Palette,
  RotateCcw,
  Download,
  MousePointer,
  Notebook
} from 'lucide-react';


type Tool = 'select' | 'pen' | 'eraser' | 'text' | 'microphone';
type StrokeStyle = 'solid' | 'dashed' | 'dotted';

interface TextBox {
  id: string;
  x: number;
  y: number;
  text: string;
  fontSize: number;
  color: string;
  isEditing: boolean;
  isSelected: boolean;
  width?: number;
  height?: number;
}

interface DrawingPath {
  id: string;
  points: { x: number; y: number }[];
  color: string;
  strokeWidth: number;
  strokeStyle: StrokeStyle;
  tool: 'pen' | 'eraser';
  isSelected: boolean;
  boundingBox?: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
}

interface DragState {
  isDragging: boolean;
  dragStartPos: { x: number; y: number };
  selectedElementId: string | null;
  elementType: 'text' | 'drawing' | null;
  initialElementPos: { x: number; y: number };
}

export default function BlackboardPage() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [currentTool, setCurrentTool] = useState<Tool>('pen');
  const [strokeColor, setStrokeColor] = useState('#ffffff');
  const [strokeWidth, setStrokeWidth] = useState(3);
  const [strokeStyle, setStrokeStyle] = useState<StrokeStyle>('solid');
  const [noteName, setNoteName] = useState('Untitled Note');
  const [lastModified, setLastModified] = useState(new Date());
  const [isRecording, setIsRecording] = useState(false);
  const [textBoxes, setTextBoxes] = useState<TextBox[]>([]);
  const [drawingPaths, setDrawingPaths] = useState<DrawingPath[]>([]);
  const [currentPath, setCurrentPath] = useState<DrawingPath | null>(null);
  const [canvasSize, setCanvasSize] = useState({ width: 0, height: 0 });
  const [dragState, setDragState] = useState<DragState>({
    isDragging: false,
    dragStartPos: { x: 0, y: 0 },
    selectedElementId: null,
    elementType: null,
    initialElementPos: { x: 0, y: 0 }
  });

  // Color palette
  const colors = [
    '#ffffff', '#ff6b6b', '#4ecdc4', '#45b7d1',
    '#96ceb4', '#ffeaa7', '#dda0dd', '#98d8c8',
    '#f7dc6f', '#bb8fce', '#85c1e9', '#f8c471'
  ];

  // Initialize canvas size
  useEffect(() => {
    const updateCanvasSize = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setCanvasSize({
          width: rect.width,
          height: rect.height // Account for toolbar height
        });
      }
    };

    updateCanvasSize();
    window.addEventListener('resize', updateCanvasSize);
    return () => window.removeEventListener('resize', updateCanvasSize);
  }, []);

  // Set up canvas context and redraw
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.width = canvasSize.width;
    canvas.height = canvasSize.height;

    redrawCanvas();
  }, [canvasSize, drawingPaths, textBoxes]);

  // Calculate bounding box for drawing paths
  const calculateBoundingBox = (points: { x: number; y: number }[]) => {
    if (points.length === 0) return { x: 0, y: 0, width: 0, height: 0 };

    const xs = points.map(p => p.x);
    const ys = points.map(p => p.y);
    const minX = Math.min(...xs);
    const maxX = Math.max(...xs);
    const minY = Math.min(...ys);
    const maxY = Math.max(...ys);

    return {
      x: minX - 10, // Add padding
      y: minY - 10,
      width: maxX - minX + 20,
      height: maxY - minY + 20
    };
  };

  const redrawCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw all paths
    drawingPaths.forEach(path => {
      if (path.points.length < 2) return;

      ctx.beginPath();
      ctx.strokeStyle = path.color;
      ctx.lineWidth = path.strokeWidth;
      ctx.globalCompositeOperation = path.tool === 'eraser' ? 'destination-out' : 'source-over';

      // Set line style
      if (path.strokeStyle === 'dashed') {
        ctx.setLineDash([10, 5]);
      } else if (path.strokeStyle === 'dotted') {
        ctx.setLineDash([2, 8]);
      } else {
        ctx.setLineDash([]);
      }

      ctx.moveTo(path.points[0].x, path.points[0].y);
      path.points.forEach(point => {
        ctx.lineTo(point.x, point.y);
      });
      ctx.stroke();

      // Draw selection border if selected
      if (path.isSelected && path.boundingBox) {
        ctx.globalCompositeOperation = 'source-over';
        ctx.setLineDash([5, 5]);
        ctx.strokeStyle = '#4ecdc4';
        ctx.lineWidth = 2;
        ctx.strokeRect(
          path.boundingBox.x,
          path.boundingBox.y,
          path.boundingBox.width,
          path.boundingBox.height
        );

        // Draw corner handles
        const handleSize = 8;
        const corners = [
          { x: path.boundingBox.x, y: path.boundingBox.y },
          { x: path.boundingBox.x + path.boundingBox.width, y: path.boundingBox.y },
          { x: path.boundingBox.x, y: path.boundingBox.y + path.boundingBox.height },
          { x: path.boundingBox.x + path.boundingBox.width, y: path.boundingBox.y + path.boundingBox.height }
        ];

        ctx.fillStyle = '#4ecdc4';
        corners.forEach(corner => {
          ctx.fillRect(
            corner.x - handleSize / 2,
            corner.y - handleSize / 2,
            handleSize,
            handleSize
          );
        });
      }
    });

    // Reset composition mode
    ctx.globalCompositeOperation = 'source-over';
    ctx.setLineDash([]);
  };

  // Get mouse or touch position
  const getPos = (
    e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>
  ) => {
    const canvas = e.currentTarget;
    const rect = canvas.getBoundingClientRect();

    if ("touches" in e) {
      const touch = e.touches[0];
      return {
        x: touch.clientX - rect.left,
        y: touch.clientY - rect.top,
      };
    } else {
      return {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    }
  };


  // Check if point is inside bounding box
  const isPointInBoundingBox = (point: { x: number; y: number }, box: { x: number; y: number; width: number; height: number }) => {
    return point.x >= box.x &&
      point.x <= box.x + box.width &&
      point.y >= box.y &&
      point.y <= box.y + box.height;
  };

  // Find element at position
  const findElementAtPosition = (pos: { x: number; y: number }) => {
    // Check text boxes first (they should be on top)
    for (let i = textBoxes.length - 1; i >= 0; i--) {
      const textBox = textBoxes[i];
      const textWidth = textBox.width || 100;
      const textHeight = textBox.height || 20;

      if (isPointInBoundingBox(pos, {
        x: textBox.x,
        y: textBox.y,
        width: textWidth,
        height: textHeight
      })) {
        return { type: 'text' as const, id: textBox.id };
      }
    }

    // Check drawing paths
    for (let i = drawingPaths.length - 1; i >= 0; i--) {
      const path = drawingPaths[i];
      if (path.boundingBox && isPointInBoundingBox(pos, path.boundingBox)) {
        return { type: 'drawing' as const, id: path.id };
      }
    }

    return null;
  };

  // ✅ Updated startDrawing (works on mobile + laptop)
  const startDrawing = (
    e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>
  ) => {
    e.preventDefault(); // prevent scroll on touch
    const pos = getPos(e);

    if (currentTool === "select") {
      // Clear all selections
      clearAllSelections();

      const element = findElementAtPosition(pos);

      if (element) {
        if (element.type === "text") {
          setTextBoxes(prev =>
            prev.map(box => ({
              ...box,
              isSelected: box.id === element.id,
            }))
          );

          const selectedTextBox = textBoxes.find(box => box.id === element.id);
          if (selectedTextBox) {
            setDragState({
              isDragging: true,
              dragStartPos: pos,
              selectedElementId: element.id,
              elementType: "text",
              initialElementPos: { x: selectedTextBox.x, y: selectedTextBox.y },
            });
          }
        } else if (element.type === "drawing") {
          setDrawingPaths(prev =>
            prev.map(path => ({
              ...path,
              isSelected: path.id === element.id,
              boundingBox:
                path.id === element.id
                  ? calculateBoundingBox(path.points)
                  : path.boundingBox,
            }))
          );

          const selectedPath = drawingPaths.find(path => path.id === element.id);
          if (selectedPath && selectedPath.boundingBox) {
            setDragState({
              isDragging: true,
              dragStartPos: pos,
              selectedElementId: element.id,
              elementType: "drawing",
              initialElementPos: {
                x: selectedPath.boundingBox.x,
                y: selectedPath.boundingBox.y,
              },
            });
          }
        }
      }
      return;
    }

    if (currentTool === "text") {
      handleTextClick(e);
      return;
    }

    if (currentTool !== "pen" && currentTool !== "eraser") return;

    setIsDrawing(true);

    const newPath: DrawingPath = {
      id: Date.now().toString(),
      points: [pos],
      color: currentTool === "eraser" ? "#000000" : strokeColor,
      strokeWidth: currentTool === "eraser" ? strokeWidth * 2 : strokeWidth,
      strokeStyle,
      tool: currentTool,
      isSelected: false,
    };

    setCurrentPath(newPath);
  };

  const draw = (
    e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>
  ) => {
    e.preventDefault(); // ✅ Prevent scrolling/zooming on mobile
    const pos = getPos(e); // ✅ Works for both mouse & touch

    // ✅ Handle dragging of selected elements
    if (
      currentTool === "select" &&
      dragState.isDragging &&
      dragState.selectedElementId
    ) {
      const deltaX = pos.x - dragState.dragStartPos.x;
      const deltaY = pos.y - dragState.dragStartPos.y;

      if (dragState.elementType === "text") {
        setTextBoxes(prev =>
          prev.map(box =>
            box.id === dragState.selectedElementId
              ? {
                ...box,
                x: dragState.initialElementPos.x + deltaX,
                y: dragState.initialElementPos.y + deltaY,
              }
              : box
          )
        );
      } else if (dragState.elementType === "drawing") {
        setDrawingPaths(prev =>
          prev.map(path => {
            if (path.id === dragState.selectedElementId) {
              const newPoints = path.points.map(point => ({
                x: point.x + deltaX,
                y: point.y + deltaY,
              }));
              const newBoundingBox = calculateBoundingBox(newPoints);

              return {
                ...path,
                points: newPoints,
                boundingBox: newBoundingBox,
              };
            }
            return path;
          })
        );
      }
      return;
    }

    // ✅ Handle free drawing / erasing
    if (!isDrawing || !currentPath) return;

    const updatedPath = {
      ...currentPath,
      points: [...currentPath.points, pos],
    };

    setCurrentPath(updatedPath);

    // Draw in real-time
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!ctx) return;

    ctx.strokeStyle = updatedPath.color;
    ctx.lineWidth = updatedPath.strokeWidth;
    ctx.lineCap = "round"; // ✅ makes strokes smoother
    ctx.lineJoin = "round";
    ctx.globalCompositeOperation =
      updatedPath.tool === "eraser" ? "destination-out" : "source-over";

    if (updatedPath.points.length >= 2) {
      const prevPoint = updatedPath.points[updatedPath.points.length - 2];
      ctx.beginPath();
      ctx.moveTo(prevPoint.x, prevPoint.y);
      ctx.lineTo(pos.x, pos.y);
      ctx.stroke();
    }
  };


  const stopDrawing = (
    e?: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>
  ) => {
    if (e) e.preventDefault(); // ✅ Prevent unwanted scrolling on touch

    // ✅ If in select mode and dragging → stop drag
    if (currentTool === "select" && dragState.isDragging) {
      setDragState(prev => ({ ...prev, isDragging: false }));
      setLastModified(new Date());
      return;
    }

    // ✅ If not actively drawing → do nothing
    if (!isDrawing || !currentPath) return;

    // ✅ Finalize drawing
    setIsDrawing(false);
    const pathWithBoundingBox = {
      ...currentPath,
      boundingBox: calculateBoundingBox(currentPath.points),
    };
    setDrawingPaths(prev => [...prev, pathWithBoundingBox]);
    setCurrentPath(null);
    setLastModified(new Date());
  };


  const clearAllSelections = () => {
    setTextBoxes(prev => prev.map(box => ({ ...box, isSelected: false })));
    setDrawingPaths(prev => prev.map(path => ({ ...path, isSelected: false })));
  };

  const handleTextClick = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>
  ) => {
    e.preventDefault(); // Prevent scrolling on touch
    const pos = getPos(e);
    const newTextBox: TextBox = {
      id: Date.now().toString(),
      x: pos.x,
      y: pos.y,
      text: 'Type here...',
      fontSize: 16,
      color: strokeColor,
      isEditing: true,
      isSelected: false,
      width: 100,
      height: 20
    };

    setTextBoxes(prev => [...prev, newTextBox]);
    setLastModified(new Date());
  };

  const updateTextBox = (id: string, updates: Partial<TextBox>) => {
    setTextBoxes(prev =>
      prev.map(box =>
        box.id === id ? { ...box, ...updates } : box
      )
    );
    setLastModified(new Date());
  };

  const deleteTextBox = (id: string) => {
    setTextBoxes(prev => prev.filter(box => box.id !== id));
    setLastModified(new Date());
  };

  const deleteSelectedElements = () => {
    setTextBoxes(prev => prev.filter(box => !box.isSelected));
    setDrawingPaths(prev => prev.filter(path => !path.isSelected));
    setLastModified(new Date());
  };

  // Handle keyboard events for deletion
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.key === 'Delete' || e.key === 'Backspace') && currentTool === 'select') {
        const hasSelected = textBoxes.some(box => box.isSelected) || drawingPaths.some(path => path.isSelected);
        if (hasSelected) {
          deleteSelectedElements();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [textBoxes, drawingPaths, currentTool]);

  const handleMicrophoneClick = () => {
    if (isRecording) {
      // Stop recording
      setIsRecording(false);
      console.log('Recording stopped');
    } else {
      // Start recording
      setIsRecording(true);
      console.log('Recording started');

      // Simulate recording for demo
      setTimeout(() => {
        setIsRecording(false);
        const audioIndicator: TextBox = {
          id: Date.now().toString(),
          x: 100,
          y: 100,
          text: '🎤 Audio Recording',
          fontSize: 14,
          color: '#4ecdc4',
          isEditing: false,
          isSelected: false,
          width: 120,
          height: 20
        };
        setTextBoxes(prev => [...prev, audioIndicator]);
        setLastModified(new Date());
      }, 3000);
    }
  };

  const clearCanvas = () => {
    setDrawingPaths([]);
    setTextBoxes([]);
    setLastModified(new Date());
    redrawCanvas();
  };

  const saveNote = () => {
    console.log('Saving note:', {
      name: noteName,
      drawingPaths,
      textBoxes,
      lastModified
    });
    setLastModified(new Date());
  };

  const downloadCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const link = document.createElement('a');
    link.download = `${noteName.replace(/\s+/g, '_')}.png`;
    link.href = canvas.toDataURL();
    link.click();
  };

  return (
    <div className="90vh bg-gray-900 relative overflow-hidden">
      {/* Dotted Grid Background */}
      <div className="absolute inset-0 blackboard-grid opacity-30" />

      {/* Header */}
      <div className="relative z-10 flex items-center justify-between p-4 bg-gray-800/80 backdrop-blur-sm border-b border-gray-700">
        {/* Left section */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            {/* Notebook icon */}
            <div className="w-10 h-10 sm:w-6 sm:h-6 bg-primary rounded-sm flex items-center justify-center">
              <span className="text-xs font-bold text-white">
                <Notebook className="w-6 h-6 sm:w-4 sm:h-4 " />
              </span>
            </div>

            {/* "NoteBook" text - hide on small screens */}
            <span className="text-white font-medium hidden sm:inline">NoteBook</span>
          </div>

          {/* Input field */}
          <Input
            value={noteName}
            onChange={(value: string) => setNoteName(value)}
            className="bg-gray-700 border-gray-600 text-white placeholder-gray-400 min-w-[200px] sm:min-w-[200px]"
            placeholder="Enter note name..."
          />
        </div>

        {/* Right section */}
        <div className="flex items-center gap-2">
          <Button onClick={saveNote} className="bg-primary hover:bg-primary/90 flex-row items-center justify-center">
            <Save className="w-6 h-6 rounded-full sm:w-4 sm:h-4 sm:mr-2" />
            <span className="font-medium hidden sm:inline">Save</span>
          </Button>

          {/* NotePopover - hide on small screens */}
          <div className="hidden sm:block">
            <NotePopover
              noteName={noteName}
              lastModified={lastModified}
              drawingPaths={drawingPaths}
              textBoxes={textBoxes}
            />
          </div>
        </div>
      </div>


      {/* Main Canvas Area */}
      <div
        ref={containerRef}
        className="relative flex-1 w-full
    h-[calc(100vh-210px)]   /* default desktop */
    md:h-[calc(100vh-180px)] /* tablet */
    sm:h-[calc(100vh-150px)] /* phone */
    min-h-[60vh] max-h-screen
    p-4 sm:p-6"

      >
        <canvas
          ref={canvasRef}
          className={`absolute inset-0 touch-none ${currentTool === 'select' ? 'canvas-select' :
            currentTool === 'pen' ? 'canvas-pen' :
              currentTool === 'eraser' ? 'canvas-eraser' :
                currentTool === 'text' ? 'canvas-text' :
                  'canvas-select'
            }`}
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
          onTouchStart={startDrawing}
          onTouchMove={draw}
          onTouchEnd={stopDrawing}

        />

        {/* Text Boxes */}
        {textBoxes.map((textBox) => (
          <div
            key={textBox.id}
            className={`absolute border-2 ${textBox.isSelected ? 'border-cyan-400 border-dashed' : 'border-transparent'
              }`}
            style={{
              left: textBox.x,
              top: textBox.y,
              color: textBox.color,
              fontSize: textBox.fontSize,
              minWidth: '200px',
              minHeight: '20px'
            }}
          >
            {textBox.isEditing ? (
              <input
                type="text"
                value={textBox.text}
                onChange={(e) => updateTextBox(textBox.id, { text: e.target.value })}
                onBlur={() => updateTextBox(textBox.id, { isEditing: false })}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    updateTextBox(textBox.id, { isEditing: false });
                  }
                  if (e.key === 'Delete' && textBox.text === '') {
                    deleteTextBox(textBox.id);
                  }
                }}
                className="bg-transparent border-none outline-none text-current min-w-[100px]"
                autoFocus
              />
            ) : (
              <div
                onClick={() => {
                  if (currentTool === 'text') {
                    updateTextBox(textBox.id, { isEditing: true });
                  }
                }}
                className="cursor-text hover:bg-white/10 rounded px-1"
              >
                {textBox.text}
              </div>
            )}
            {textBox.isSelected && (
              <div className="absolute -top-2 -right-2 w-4 h-4 bg-cyan-400 rounded-full border-2 border-gray-900"></div>
            )}
          </div>
        ))}
      </div>

      {/* Bottom Toolbar */}
      <div className=" z-10 p-3 md:p-6.5 lg:p-6.5">
        {/* Desktop Toolbar */}
        <div className="hidden absolute
    bottom-12 left-1/4 
    lg:bottom-12 lg:left-1/4  
    md:bottom-20 md:left-1/2  
    md:flex items-center justify-center">
          <Card className="bg-gray-900/80 border-gray-700 p-2">
            <div className="flex items-center gap-1">
              {/* Selection Tool */}
              <Button
                variant={currentTool === 'select' ? 'none' : 'outline'}
                onClick={() => setCurrentTool('select')}
                className={currentTool === 'select' ? 'bg-primary' : 'text-gray-300 hover:text-white hover:bg-gray-700'}
              >
                <MousePointer className="w-4 h-4" />
              </Button>

              <div className="w-px h-6 bg-gray-600 mx-2" />

              {/* Drawing Tools */}
              <Button
                variant={currentTool === 'pen' ? 'none' : 'outline'}
                onClick={() => setCurrentTool('pen')}
                className={currentTool === 'pen' ? 'bg-primary' : 'text-gray-300 hover:text-white hover:bg-gray-700'}
              >
                <Pen className="w-4 h-4" />
              </Button>

              <Button
                variant={currentTool === 'eraser' ? 'none' : 'outline'}
                onClick={() => setCurrentTool('eraser')}
                className={currentTool === 'eraser' ? 'bg-primary' : 'text-gray-300 hover:text-white hover:bg-gray-700'}
              >
                <Eraser className="w-4 h-4" />
              </Button>

              <div className="w-px h-6 bg-gray-600 mx-2" />

              {/* Text Tool */}
              <Button
                variant={currentTool === 'text' ? 'none' : 'outline'}
                onClick={() => setCurrentTool('text')}
                className={currentTool === 'text' ? 'bg-primary' : 'text-gray-300 hover:text-white hover:bg-gray-700'}
              >
                <Type className="w-4 h-4" />
              </Button>

              {/* Microphone Tool */}
              <Button
                variant={isRecording ? 'destructive' : 'outline'}
                onClick={handleMicrophoneClick}
                className={isRecording ? 'bg-red-600 hover:bg-red-700' : 'text-gray-300 hover:text-white hover:bg-gray-700'}
              >
                <Mic className="w-4 h-4" />
              </Button>

              <div className="w-px h-6 bg-gray-600 mx-2" />

              {/* Color Palette */}
              <div className="flex items-center gap-1">
                {colors.slice(0, 8).map((color) => (
                  <button
                    key={color}
                    onClick={() => setStrokeColor(color)}
                    className={`w-6 h-6 rounded-full border-2 transition-all ${strokeColor === color ? 'border-white scale-110' : 'border-gray-600 hover:border-gray-400'
                      }`}
                    style={{ backgroundColor: color }}
                  />
                ))}

                <ColorPopover
                  strokeColor={strokeColor}
                  setStrokeColor={setStrokeColor}
                  colors={["#ffffff", "#ff0000", "#00ff00", "#0000ff", "#ffff00", "#00ffff"]}
                />
              </div>

              <div className="w-px h-6 bg-gray-600 mx-2" />

              {/* Stroke Width */}
              <div className="flex items-center gap-2">
                <Circle
                  className="w-2 h-2 text-gray-400 cursor-pointer hover:text-white"
                  onClick={() => setStrokeWidth(1)}
                  fill={strokeWidth === 1 ? 'currentColor' : 'none'}
                />
                <Circle
                  className="w-3 h-3 text-gray-400 cursor-pointer hover:text-white"
                  onClick={() => setStrokeWidth(3)}
                  fill={strokeWidth === 3 ? 'currentColor' : 'none'}
                />
                <Circle
                  className="w-4 h-4 text-gray-400 cursor-pointer hover:text-white"
                  onClick={() => setStrokeWidth(6)}
                  fill={strokeWidth === 6 ? 'currentColor' : 'none'}
                />
              </div>

              <div className="w-px h-6 bg-gray-600 mx-2" />

              {/* More Actions */}
              <Button
                variant="outline"
                onClick={clearCanvas}
                className="text-gray-300 hover:text-white hover:bg-gray-700"
              >
                <RotateCcw className="w-4 h-4" />
              </Button>

              <Button
                variant="outline"
                onClick={downloadCanvas}
                className="text-gray-300 hover:text-white hover:bg-gray-700"
              >
                <Download className="w-4 h-4" />
              </Button>
            </div>
          </Card>
        </div>

        {/* Mobile Toolbar */}

        <div className="absolute bottom-9 md:hidden justify-center">
          <Card className="bg-gray-900/80 border-gray-700 p-2 rounded-full flex-row justify-center items-center gap-4 shadow-lg">
            <Button
              variant={currentTool === 'pen' ? 'none' : 'outline'}
              onClick={() => setCurrentTool('pen')}
              className={`p-2 rounded-full ${currentTool === 'pen' ? 'bg-primary' : 'text-gray-300 hover:text-white hover:bg-gray-700'}`}
            >
              <Pen className="w-6 h-6" />
            </Button>

            <Button
              variant={currentTool === 'eraser' ? 'none' : 'outline'}
              onClick={() => setCurrentTool('eraser')}
              className={`p-2 rounded-full ${currentTool === 'eraser' ? 'bg-primary' : 'text-gray-300 hover:text-white hover:bg-gray-700'}`}
            >
              <Eraser className="w-6 h-6" />
            </Button>

            <Button
              variant={currentTool === 'text' ? 'none' : 'outline'}
              onClick={() => setCurrentTool('text')}
              className={`p-2 rounded-full ${currentTool === 'text' ? 'bg-primary' : 'text-gray-300 hover:text-white hover:bg-gray-700'}`}
            >
              <Type className="w-6 h-6" />
            </Button>

            <Button
              variant={isRecording ? 'destructive' : 'outline'}
              onClick={handleMicrophoneClick}
              className={`p-2 rounded-full ${isRecording ? 'bg-red-600 hover:bg-red-700' : 'text-gray-300 hover:text-white hover:bg-gray-700'}`}
            >
              <Mic className="w-6 h-6" />
            </Button>
            <Button
              variant="outline"
              onClick={clearCanvas}
              className="p-2 rounded-full text-gray-300 hover:text-white hover:bg-gray-700"
            >
              <RotateCcw className="w-6 h-6" />
            </Button>
            <Button
              variant="outline"
              onClick={downloadCanvas}
              className="p-2 rounded-full text-gray-300 hover:text-white hover:bg-gray-700"
            >
              <Download className="w-6 h-6" />
            </Button>
          </Card>
        </div>
      </div>


      {/* Recording Indicator */}
      {isRecording && (
        <div className="absolute top-20 left-1/2 transform -translate-x-1/2 z-20">
          <Badge variant="destructive" className="animate-pulse">
            <Mic className="w-3 h-3 mr-1" />
            Recording...
          </Badge>
        </div>
      )}

      {/* Selection Instructions */}
      {currentTool === 'select' && (
        <div className="absolute top-20 left-4 z-20">
          <Badge className="bg-cyan-600 hover:bg-cyan-700">
            <MousePointer className="w-3 h-3 mr-1" />
            Select & Move Mode - Click elements to select, drag to move, Delete key to remove
          </Badge>
        </div>
      )}
    </div>
  );
}