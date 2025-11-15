import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "./ui/button";

const InfoSection = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section className="py-8 md:py-12 bg-card">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="prose prose-lg max-w-none">
          <p className="text-foreground leading-relaxed mb-4">
            При реконструкции подпорных стен на улице Адмирала Октябрьского планируется использование тёмного гранита, 
            не характерного для исторического облика Севастополя. Под современной облицовкой сохранились фрагменты 
            оригинальной кладки из светлого камня начала XX века, которые важно восстановить.
          </p>
          
          {isExpanded && (
            <div className="mt-4 space-y-3 text-muted-foreground animate-in slide-in-from-top-2 duration-300">
              <p>
                Севастополь — исторический город федерального значения, где каждая улица хранит память о прошлом. 
                Улица Адмирала Октябрьского — важная часть архитектурного наследия города.
              </p>
              <p>
                Инициативная группа жителей призывает городские власти сохранить историческую преемственность 
                и воссоздать облик улицы с использованием светлого природного камня и зелёных насаждений, 
                характерных для Севастополя.
              </p>
            </div>
          )}
          
          <Button
            variant="ghost"
            onClick={() => setIsExpanded(!isExpanded)}
            className="mt-4 text-accent hover:text-accent/90"
          >
            {isExpanded ? (
              <>
                Свернуть <ChevronUp className="ml-2 h-4 w-4" />
              </>
            ) : (
              <>
                Подробнее <ChevronDown className="ml-2 h-4 w-4" />
              </>
            )}
          </Button>
        </div>
      </div>
    </section>
  );
};

export default InfoSection;
