import { Card } from "./ui/card";

const Instructions = () => {
  return (
    <section className="py-12 md:py-16 bg-muted/50">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Как отправить обращение
          </h2>
          <p className="text-lg text-muted-foreground">
            Нескоько простых способов донести вашу позицию до властей города
          </p>
        </div>

        <div className="mb-6 p-6 bg-primary/10 rounded-lg border-l-4 border-primary">
          <p className="text-foreground font-semibold mb-2 text-lg flex items-center gap-2">
            <span className="text-2xl">⭐</span> Рекомендуем использовать:
          </p>
          <p className="text-foreground/90">
            Мобильное приложение «Решаем вместе» или официальный сайт Правительства Севастополя. 
            Если у вас нет аккаунта Госуслуг, используйте запасной вариант через сайт Ленинского округа.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card className="p-6 hover:shadow-lg transition-shadow border-2 hover:border-primary">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
              <span className="text-2xl font-bold text-primary">1</span>
            </div>
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
              Мобильное приложение «Решаем вместе»
            </h3>
            <h4 className="font-semibold mb-2">У вас есть аккаунт госуслуг и приложение «Решаем вместе»?</h4>
            <ol className="space-y-3 text-foreground/90 list-decimal list-inside">
              <li>
                
                <a
                  href="https://pos.gosuslugi.ru/help/obratitsya_v_pos"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary underline hover:text-primary/80 font-medium"
                >
                  Открыть приложение «Решаем&nbsp;вместе» 
                </a>
                (откроется приложение или магазин приложений)
              </li>
              <li>Нажмите «Сообщить о проблеме»</li>
              <li>Напишите или вставьте скопированный текст обращения</li>
              <li>Нажмите «Далее», затем «Отправить»</li>
            </ol>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-shadow border-2 hover:border-primary">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
              <span className="text-2xl font-bold text-primary">2</span>
            </div>
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
              Сайт Правительства
            </h3>
            <h4 className="font-semibold mb-2">У вас нет приложения «Решаем вместе» или вы зашли с компьютера?</h4>
            <ol className="space-y-3 text-foreground/90 list-decimal list-inside">
              <li>
                <a
                  href="https://sev.gov.ru/feedback/new/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary underline hover:text-primary/80 font-medium"
                >
                  Открыть форму на сайте Правительства
                </a>
              </li>
              <li>Выберите получатель обращения: «Губернатор Севастополя»</li>
              <li>Напишите или вставьте скопированный текст обращения</li>
              <li>Нажмите Я даю согласие на обработку своих персональных данных</li>
              <li>Нажмите «Отправить»</li>
            </ol>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-shadow border-2 hover:border-primary">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
              <span className="text-2xl font-bold text-primary">3</span>
            </div>
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
              Сайт Ленинского округа
            </h3>
            <h4 className="font-semibold mb-2">У вас нет аккаунта госуслуг?</h4>
            <ol className="space-y-3 text-foreground/90 list-decimal list-inside">
              <li>
                <a
                  href="https://lmosev.ru/administration/e-reception/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary underline hover:text-primary/80 font-medium"
                >
                  Открыть электронную приёмную
                </a>
              </li>
              <li>Заполните форму обращения (заполните все поля)</li>
              <li>Напишите или вставьте скопированный текст обращения</li>
              <li>Укажите тему обращения</li>
              <li>Нажмите Я даю согласие на обработку своих персональных данных</li>
              <li>Нажмите «Отправить запрос»</li>
            </ol>
          </Card>
        </div>

        <div className="mt-8 p-6 bg-primary/5 rounded-lg border-l-4 border-primary">
          <p className="text-foreground font-semibold mb-3 text-lg flex items-center gap-2">
            <span className="text-2xl">💡</span> Важно помнить:
          </p>
          <ul className="list-disc space-y-2 text-foreground/90">
            <li>Обязательно укажите ваши реальные ФИО</li>
            <li>Обращения с неполными данными могут быть не рассмотрены</li>
            <li>Укажите правильный email (желательно на российском сервисе), иначе ответ может не дойти</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Instructions;
