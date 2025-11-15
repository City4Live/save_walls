import { useEffect } from "react";

const SocialShare = () => {
  useEffect(() => {
    // Initialize Likely buttons after component mounts
    const likely = (window as any).likely;
    if (likely) {
      likely.initiate();
    }
  }, []);

  return (
    <section className="py-8 md:py-12 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 max-w-4xl text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-4">
          Расскажите об этой инициативе
        </h2>
        <p className="text-lg mb-6 text-primary-foreground/90">
          Чем больше людей узнают о проблеме, тем выше шанс быть услышанными
        </p>
        <div className="flex justify-center">
          <div 
            className="likely likely-big" 
            data-url={window.location.href}
            data-title="Помогите сохранить исторический облик улицы Адмирала Октябрьского в Севастополе!"
          >
            <div className="telegram">Отправить</div>
            <div className="vkontakte">Поделиться</div>
            <div className="twitter">Твитнуть</div>
            <div className="facebook">Поделиться</div>
            <div className="whatsapp">Отправить</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialShare;
