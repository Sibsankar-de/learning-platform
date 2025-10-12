import { cn } from "./utils"

export const Loader = ({ size = 20, className, stroke = 2 }: { size?: number, className?: string, stroke?: number }) => {
    return (
        <div className={cn("border-white/30 border-t-white rounded-full animate-spin", className)} style={{ width: size, height: size, borderWidth: `${stroke}px` }}></div>
    )
};

// three dot spinner
const ThreeDotSpinner = ({
    dotSize = 12,
    gap = 8,
    ariaLabel = "Loading",
}: {
    dotSize?: number;
    gap?: number;
    ariaLabel?: string;
}) => {
    // Inline style for dot size and gap to keep component flexible
    const dotStyle: React.CSSProperties = {
        width: `${dotSize}px`,
        height: `${dotSize}px`,
    };
    const containerStyle: React.CSSProperties = {
        gap: `${gap}px`,
    };

    return (
        <div
            role="status"
            aria-label={ariaLabel}
            className="inline-flex items-end"
            style={containerStyle}
        >
            {/* Dot 1 */}
            <span
                className="rounded-full bg-gradient-to-br from-purple-500 via-purple-600 to-gray-400 animate-bounce"
                style={{
                    ...dotStyle,
                    // staggered delays so dots bounce sequentially
                    animationDelay: "0s",
                    // keep animation smooth & infinite
                    animationDuration: "0.9s",
                    animationTimingFunction: "cubic-bezier(.2,.9,.3,1)",
                    animationIterationCount: "infinite",
                }}
            />
            {/* Dot 2 */}
            <span
                className="rounded-full bg-gradient-to-br from-purple-500 via-purple-600 to-gray-400 animate-bounce"
                style={{
                    ...dotStyle,
                    animationDelay: "0.12s",
                    animationDuration: "0.9s",
                    animationTimingFunction: "cubic-bezier(.2,.9,.3,1)",
                    animationIterationCount: "infinite",
                }}
            />
            {/* Dot 3 */}
            <span
                className="rounded-full bg-gradient-to-br from-purple-500 via-purple-600 to-gray-400 animate-bounce"
                style={{
                    ...dotStyle,
                    animationDelay: "0.24s",
                    animationDuration: "0.9s",
                    animationTimingFunction: "cubic-bezier(.2,.9,.3,1)",
                    animationIterationCount: "infinite",
                }}
            />

            {/* Hide the default "animate-bounce" keyframe offset difference on small elements by slightly adjusting transform origin.
          If you want a taller bounce, adjust animationDuration and the dotSize/gap props above. */}
        </div>
    );
};

export default ThreeDotSpinner;

