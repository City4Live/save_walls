import { TrendingUp, Clock, Target } from "lucide-react";

const ImpactStats = () => {
  return (
    <section className="py-8 bg-gradient-to-r from-blue-accent/20 to-warm-accent/20 border-y border-border">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mb-4">
              <TrendingUp className="h-8 w-8 text-white" />
            </div>
            <div className="text-3xl font-bold text-primary mb-2">Быстро</div>
            <p className="text-muted-foreground">
              Подготовили шаблоны обращений - можете скопировать или отредактировать по своему усмотрению
            </p>
          </div>

          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mb-4">
              <Clock className="h-8 w-8 text-white" />
            </div>
            <div className="text-3xl font-bold text-primary mb-2">Сейчас</div>
            <p className="text-muted-foreground">
              Проект находится в стадии реализации — важно успеть быть услышанными
            </p>
          </div>

          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mb-4">
              <Target className="h-8 w-8 text-white" />
            </div>
            <div className="text-3xl font-bold text-primary mb-2">Вместе</div>
            <p className="text-muted-foreground">
              Каждое обращение — это голос жителя Севастополя за сохранение истории
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImpactStats;
