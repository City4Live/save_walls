import { Share2, MessageCircle } from "lucide-react";
import { Button } from "./ui/button";
import { toast } from "sonner";

const SocialShare = () => {
  const shareUrl = window.location.href;
  const shareText = "Помогите сохранить исторический облик улицы Адмирала Октябрьского в Севастополе!";

  const handleTelegramShare = () => {
    const telegramUrl = `https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`;
    window.open(telegramUrl, '_blank', 'noopener,noreferrer');
  };

  const handleVKShare = () => {
    const vkUrl = `https://vk.com/share.php?url=${encodeURIComponent(shareUrl)}&title=${encodeURIComponent(shareText)}`;
    window.open(vkUrl, '_blank', 'noopener,noreferrer');
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareUrl);
    toast.success("Ссылка скопирована!");
  };

  return (
    <section className="py-8 md:py-12 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 max-w-4xl text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-4">
          Расскажите об этой инициативе
        </h2>
        <p className="text-lg mb-6 text-primary-foreground/90">
          Чем больше людей узнают о проблеме, тем выше шанс быть услышанными
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Button
            onClick={handleTelegramShare}
            variant="secondary"
            size="lg"
            className="gap-2"
          >
            <MessageCircle className="h-5 w-5" />
            Поделиться в Telegram
          </Button>
          <Button
            onClick={handleVKShare}
            variant="secondary"
            size="lg"
            className="gap-2"
          >
            <Share2 className="h-5 w-5" />
            Поделиться ВКонтакте
          </Button>
          <Button
            onClick={handleCopyLink}
            variant="outline"
            size="lg"
            className="gap-2 bg-white/10 border-white/20 text-white hover:bg-white/20"
          >
            <Share2 className="h-5 w-5" />
            Скопировать ссылку
          </Button>
        </div>
      </div>
    </section>
  );
};

export default SocialShare;
