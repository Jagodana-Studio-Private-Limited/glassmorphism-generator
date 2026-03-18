"use client";

import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { Copy, Check, Layers } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { ToolEvents } from "@/lib/analytics";

type BackgroundType = "gradient" | "mesh" | "solid";

interface GlassConfig {
  bgColor: string;
  opacity: number;
  blur: number;
  borderRadius: number;
  borderWidth: number;
  borderOpacity: number;
  shadowEnabled: boolean;
  shadowIntensity: number;
}

const BACKGROUNDS: Record<BackgroundType, string> = {
  gradient:
    "linear-gradient(135deg, #667eea 0%, #764ba2 30%, #f093fb 60%, #f5576c 100%)",
  mesh: "linear-gradient(to right top, #051937, #004d7a, #008793, #00bf72, #a8eb12)",
  solid: "linear-gradient(135deg, #1e1b4b 0%, #312e81 50%, #4c1d95 100%)",
};

function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16),
      }
    : null;
}

function generateCSS(config: GlassConfig): string {
  const rgb = hexToRgb(config.bgColor) ?? { r: 255, g: 255, b: 255 };
  const borderRgb = { r: 255, g: 255, b: 255 };
  const shadowColor = `rgba(0, 0, 0, ${(config.shadowIntensity * 0.4).toFixed(2)})`;

  const lines = [
    `background: rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${config.opacity.toFixed(2)});`,
    `backdrop-filter: blur(${config.blur}px);`,
    `-webkit-backdrop-filter: blur(${config.blur}px);`,
    `border-radius: ${config.borderRadius}px;`,
    `border: ${config.borderWidth}px solid rgba(${borderRgb.r}, ${borderRgb.g}, ${borderRgb.b}, ${config.borderOpacity.toFixed(2)});`,
  ];

  if (config.shadowEnabled) {
    lines.push(
      `box-shadow: 0 8px ${Math.round(config.shadowIntensity * 32)}px 0 ${shadowColor};`
    );
  }

  return `.glass {\n  ${lines.join("\n  ")}\n}`;
}

function generateTailwind(config: GlassConfig): string {
  const blurClass =
    config.blur <= 4
      ? "backdrop-blur-sm"
      : config.blur <= 8
        ? "backdrop-blur"
        : config.blur <= 12
          ? "backdrop-blur-md"
          : config.blur <= 16
            ? "backdrop-blur-lg"
            : config.blur <= 24
              ? "backdrop-blur-xl"
              : config.blur <= 40
                ? "backdrop-blur-2xl"
                : "backdrop-blur-3xl";

  const opacityVal = Math.round(config.opacity * 100);
  const borderOpacityVal = Math.round(config.borderOpacity * 100);

  const classes = [
    `bg-white/${opacityVal}`,
    blurClass,
    `rounded-[${config.borderRadius}px]`,
    `border border-white/${borderOpacityVal}`,
  ];

  if (config.shadowEnabled) {
    const shadowClass =
      config.shadowIntensity < 0.3
        ? "shadow-sm"
        : config.shadowIntensity < 0.6
          ? "shadow-lg"
          : "shadow-2xl";
    classes.push(shadowClass);
  }

  return `<div className="${classes.join(" ")}">`;
}

export function GlassmorphismTool() {
  const [config, setConfig] = useState<GlassConfig>({
    bgColor: "#ffffff",
    opacity: 0.25,
    blur: 10,
    borderRadius: 16,
    borderWidth: 1,
    borderOpacity: 0.18,
    shadowEnabled: true,
    shadowIntensity: 0.5,
  });

  const [background, setBackground] = useState<BackgroundType>("gradient");
  const [copiedCSS, setCopiedCSS] = useState(false);
  const [copiedTailwind, setCopiedTailwind] = useState(false);

  const css = generateCSS(config);
  const tailwind = generateTailwind(config);

  const updateConfig = useCallback(
    <K extends keyof GlassConfig>(key: K, value: GlassConfig[K]) => {
      setConfig((prev) => ({ ...prev, [key]: value }));
      ToolEvents.toolUsed("adjust_" + key);
    },
    []
  );

  const copyCSS = useCallback(async () => {
    await navigator.clipboard.writeText(css);
    setCopiedCSS(true);
    toast.success("CSS copied to clipboard!");
    ToolEvents.resultCopied();
    setTimeout(() => setCopiedCSS(false), 2000);
  }, [css]);

  const copyTailwind = useCallback(async () => {
    await navigator.clipboard.writeText(tailwind);
    setCopiedTailwind(true);
    toast.success("Tailwind classes copied!");
    ToolEvents.resultCopied();
    setTimeout(() => setCopiedTailwind(false), 2000);
  }, [tailwind]);

  const rgb = hexToRgb(config.bgColor) ?? { r: 255, g: 255, b: 255 };
  const glassStyle: React.CSSProperties = {
    background: `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${config.opacity})`,
    backdropFilter: `blur(${config.blur}px)`,
    WebkitBackdropFilter: `blur(${config.blur}px)`,
    borderRadius: `${config.borderRadius}px`,
    border: `${config.borderWidth}px solid rgba(255, 255, 255, ${config.borderOpacity})`,
    boxShadow: config.shadowEnabled
      ? `0 8px ${Math.round(config.shadowIntensity * 32)}px 0 rgba(0,0,0,${(config.shadowIntensity * 0.4).toFixed(2)})`
      : "none",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="w-full max-w-6xl mx-auto"
    >
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Left: Controls */}
        <div className="space-y-5 rounded-2xl border border-border/50 bg-muted/30 p-6">
          <div className="flex items-center gap-2 mb-2">
            <Layers className="h-5 w-5 text-brand" />
            <h2 className="font-semibold text-lg">Glass Settings</h2>
          </div>

          {/* Background Color */}
          <div className="space-y-2">
            <Label className="text-sm font-medium">
              Background Color
            </Label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={config.bgColor}
                onChange={(e) => updateConfig("bgColor", e.target.value)}
                className="h-10 w-16 rounded-lg border border-border cursor-pointer bg-transparent p-1"
                aria-label="Glass background color"
              />
              <span className="text-sm text-muted-foreground font-mono">
                {config.bgColor.toUpperCase()}
              </span>
            </div>
          </div>

          {/* Opacity */}
          <div className="space-y-2">
            <div className="flex justify-between">
              <Label className="text-sm font-medium">Opacity</Label>
              <span className="text-sm text-muted-foreground tabular-nums">
                {config.opacity.toFixed(2)}
              </span>
            </div>
            <Slider
              min={0}
              max={1}
              step={0.01}
              value={[config.opacity]}
              onValueChange={([v]) => updateConfig("opacity", v)}
              aria-label="Glass opacity"
            />
          </div>

          {/* Blur */}
          <div className="space-y-2">
            <div className="flex justify-between">
              <Label className="text-sm font-medium">Blur Amount</Label>
              <span className="text-sm text-muted-foreground tabular-nums">
                {config.blur}px
              </span>
            </div>
            <Slider
              min={0}
              max={50}
              step={1}
              value={[config.blur]}
              onValueChange={([v]) => updateConfig("blur", v)}
              aria-label="Blur amount"
            />
          </div>

          {/* Border Radius */}
          <div className="space-y-2">
            <div className="flex justify-between">
              <Label className="text-sm font-medium">Border Radius</Label>
              <span className="text-sm text-muted-foreground tabular-nums">
                {config.borderRadius}px
              </span>
            </div>
            <Slider
              min={0}
              max={50}
              step={1}
              value={[config.borderRadius]}
              onValueChange={([v]) => updateConfig("borderRadius", v)}
              aria-label="Border radius"
            />
          </div>

          {/* Border Width */}
          <div className="space-y-2">
            <div className="flex justify-between">
              <Label className="text-sm font-medium">Border Width</Label>
              <span className="text-sm text-muted-foreground tabular-nums">
                {config.borderWidth}px
              </span>
            </div>
            <Slider
              min={0}
              max={5}
              step={0.5}
              value={[config.borderWidth]}
              onValueChange={([v]) => updateConfig("borderWidth", v)}
              aria-label="Border width"
            />
          </div>

          {/* Border Opacity */}
          <div className="space-y-2">
            <div className="flex justify-between">
              <Label className="text-sm font-medium">Border Opacity</Label>
              <span className="text-sm text-muted-foreground tabular-nums">
                {config.borderOpacity.toFixed(2)}
              </span>
            </div>
            <Slider
              min={0}
              max={1}
              step={0.01}
              value={[config.borderOpacity]}
              onValueChange={([v]) => updateConfig("borderOpacity", v)}
              aria-label="Border opacity"
            />
          </div>

          {/* Shadow Toggle + Intensity */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label className="text-sm font-medium">Shadow</Label>
              <button
                onClick={() =>
                  updateConfig("shadowEnabled", !config.shadowEnabled)
                }
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  config.shadowEnabled ? "bg-brand" : "bg-muted-foreground/30"
                }`}
                role="switch"
                aria-checked={config.shadowEnabled}
                aria-label="Toggle shadow"
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    config.shadowEnabled ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>
            {config.shadowEnabled && (
              <div className="space-y-1">
                <div className="flex justify-between">
                  <span className="text-xs text-muted-foreground">
                    Intensity
                  </span>
                  <span className="text-xs text-muted-foreground tabular-nums">
                    {Math.round(config.shadowIntensity * 100)}%
                  </span>
                </div>
                <Slider
                  min={0}
                  max={1}
                  step={0.01}
                  value={[config.shadowIntensity]}
                  onValueChange={([v]) => updateConfig("shadowIntensity", v)}
                  aria-label="Shadow intensity"
                />
              </div>
            )}
          </div>
        </div>

        {/* Right: Preview + Output */}
        <div className="space-y-5">
          {/* Preview Panel */}
          <div className="rounded-2xl border border-border/50 overflow-hidden">
            {/* Background selector */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-border/50 bg-muted/30">
              <span className="text-sm font-medium mr-1">Background:</span>
              {(["gradient", "mesh", "solid"] as BackgroundType[]).map((bg) => (
                <button
                  key={bg}
                  onClick={() => {
                    setBackground(bg);
                    ToolEvents.toolUsed("change_background");
                  }}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                    background === bg
                      ? "bg-brand text-white"
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                  }`}
                >
                  {bg.charAt(0).toUpperCase() + bg.slice(1)}
                </button>
              ))}
            </div>

            {/* Preview area */}
            <div
              className="h-72 flex items-center justify-center p-8"
              style={{ background: BACKGROUNDS[background] }}
            >
              <div style={glassStyle} className="w-full max-w-xs p-6">
                <div className="flex items-center gap-2 mb-3">
                  <div className="h-8 w-8 rounded-full bg-white/30" />
                  <div className="space-y-1">
                    <div className="h-2.5 w-20 rounded bg-white/50" />
                    <div className="h-2 w-14 rounded bg-white/30" />
                  </div>
                </div>
                <p className="text-white/90 text-sm font-medium mb-1">
                  Glassmorphism Card
                </p>
                <p className="text-white/60 text-xs leading-relaxed">
                  Frosted glass effect with backdrop blur and transparency.
                </p>
                <div className="mt-4 flex gap-2">
                  <div className="flex-1 h-7 rounded-md bg-white/20 border border-white/20" />
                  <div className="h-7 w-16 rounded-md bg-white/30" />
                </div>
              </div>
            </div>
          </div>

          {/* CSS Output */}
          <div className="rounded-2xl border border-border/50 bg-muted/30 overflow-hidden">
            <Tabs defaultValue="css">
              <div className="flex items-center justify-between px-4 py-3 border-b border-border/50">
                <TabsList className="h-8">
                  <TabsTrigger value="css" className="text-xs h-7 px-3">
                    CSS
                  </TabsTrigger>
                  <TabsTrigger value="tailwind" className="text-xs h-7 px-3">
                    Tailwind
                  </TabsTrigger>
                </TabsList>
                <Badge
                  variant="outline"
                  className="text-xs border-brand/30 text-brand"
                >
                  Live Output
                </Badge>
              </div>

              <TabsContent value="css" className="m-0">
                <pre className="p-4 text-xs font-mono text-foreground/80 overflow-x-auto leading-relaxed whitespace-pre-wrap break-all">
                  {css}
                </pre>
                <div className="px-4 pb-4">
                  <Button
                    onClick={copyCSS}
                    size="sm"
                    className="w-full gap-2 bg-gradient-to-r from-brand to-brand-accent text-white"
                  >
                    {copiedCSS ? (
                      <>
                        <Check className="h-4 w-4" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        Copy CSS
                      </>
                    )}
                  </Button>
                </div>
              </TabsContent>

              <TabsContent value="tailwind" className="m-0">
                <pre className="p-4 text-xs font-mono text-foreground/80 overflow-x-auto leading-relaxed whitespace-pre-wrap break-all">
                  {tailwind}
                </pre>
                <div className="px-4 pb-4">
                  <Button
                    onClick={copyTailwind}
                    size="sm"
                    className="w-full gap-2 bg-gradient-to-r from-brand to-brand-accent text-white"
                  >
                    {copiedTailwind ? (
                      <>
                        <Check className="h-4 w-4" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        Copy Tailwind
                      </>
                    )}
                  </Button>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
