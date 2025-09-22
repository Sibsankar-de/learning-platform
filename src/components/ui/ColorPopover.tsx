import { useState } from "react";
import { Palette } from "lucide-react";

type ColorPopoverProps = {
  strokeColor: string;
  setStrokeColor: (color: string) => void;
  colors: string[];
};

export default function ColorPopover({ strokeColor, setStrokeColor, colors }: ColorPopoverProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative inline-block text-left">
      {/* Trigger Button */}
      <button
        onClick={() => setOpen(!open)}
        className="p-2 rounded-md text-gray-300 hover:text-white hover:bg-gray-700"
      >
        <Palette className="w-4 h-4" />
      </button>

      {/* Popover Panel */}
      {open && (
        <div className="absolute  right-0 bottom-full mb-2 w-40 flex flex-col items-center justify-center rounded-md border border-gray-700 bg-gray-800 shadow-lg z-50">
          <div className="grid grid-cols-3 gap-2 p-2">
            {colors.map((color) => (
              <button
                key={color}
                onClick={() => {
                  setStrokeColor(color);
                  setOpen(false); // close after selection
                }}
                className={`w-8 h-8 rounded-full border-2 transition-all ${
                  strokeColor === color
                    ? "border-white scale-110"
                    : "border-gray-600 hover:border-gray-400"
                }`}
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
