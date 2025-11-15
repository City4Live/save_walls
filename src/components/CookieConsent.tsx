import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { X } from "lucide-react";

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

  const handleDecline = () => {
    localStorage.setItem("cookie-consent", "declined");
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
              Мы используем файлы cookie для обеспечения работы сайта и функций социальных сетей, 
              а также для анализа посещаемости. Используя наш сайт, вы соглашаетесь с обработкой 
              персональных данных в соответствии с{" "}
              <span className="font-medium">Регламентом ЕС 2016/679 (GDPR)</span> и{" "}
              <span className="font-medium">Федеральным законом РФ № 152-ФЗ</span> "О персональных данных".
              Вы можете управлять настройками cookie в своем браузере.
            </p>
          </div>
          <div className="flex items-center gap-3 flex-shrink-0">
            <Button
              onClick={handleDecline}
              variant="outline"
              size="sm"
              className="whitespace-nowrap"
            >
              Отклонить
            </Button>
            <Button
              onClick={handleAccept}
              size="sm"
              className="whitespace-nowrap"
            >
              Принять
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CookieConsent;
