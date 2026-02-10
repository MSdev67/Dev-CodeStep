import { useState } from "react";
import { motion } from "framer-motion";
import { Code2, Terminal, Sparkles } from "lucide-react";
import { toast } from "sonner";
import CodeEditor from "@/components/CodeEditor";
import StepAnimator from "@/components/StepAnimator";

const Index = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [explanation, setExplanation] = useState<any>(null);
  const [currentCode, setCurrentCode] = useState("");

  const handleExplain = async (code: string, language: string) => {
    setIsLoading(true);
    setExplanation(null);
    setCurrentCode(code);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/explain-code`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
          },
          body: JSON.stringify({ code, language }),
        }
      );

      if (response.status === 429) {
        toast.error("Rate limit exceeded. Please wait a moment and try again.");
        return;
      }
      if (response.status === 402) {
        toast.error("Usage limit reached. Please add credits to continue.");
        return;
      }
      if (!response.ok) throw new Error("Failed to analyze code");

      const data = await response.json();
      if (data.error) {
        toast.error(data.error);
        return;
      }
      setExplanation(data);
      toast.success("Code analyzed! Step through the explanation below.");
    } catch (e) {
      console.error(e);
      toast.error("Failed to analyze code. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="container max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center glow-primary">
              <Terminal className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h1 className="font-display font-bold text-foreground text-lg leading-tight">
                Code<span className="text-primary">Step</span>
              </h1>
              <p className="text-xs text-muted-foreground font-mono">Visual Code Explainer</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
            <Sparkles className="w-3.5 h-3.5 text-accent" />
            AI-Powered
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="container max-w-6xl mx-auto px-4 py-8 space-y-8">
        {/* Hero */}
        {!explanation && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center space-y-3 py-6"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold">
              Understand code <span className="text-gradient">step by step</span>
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto">
              Paste your Java, C++, or Python code and watch it come alive with animated explanations, variable tracking, and complexity analysis.
            </p>
          </motion.div>
        )}

        <CodeEditor onExplain={handleExplain} isLoading={isLoading} />

        {explanation && explanation.steps && (
          <StepAnimator data={explanation} code={currentCode} />
        )}
      </main>
    </div>
  );
};

export default Index;
