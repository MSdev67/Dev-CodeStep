import { useState } from "react";
import { motion } from "framer-motion";
import { Play, Loader2, Code2, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const SAMPLE_CODE: Record<string, string> = {
  python: `def fibonacci(n):
    if n <= 1:
        return n
    a, b = 0, 1
    for i in range(2, n + 1):
        a, b = b, a + b
    return b

result = fibonacci(10)
print(f"The 10th Fibonacci number is: {result}")`,
  java: `public class BubbleSort {
    public static void bubbleSort(int[] arr) {
        int n = arr.length;
        for (int i = 0; i < n - 1; i++) {
            for (int j = 0; j < n - i - 1; j++) {
                if (arr[j] > arr[j + 1]) {
                    int temp = arr[j];
                    arr[j] = arr[j + 1];
                    arr[j + 1] = temp;
                }
            }
        }
    }
}`,
  "c++": `#include <iostream>
using namespace std;

int binarySearch(int arr[], int size, int target) {
    int low = 0, high = size - 1;
    while (low <= high) {
        int mid = (low + high) / 2;
        if (arr[mid] == target) return mid;
        else if (arr[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}`,
};

interface CodeEditorProps {
  onExplain: (code: string, language: string) => void;
  isLoading: boolean;
}

const CodeEditor = ({ onExplain, isLoading }: CodeEditorProps) => {
  const [code, setCode] = useState("");
  const [language, setLanguage] = useState("python");

  const languages = ["python", "java", "c++"];

  const handleLoadSample = () => {
    setCode(SAMPLE_CODE[language]);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass rounded-lg overflow-hidden"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-destructive/80" />
            <div className="w-3 h-3 rounded-full bg-warning/80" />
            <div className="w-3 h-3 rounded-full bg-success/80" />
          </div>
          <Code2 className="w-4 h-4 text-primary" />
          <span className="text-sm font-mono text-muted-foreground">code-editor</span>
        </div>
        <div className="flex items-center gap-2">
          {languages.map((lang) => (
            <button
              key={lang}
              onClick={() => setLanguage(lang)}
              className={`px-3 py-1 text-xs font-mono rounded-md transition-all ${
                language === lang
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary"
              }`}
            >
              {lang.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Editor */}
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-12 bg-muted/30 flex flex-col items-center pt-4 font-mono text-xs text-muted-foreground select-none">
          {(code || " ").split("\n").map((_, i) => (
            <div key={i} className="h-6 flex items-center">{i + 1}</div>
          ))}
        </div>
        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Paste your code here..."
          spellCheck={false}
          className="w-full min-h-[300px] p-4 pl-14 bg-transparent font-mono text-sm text-foreground resize-none focus:outline-none placeholder:text-muted-foreground/40 leading-6"
        />
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between px-4 py-3 border-t border-border">
        <div className="flex gap-2">
          <button
            onClick={handleLoadSample}
            className="text-xs font-mono text-muted-foreground hover:text-primary transition-colors"
          >
            Load sample
          </button>
          <button
            onClick={() => setCode("")}
            className="text-xs font-mono text-muted-foreground hover:text-destructive transition-colors flex items-center gap-1"
          >
            <Trash2 className="w-3 h-3" />
            Clear
          </button>
        </div>
        <Button
          onClick={() => onExplain(code, language)}
          disabled={!code.trim() || isLoading}
          className="gap-2 font-mono text-sm bg-primary text-primary-foreground hover:bg-primary/90 glow-primary"
        >
          {isLoading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Play className="w-4 h-4" />
          )}
          {isLoading ? "Analyzing..." : "Explain Code"}
        </Button>
      </div>
    </motion.div>
  );
};

export default CodeEditor;
