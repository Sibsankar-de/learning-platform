"use client";

import { visit } from "unist-util-visit";
import { h } from "hastscript";
import type { Root, ElementContent } from "hast";

interface Highlight {
    text: string;
    occurrence: number;
    color?: string;
}

interface Options {
    highlights?: Highlight[];
}

export default function rehypeHighlightText(options?: Options) {
    const { highlights = [] } = options || {};

    return (tree: Root) => {
        visit(tree, "element", (node: any) => {
            if (!node.children || !Array.isArray(node.children)) return;

            // Flatten all text nodes inside this element
            const textNodes: { node: any; parent: any; index: number }[] = [];
            let fullText = "";

            // Use a stack instead of recursion
            const stack: { children: ElementContent[]; parent: any }[] = [
                { children: node.children, parent: node },
            ];

            while (stack.length) {
                const { children, parent } = stack.pop()!;
                children.forEach((child, i) => {
                    if (!child) return;
                    if (child.type === "text") {
                        textNodes.push({ node: child, parent, index: i });
                        fullText += child.value;
                    } else if (child.type === "element" && Array.isArray(child.children)) {
                        stack.push({ children: child.children, parent: child });
                    }
                });
            }

            if (!fullText) return;

            // Process each highlight
            for (const { text, occurrence, color = "#f8ff00" } of highlights) {
                if (!text) continue;

                const escaped = text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
                const regex = new RegExp(escaped, "gi");

                let matchCount = 0;
                let match;

                while ((match = regex.exec(fullText)) !== null) {
                    matchCount++;
                    if (matchCount !== occurrence) continue;

                    const start = match.index;
                    const end = start + match[0].length;

                    // Highlight across text nodes
                    let pos = 0;
                    for (const { node: textNode, parent, index } of textNodes) {
                        const len = textNode.value.length;
                        const nodeStart = pos;
                        const nodeEnd = pos + len;
                        pos = nodeEnd;

                        if (nodeEnd <= start || nodeStart >= end) continue;

                        const localStart = Math.max(0, start - nodeStart);
                        const localEnd = Math.min(len, end - nodeStart);

                        const before = textNode.value.slice(0, localStart);
                        const middle = textNode.value.slice(localStart, localEnd);
                        const after = textNode.value.slice(localEnd);

                        const replacement: ElementContent[] = [];
                        if (before) replacement.push({ type: "text", value: before });
                        if (middle)
                            replacement.push(
                                h("mark", { style: `background-color:${color}` }, middle)
                            );
                        if (after) replacement.push({ type: "text", value: after });

                        // Replace node safely
                        parent.children.splice(index, 1, ...replacement);
                    }

                    break; // only highlight the matched occurrence
                }
            }
        });
    };
}
