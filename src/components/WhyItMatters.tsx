import { Heart, Building2, Users, Send } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";

const WhyItMatters = () => {
  return (
    <section className="py-12 md:py-16 bg-muted/30">
      <div className="container mx-auto px-4 max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          Почему это важно?
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Сохранение исторического облика — это не просто эстетика, это наша идентичность и связь с прошлым
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card className="border-2 hover:border-primary transition-colors">
            <CardContent className="pt-6">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <Heart className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Историческая ценность</h3>
              <p className="text-muted-foreground">
                Оригинальная кладка из светлого камня начала XX века была обнаружена под современной облицовкой 
                во время работ и представляет собой ценное архитектурное наследие.
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-primary transition-colors">
            <CardContent className="pt-6">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <Building2 className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Архитектурная целостность</h3>
              <p className="text-muted-foreground">
                Тёмный гранит не соответствует исторической палитре Севастополя. Светлый камень — 
                характерная черта архитектуры города.
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-primary transition-colors">
            <CardContent className="pt-6">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Голос жителей</h3>
              <p className="text-muted-foreground">
                Инициативная группа жителей выступает за сохранение традиционного облика улицы 
                с использованием зелёных насаждений.
              </p>
            </CardContent>
          </Card>
        </div>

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

export default WhyItMatters;
