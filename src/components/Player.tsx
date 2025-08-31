"use client";

import React from 'react'
import { Stage, Layer, Rect } from 'react-konva';
import { Html } from 'react-konva-utils';

export const Player = () => {
    return (
        <div className='border-1 w-fit'>
            <Stage width={890} height={500}>
                <Layer>
                    <TextContainer frame={{ text: "Hello world" }} />
                </Layer>
            </Stage>
        </div>
    )
}

const TextContainer = ({ frame }: { frame: Record<string, any> }) => {
    return (
        <Html>

        </Html>
    )
}
