import { useState, useEffect } from "react";
import { Button } from "./ui/button";

const CookieConsent = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if user has already made a choice
    const consent = localStorage.getItem("cookie-consent");
    if (!consent) {
      setIsVisible(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("cookie-consent", "accepted");
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-background border-t border-border shadow-lg">
      <div className="container mx-auto px-4 py-4 md:py-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex-1 text-sm text-foreground">
            <p className="font-semibold mb-2">
              Использование файлов cookie и обработка данных
            </p>
            <p className="text-muted-foreground leading-relaxed">
               Уважаемые посетители! К сайту подключен сервис Яндекс.Метрика, который также использует файлы cookie
            </p>
          </div>
          <div className="flex items-center gap-3 flex-shrink-0">
            <Button
              onClick={handleAccept}
              size="sm"
              className="whitespace-nowrap"
            >
              Я согласен
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CookieConsent;
