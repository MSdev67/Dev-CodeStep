import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Play, Pause, RotateCcw, Zap, Brain, Clock, HardDrive, Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Step {
  lineNumbers: number[];
  title: string;
  explanation: string;
  variables?: Record<string, string>;
  concept?: string;
}

interface ExplanationData {
  title: string;
  steps: Step[];
  summary: string;
  complexity?: { time: string; space: string };
  tips?: string[];
}

interface StepAnimatorProps {
  data: ExplanationData;
  code: string;
}

const StepAnimator = ({ data, code }: StepAnimatorProps) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const codeLines = code.split("\n");
  const step = data.steps[currentStep];

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setTimeout(() => {
      if (currentStep < data.steps.length - 1) {
        setCurrentStep((s) => s + 1);
      } else {
        setIsPlaying(false);
      }
    }, 3000);
    return () => clearTimeout(timer);
  }, [isPlaying, currentStep, data.steps.length]);

  const reset = () => {
    setCurrentStep(0);
    setIsPlaying(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="space-y-4"
    >
      {/* Title */}
      <div className="flex items-center gap-3">
        <Zap className="w-5 h-5 text-primary" />
        <h2 className="text-lg font-display font-semibold text-foreground">{data.title}</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Code with highlighting */}
        <div className="glass rounded-lg overflow-hidden">
          <div className="px-4 py-2 border-b border-border flex items-center justify-between">
            <span className="text-xs font-mono text-muted-foreground">Source Code</span>
            <span className="text-xs font-mono text-primary">
              Step {currentStep + 1}/{data.steps.length}
            </span>
          </div>
          <div className="p-2 font-mono text-sm overflow-x-auto">
            {codeLines.map((line, i) => {
              const lineNum = i + 1;
              const isHighlighted = step?.lineNumbers?.includes(lineNum);
              return (
                <motion.div
                  key={i}
                  animate={{
                    backgroundColor: isHighlighted ? "hsl(175 80% 50% / 0.08)" : "transparent",
                  }}
                  transition={{ duration: 0.3 }}
                  className={`flex gap-3 px-2 py-0.5 rounded-sm ${
                    isHighlighted ? "border-l-2 border-primary" : "border-l-2 border-transparent"
                  }`}
                >
                  <span className="text-muted-foreground/50 w-6 text-right select-none text-xs leading-6">
                    {lineNum}
                  </span>
                  <span className={`whitespace-pre leading-6 ${isHighlighted ? "text-foreground" : "text-muted-foreground/70"}`}>
                    {line || " "}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Step explanation */}
        <div className="space-y-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="glass rounded-lg p-5 space-y-4"
            >
              <div className="flex items-center gap-2">
                {step?.concept && (
                  <span className="px-2 py-0.5 text-xs font-mono rounded-full bg-accent/20 text-accent">
                    {step.concept}
                  </span>
                )}
                <span className="text-xs font-mono text-muted-foreground">
                  Lines {step?.lineNumbers?.join(", ")}
                </span>
              </div>
              <h3 className="font-display font-semibold text-foreground">{step?.title}</h3>
              <p className="text-sm text-secondary-foreground leading-relaxed">{step?.explanation}</p>

              {/* Variables */}
              {step?.variables && Object.keys(step.variables).length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Brain className="w-3.5 h-3.5 text-accent" />
                    <span className="text-xs font-mono text-muted-foreground">Variables</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {Object.entries(step.variables).map(([name, value]) => (
                      <motion.div
                        key={name}
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="px-3 py-1.5 rounded-md bg-secondary font-mono text-xs"
                      >
                        <span className="text-primary">{name}</span>
                        <span className="text-muted-foreground mx-1">=</span>
                        <span className="text-warning">{value}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex items-center justify-center gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={reset}
              className="border-border text-muted-foreground hover:text-foreground"
            >
              <RotateCcw className="w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => setCurrentStep((s) => Math.max(0, s - 1))}
              disabled={currentStep === 0}
              className="border-border text-muted-foreground hover:text-foreground"
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button
              onClick={() => setIsPlaying(!isPlaying)}
              className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90 px-6"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              {isPlaying ? "Pause" : "Play"}
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => setCurrentStep((s) => Math.min(data.steps.length - 1, s + 1))}
              disabled={currentStep === data.steps.length - 1}
              className="border-border text-muted-foreground hover:text-foreground"
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>

          {/* Progress bar */}
          <div className="flex gap-1">
            {data.steps.map((_, i) => (
              <button
                key={i}
                onClick={() => { setCurrentStep(i); setIsPlaying(false); }}
                className={`h-1.5 flex-1 rounded-full transition-all ${
                  i === currentStep
                    ? "bg-primary glow-primary"
                    : i < currentStep
                    ? "bg-primary/40"
                    : "bg-secondary"
                }`}
              />
            ))}
          </div>

          {/* Complexity & Tips */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {data.complexity && (
              <div className="glass rounded-lg p-4 space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
                  <Clock className="w-3.5 h-3.5" />
                  Complexity
                </div>
                <div className="flex gap-4 text-sm font-mono">
                  <span>
                    <span className="text-muted-foreground">Time: </span>
                    <span className="text-primary">{data.complexity.time}</span>
                  </span>
                  <span>
                    <span className="text-muted-foreground">Space: </span>
                    <span className="text-accent">{data.complexity.space}</span>
                  </span>
                </div>
              </div>
            )}
            {data.tips && data.tips.length > 0 && (
              <div className="glass rounded-lg p-4 space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
                  <Lightbulb className="w-3.5 h-3.5" />
                  Tips
                </div>
                <ul className="space-y-1">
                  {data.tips.map((tip, i) => (
                    <li key={i} className="text-xs text-secondary-foreground flex gap-2">
                      <span className="text-primary">•</span>
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Summary */}
          <div className="glass rounded-lg p-4">
            <p className="text-xs text-muted-foreground font-mono mb-1">Summary</p>
            <p className="text-sm text-secondary-foreground leading-relaxed">{data.summary}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default StepAnimator;
