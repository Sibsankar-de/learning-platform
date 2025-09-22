"use client";

import { useState } from "react";
import { Info } from "lucide-react";

type NotePopoverProps = {
  noteName: string;
  lastModified: Date;
  drawingPaths: { isSelected: boolean }[];
  textBoxes: { isSelected: boolean }[];
};

export default function NotePopover({ noteName, lastModified, drawingPaths, textBoxes }: NotePopoverProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative inline-block text-left">
      {/* Trigger Button */}
      <button
        onClick={() => setOpen(!open)}
        className="border border-gray-600 bg-gray-700 hover:bg-gray-600 p-2 rounded-md"
      >
        <Info className="w-4 h-4 text-white" />
      </button>

      {/* Popover Panel */}
      {open && (
        <div className="absolute right-0 mt-2 w-80 rounded-md border border-gray-700 bg-gray-800 text-white shadow-lg z-50">
          <div className="p-4 space-y-3">
            <div>
              <h4 className="font-medium text-primary">Note Information</h4>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-400">Name:</span>
                <span>{noteName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Last Modified:</span>
                <span>{lastModified.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Elements:</span>
                <span>{drawingPaths.length + textBoxes.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Drawings:</span>
                <span>{drawingPaths.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Text Boxes:</span>
                <span>{textBoxes.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Selected:</span>
                <span>
                  {textBoxes.filter((box) => box.isSelected).length +
                    drawingPaths.filter((path) => path.isSelected).length}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
