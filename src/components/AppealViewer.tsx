import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Copy, Check } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { toast } from "sonner";
import appealsData from "../data/texts.json";

interface Appeal {
  id: number;
  title: string;
  text: string;
}

const AppealViewer = () => {
  const appeals: Appeal[] = appealsData.appeals;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  // Show random appeal on initial load
  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * appeals.length);
    setCurrentIndex(randomIndex);
  }, [appeals.length]);

  const currentAppeal = appeals[currentIndex];

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? appeals.length - 1 : prev - 1));
    setCopied(false);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === appeals.length - 1 ? 0 : prev + 1));
    setCopied(false);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentAppeal.text);
      setCopied(true);
      toast.success("Текст скопирован!", {
        description: "Теперь вы можете вставить его в форму обращения"
      });
      setTimeout(() => setCopied(false), 3000);
    } catch (err) {
      toast.error("Ошибка копирования", {
        description: "Попробуйте выделить текст вручную"
      });
    }
  };

  return (
    <section className="py-8 md:py-12 bg-secondary/30">
      <div className="container mx-auto px-4 max-w-4xl">
        <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center text-foreground">
          Готовые тексты обращений
        </h2>
        
        <Card className="p-6 md:p-8 shadow-lg border-2">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-accent">
              {currentAppeal.title}
            </h3>
            <span className="text-sm text-muted-foreground font-medium">
              {currentIndex + 1} / {appeals.length}
            </span>
          </div>

          <div className="bg-muted/50 p-6 rounded-lg mb-6 h-[400px] md:h-[450px] overflow-y-auto">
            <p className="whitespace-pre-wrap text-foreground leading-relaxed">
              {currentAppeal.text}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center justify-between">
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={handlePrevious}
                aria-label="Предыдущий вариант"
                className="hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                <ChevronLeft className="h-5 w-5" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={handleNext}
                aria-label="Следующий вариант"
                className="hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                <ChevronRight className="h-5 w-5" />
              </Button>
            </div>

            <Button
              onClick={handleCopy}
              size="lg"
              className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold"
            >
              {copied ? (
                <>
                  <Check className="mr-2 h-5 w-5" />
                  Скопировано!
                </>
              ) : (
                <>
                  <Copy className="mr-2 h-5 w-5" />
                  Копировать текст
                </>
              )}
            </Button>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default AppealViewer;
