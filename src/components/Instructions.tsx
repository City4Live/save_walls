import { Card } from "./ui/card";
import { ExternalLink } from "lucide-react";

const Instructions = () => {
  return (
    <section className="py-8 md:py-12 bg-card">
      <div className="container mx-auto px-4 max-w-4xl">
        <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center text-foreground">
          Как отправить обращение
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          <Card className="p-6 hover:shadow-lg transition-shadow">
            <h3 className="text-xl font-semibold mb-4 text-accent flex items-center gap-2">
              Вариант 1: «Решаем вместе»
              <ExternalLink className="h-5 w-5" />
            </h3>
            <ol className="space-y-3 text-foreground/90 list-decimal list-inside">
              <li>Перейдите на портал «Решаем вместе»</li>
              <li>Зарегистрируйтесь или войдите</li>
              <li>Создайте новое обращение</li>
              <li>Вставьте скопированный текст</li>
              <li>Укажите тему: «Сохранение исторического облика»</li>
              <li>Отправьте обращение</li>
            </ol>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-shadow">
            <h3 className="text-xl font-semibold mb-4 text-accent flex items-center gap-2">
              Вариант 2: Форма обратной связи
              <ExternalLink className="h-5 w-5" />
            </h3>
            <ol className="space-y-3 text-foreground/90 list-decimal list-inside">
              <li>
                Откройте{" "}
                <a
                  href="https://sev.gov.ru/feedback/new/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent underline hover:text-accent/80"
                >
                  форму на сайте
                </a>
              </li>
              <li>Выберите «Губернатору Севастополя»</li>
              <li>Вставьте скопированный текст обращения</li>
              <li>Заполните ФИО и контактные данные</li>
              <li>Укажите тему обращения</li>
              <li>Отправьте форму</li>
            </ol>
          </Card>
        </div>

        <div className="mt-8 p-6 bg-accent/10 rounded-lg border-l-4 border-accent">
          <p className="text-foreground font-medium mb-2">💡 Важно:</p>
          <ul className="space-y-2 text-foreground/90">
            <li>• Обязательно укажите ваши реальные ФИО и контакты</li>
            <li>• Обращения с неполными данными могут быть не рассмотрены</li>
            <li>• Вы можете изменить текст перед отправкой по своему усмотрению</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Instructions;
