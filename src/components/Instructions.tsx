import { Card } from "./ui/card";
import { ExternalLink } from "lucide-react";

const Instructions = () => {
  return (
    <section className="py-12 md:py-16 bg-muted/50">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Как отправить обращение
          </h2>
          <p className="text-lg text-muted-foreground">
            Два простых способа донести вашу позицию до властей города
          </p>
        </div>

        <div className="mb-6 p-6 bg-primary/10 rounded-lg border-l-4 border-primary">
          <p className="text-foreground font-semibold mb-2 text-lg flex items-center gap-2">
            <span className="text-2xl">⭐</span> Рекомендуем использовать:
          </p>
          <p className="text-foreground/90">
            Портал «Решаем вместе» и форма губернатора (sev.gov.ru) — это приоритетные каналы связи с властями города. 
            Если у вас нет аккаунта Госуслуг, используйте запасной вариант через сайт Ленинского округа.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card className="p-6 hover:shadow-lg transition-shadow border-2 hover:border-primary">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
              <span className="text-2xl font-bold text-primary">1</span>
            </div>
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
              «Решаем вместе»
              <ExternalLink className="h-5 w-5 text-primary" />
            </h3>
            <ol className="space-y-3 text-foreground/90 list-decimal list-inside">
              <li>
                Перейдите{" "}
                <a
                  href="https://pos.gosuslugi.ru/help/obratitsya_v_pos"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary underline hover:text-primary/80 font-medium"
                >
                  по ссылке
                </a>{" "}
                (откроется приложение или магазин приложений)
              </li>
              <li>Войдите через Госуслуги</li>
              <li>Создайте новое обращение</li>
              <li>Вставьте скопированный текст</li>
              <li>Укажите тему: «Сохранение исторического облика»</li>
              <li>Отправьте обращение</li>
            </ol>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-shadow border-2 hover:border-primary">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
              <span className="text-2xl font-bold text-primary">2</span>
            </div>
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
              Форма губернатора
              <ExternalLink className="h-5 w-5 text-primary" />
            </h3>
            <ol className="space-y-3 text-foreground/90 list-decimal list-inside">
              <li>
                Откройте{" "}
                <a
                  href="https://sev.gov.ru/feedback/new/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary underline hover:text-primary/80 font-medium"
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

          <Card className="p-6 hover:shadow-lg transition-shadow border-2 hover:border-primary">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
              <span className="text-2xl font-bold text-primary">3</span>
            </div>
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
              Ленинский округ
              <ExternalLink className="h-5 w-5 text-primary" />
            </h3>
            <ol className="space-y-3 text-foreground/90 list-decimal list-inside">
              <li>
                Откройте{" "}
                <a
                  href="https://lmosev.ru/administration/e-reception/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary underline hover:text-primary/80 font-medium"
                >
                  электронную приёмную
                </a>
              </li>
              <li>Заполните форму обращения</li>
              <li>Вставьте скопированный текст</li>
              <li>Укажите контактные данные</li>
              <li>Выберите тему обращения</li>
              <li>Отправьте форму</li>
            </ol>
          </Card>
        </div>

        <div className="mt-8 p-6 bg-primary/5 rounded-lg border-l-4 border-primary">
          <p className="text-foreground font-semibold mb-3 text-lg flex items-center gap-2">
            <span className="text-2xl">💡</span> Важно помнить:
          </p>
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
