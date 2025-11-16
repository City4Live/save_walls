import { ArrowDown } from "lucide-react";
import { Button } from "./ui/button";

const HeroSection = () => {
  const scrollToAction = () => {
    const appealSection = document.getElementById('appeal-section');
    appealSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative bg-gradient-to-br from-primary via-blue-main to-blue-transition text-white py-16 md:py-24">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Сохраним исторический облик<br />
            улицы Адмирала Октябрьского
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-white/95 max-w-3xl mx-auto">
            Помогите сохранить историческое наследие Севастополя — отправьте обращение правительству города
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button 
              size="lg" 
              onClick={scrollToAction}
              className="bg-white text-primary hover:bg-white/90 font-semibold px-8 py-6 text-lg shadow-lg"
            >
              Отправить обращение
              <ArrowDown className="ml-2 h-5 w-5" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
              <div className="text-3xl md:text-4xl font-bold mb-2">&gt;100</div>
              <div className="text-sm md:text-base text-white/90">лет истории</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
              <div className="text-3xl md:text-4xl font-bold mb-2">2 мин</div>
              <div className="text-sm md:text-base text-white/90">чтобы отправить обращение</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
              <div className="text-3xl md:text-4xl font-bold mb-2">2025 год</div>
              <div className="text-sm md:text-base text-white/90">шанс вернуть исторический облик</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
