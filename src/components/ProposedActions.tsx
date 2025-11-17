import { Heart, Building2, Users, Send } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";

const ProposedActions = () => {
  return (
    <section className="py-12 md:py-16 bg-muted/30">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="bg-card border-2 border-primary rounded-lg p-6 md:p-8">
          <h3 className="text-2xl font-bold mb-4 text-center">Что мы предлагаем?</h3>
          <ul className="space-y-3 max-w-2xl mx-auto">
            <li className="flex items-start gap-3">
              <span className="text-primary font-bold text-xl">•</span>
              <span>Восстановить оригинальную кладку из светлого камня начала XX века</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary font-bold text-xl">•</span>
              <span>Сохранить и дополнить зелёные насаждения вдоль улицы</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary font-bold text-xl">•</span>
              <span>Использовать материалы, характерные для исторического облика Севастополя</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary font-bold text-xl">•</span>
              <span>Вернуть улице её традиционный светлый и уютный облик</span>
            </li>
          </ul>
          <div className="flex justify-center mt-6">
            <Button
              onClick={() => {
                const appealSection = document.getElementById('appeal-viewer');
                appealSection?.scrollIntoView({ behavior: 'smooth', block: 'center' });
              }}
              className="gap-2"
              size="lg"
            >
              <Send className="h-5 w-5" />
              Отправить обращение
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProposedActions;
