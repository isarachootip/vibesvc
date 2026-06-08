"use client";

import { useRef, useState, useEffect } from "react";
import { Button } from "./ui-components";

interface SignatureCanvasProps {
    onClear?: () => void;
    onSave?: (signatureDataUrl: string) => void;
    width?: number | string;
    height?: number | string;
}

export function SignatureCanvas({ onClear, onSave, width = "100%", height = 200 }: SignatureCanvasProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [isDrawing, setIsDrawing] = useState(false);
    const [hasDrawn, setHasDrawn] = useState(false);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (canvas) {
            // Setup canvas context
            const ctx = canvas.getContext("2d");
            if (ctx) {
                ctx.strokeStyle = "#000000";
                ctx.lineWidth = 2;
                ctx.lineCap = "round";
                ctx.lineJoin = "round";
            }
            
            // Adjust canvas to match container size to prevent stretching
            const resizeCanvas = () => {
                const parent = canvas.parentElement;
                if (parent) {
                    canvas.width = parent.clientWidth;
                    // height is fixed at 200 via CSS/style mostly, but we can respect it if we want
                }
            };
            
            window.addEventListener('resize', resizeCanvas);
            resizeCanvas();
            return () => window.removeEventListener('resize', resizeCanvas);
        }
    }, []);

    const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        setIsDrawing(true);
        setHasDrawn(true);

        const rect = canvas.getBoundingClientRect();
        let clientX = 0;
        let clientY = 0;

        if ('touches' in e) {
            clientX = e.touches[0].clientX;
            clientY = e.touches[0].clientY;
        } else {
            clientX = (e as React.MouseEvent).clientX;
            clientY = (e as React.MouseEvent).clientY;
        }

        ctx.beginPath();
        ctx.moveTo(clientX - rect.left, clientY - rect.top);
    };

    const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
        if (!isDrawing) return;

        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const rect = canvas.getBoundingClientRect();
        let clientX = 0;
        let clientY = 0;

        if ('touches' in e) {
            // Prevent scrolling while drawing on touch devices
            e.preventDefault();
            clientX = e.touches[0].clientX;
            clientY = e.touches[0].clientY;
        } else {
            clientX = (e as React.MouseEvent).clientX;
            clientY = (e as React.MouseEvent).clientY;
        }

        ctx.lineTo(clientX - rect.left, clientY - rect.top);
        ctx.stroke();
    };

    const stopDrawing = () => {
        setIsDrawing(false);
        const canvas = canvasRef.current;
        if (canvas) {
            const ctx = canvas.getContext("2d");
            if (ctx) ctx.closePath();
        }
    };

    const handleClear = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (ctx) {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.beginPath();
        }
        setHasDrawn(false);
        if (onClear) onClear();
    };

    const handleSave = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        if (onSave) {
            onSave(canvas.toDataURL("image/png"));
        }
    };

    return (
        <div className="flex flex-col gap-2 w-full">
            <div 
                className="border-2 border-dashed border-slate-300 rounded-lg bg-slate-50 relative overflow-hidden"
                style={{ width, height }}
            >
                {!hasDrawn && (
                    <div className="absolute inset-0 flex items-center justify-center text-slate-400 pointer-events-none select-none">
                        Sign here
                    </div>
                )}
                <canvas
                    ref={canvasRef}
                    height={typeof height === 'number' ? height : 200}
                    className="w-full h-full cursor-crosshair touch-none"
                    onMouseDown={startDrawing}
                    onMouseMove={draw}
                    onMouseUp={stopDrawing}
                    onMouseLeave={stopDrawing}
                    onTouchStart={startDrawing}
                    onTouchMove={draw}
                    onTouchEnd={stopDrawing}
                />
            </div>
            <div className="flex justify-between items-center text-sm text-slate-500">
                <span>By signing, you confirm receipt of your product.</span>
                <Button variant="ghost" size="sm" onClick={handleClear} type="button">
                    Clear Signature
                </Button>
            </div>
        </div>
    );
}
