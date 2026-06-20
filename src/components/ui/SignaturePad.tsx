import { useRef, useState, useEffect } from "react";
import { Button } from "./button";
import { Eye, RotateCcw, Upload, Edit3 } from "lucide-react";

interface SignaturePadProps {
  value?: string; // Base64 data URL
  onChange: (value: string) => void;
  label?: string;
}

export function SignaturePad({ value, onChange, label }: SignaturePadProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [activeTab, setActiveTab] = useState<"draw" | "upload">(value?.startsWith("data:image") ? "draw" : "draw");
  const [hasDrawn, setHasDrawn] = useState(!!value);
  const [fileName, setFileName] = useState<string>("");

  useEffect(() => {
    if (activeTab === "draw" && canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.strokeStyle = "#1a2a52"; // Navy stroke
        ctx.lineWidth = 2.5;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
      }

      // If we have a value and canvas is mounted, load it (only if not drawn in this session yet)
      if (value && value.startsWith("data:image") && !hasDrawn) {
        const img = new Image();
        img.onload = () => {
          ctx?.drawImage(img, 0, 0, canvas.width, canvas.height);
          setHasDrawn(true);
        };
        img.src = value;
      }
    }
  }, [activeTab, value]);

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const coords = getEventCoords(e, canvas);
    ctx.beginPath();
    ctx.moveTo(coords.x, coords.y);
    setIsDrawing(true);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const coords = getEventCoords(e, canvas);
    ctx.lineTo(coords.x, coords.y);
    ctx.stroke();
    setHasDrawn(true);
  };

  const stopDrawing = () => {
    if (!isDrawing) return;
    setIsDrawing(false);
    saveCanvas();
  };

  const getEventCoords = (
    e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>,
    canvas: HTMLCanvasElement
  ) => {
    const rect = canvas.getBoundingClientRect();
    // Support touch events
    if ("touches" in e) {
      if (e.touches.length === 0) return { x: 0, y: 0 };
      return {
        x: e.touches[0].clientX - rect.left,
        y: e.touches[0].clientY - rect.top,
      };
    } else {
      return {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    }
  };

  const clearCanvas = () => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasDrawn(false);
    onChange("");
  };

  const saveCanvas = () => {
    if (!canvasRef.current || !hasDrawn) return;
    const canvas = canvasRef.current;
    const dataUrl = canvas.toDataURL("image/png");
    onChange(dataUrl);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          onChange(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-2">
      {label && (
        <span className="text-xs font-semibold uppercase tracking-[0.16em] text-navy/70">
          {label}
        </span>
      )}
      
      <div className="border border-border bg-card p-4 rounded-sm shadow-sm space-y-3">
        {/* Tab selector */}
        <div className="flex gap-2 border-b border-border pb-2">
          <button
            type="button"
            onClick={() => setActiveTab("draw")}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium uppercase tracking-[0.1em] border-b-2 transition-colors ${
              activeTab === "draw"
                ? "border-gold text-navy"
                : "border-transparent text-muted-foreground hover:text-navy"
            }`}
          >
            <Edit3 size={14} /> Draw Signature
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("upload")}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium uppercase tracking-[0.1em] border-b-2 transition-colors ${
              activeTab === "upload"
                ? "border-gold text-navy"
                : "border-transparent text-muted-foreground hover:text-navy"
            }`}
          >
            <Upload size={14} /> Upload Image
          </button>
        </div>

        {activeTab === "draw" ? (
          <div className="space-y-2">
            <div className="relative border border-dashed border-border/80 bg-ivory rounded-sm overflow-hidden h-40">
              <canvas
                ref={canvasRef}
                width={500}
                height={160}
                onMouseDown={startDrawing}
                onMouseMove={draw}
                onMouseUp={stopDrawing}
                onMouseLeave={stopDrawing}
                onTouchStart={startDrawing}
                onTouchMove={draw}
                onTouchEnd={stopDrawing}
                className="w-full h-full cursor-crosshair touch-none"
              />
              {!hasDrawn && (
                <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center text-muted-foreground text-xs select-none">
                  <span className="italic">Use mouse or finger to draw your signature here</span>
                </div>
              )}
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-[11px] text-muted-foreground">
                {hasDrawn ? (
                  <span className="text-emerald-600 flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-600 animate-pulse" />
                    Signature captured
                  </span>
                ) : (
                  "No signature drawn"
                )}
              </span>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={clearCanvas}
                className="h-8 text-xs gap-1 border-navy/20 hover:border-gold hover:text-navy"
              >
                <RotateCcw size={12} /> Clear
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="flex flex-col items-center justify-center border border-dashed border-border/80 bg-ivory rounded-sm p-6 text-center">
              <Upload className="mx-auto h-8 w-8 text-muted-foreground/60 mb-2" />
              <label className="cursor-pointer">
                <span className="inline-flex items-center gap-2 rounded-sm bg-navy px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] text-primary-foreground hover:bg-navy-deep transition-colors">
                  Choose Signature Image
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
              <p className="mt-2 text-[10px] text-muted-foreground">
                PNG, JPG or SVG formats accepted. Transparent background preferred.
              </p>
            </div>

            {value && (
              <div className="flex items-center justify-between bg-stone/40 p-2 rounded-sm text-xs">
                <span className="truncate max-w-[250px] font-mono text-[11px] text-navy">
                  {fileName || "signature_image.png"}
                </span>
                <button
                  type="button"
                  onClick={() => onChange("")}
                  className="text-destructive font-medium uppercase tracking-[0.1em] text-[10px] hover:underline"
                >
                  Remove
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
