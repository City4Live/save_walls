const Footer = () => {
  return (
    <footer className="bg-blue-bg text-white py-12">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4">О проекте</h3>
            <p className="text-white/80 mb-4">
              Сайт создан инициативной группой жителей Севастополя для сохранения 
              исторического облика улицы Адмирала Октябрьского
            </p>
            <p className="text-sm text-white/60">
              Проект «Городские реновации» • 2025
            </p>
          </div>
          
          <div>
            <h3 className="text-xl font-bold mb-4">Контакты</h3>
            <p className="text-white/80 mb-2">
              Telegram-канал организации:<br />
              <a href="https://t.me/u_renovate92" className="text-blue-accent hover:text-white transition-colors">
                @u_renovate92
              </a>
            </p>
            <p className="text-sm text-white/60 mt-4">
              Присоединяйтесь к нашему сообществу и следите за развитием проекта
            </p>
          </div>
        </div>
        
        <div className="border-t border-white/20 pt-6 text-center text-sm text-white/60">
          <p>Вместе мы сохраним историю Севастополя для будущих поколений</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
