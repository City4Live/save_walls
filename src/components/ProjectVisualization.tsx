import { useState, useEffect } from "react";
import { ExternalLink, X } from "lucide-react";
import { Dialog, DialogContent } from "./ui/dialog";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "./ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import historical1 from "@/assets/historical_1.jpg";
import historical2 from "@/assets/historical_2.jpg";
import historical3 from "@/assets/historical_3.jpg";
import historical4 from "@/assets/historical_4.jpg";
import official1 from "@/assets/official_1.jpg";
import official2 from "@/assets/official_2.jpg";
import official3 from "@/assets/official_3.jpg";
import official1_mod from "@/assets/official_1_mod.png";
import official2_mod from "@/assets/official_2_mod.png";
import proposed1 from "@/assets/proposed_1.jpg";
import proposed2 from "@/assets/proposed_2.jpg";
import proposed3 from "@/assets/proposed_3.jpg";
import historicalFiles from "@/data/historical_files.json";

const ProjectVisualization = () => {
  const [selectedImage, setSelectedImage] = useState<{ src: string; alt: string } | null>(null);
  const [isViewerOpen, setIsViewerOpen] = useState(false);

  useEffect(() => {
    const handlePopState = () => {
      if (isViewerOpen) {
        setIsViewerOpen(false);
        setSelectedImage(null);
      }
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [isViewerOpen]);

  const openViewer = (src: string, alt: string) => {
    setSelectedImage({ src, alt });
    setIsViewerOpen(true);
    window.history.pushState({ imageViewer: true }, "");
  };

  const closeViewer = () => {
    setIsViewerOpen(false);
    setSelectedImage(null);
    if (window.history.state?.imageViewer) {
      window.history.back();
    }
  };
  const historicalImages = [
    { src: historical1, alt: "Историческое фото улицы Адмирала Октябрьского 1" },
    { src: historical2, alt: "Историческое фото улицы Адмирала Октябрьского 2" },
    { src: historical3, alt: "Историческое фото улицы Адмирала Октябрьского 3" },
    { src: historical4, alt: "Историческое фото улицы Адмирала Октябрьского 4" },
  ];

  const officialImages = [
    { src: official1_mod, alt: "❌ Деревья и кустарники уничтожены", showMsg: true },
    { src: official3, alt: "Фотография реального цвета предлагаемого гранита - Телеграмм Людмилы Борденюк", showMsg: true },
    { src: official2_mod, alt: "❌ Деревья и кустарники уничтожены", showMsg: true },
    { src: official1, alt: "Проект реконструкции с тёмным гранитом 1", showMsg: false },
    { src: official2, alt: "Проект реконструкции с тёмным гранитом 2", showMsg: false },
  ];

  const proposedImages = [
    { src: proposed1, alt: "Концепция со светлым камнем 1" },
    { src: proposed2, alt: "Концепция со светлым камнем 2" },
    { src: proposed3, alt: "Концепция со светлым камнем 3" },
  ];

  return (
    <section className="py-12 md:py-16 bg-card">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Сравните: было — по проекту — может быть
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Архивные фотографии, текущий проект реконструкции и наше предложение по восстановлению исторического облика
          </p>
        </div>
        
        <div className="space-y-12">
          {/* Historical Section */}
          <div>
            <h3 className="text-2xl font-bold mb-2 text-center">Исторические фото</h3>
            <Carousel 
              className="w-full max-w-5xl mx-auto"
              plugins={[
                Autoplay({
                  delay: 4000,
                  stopOnInteraction: true,
                  stopOnMouseEnter: true,
                }),
              ]}
            >
              <CarouselContent>
                {historicalImages.map((image, index) => {
                  const sourceData = historicalFiles.find(f => f.file === `historical_${index + 1}.jpg`);
                  return (
                    <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                      <div className="group relative overflow-hidden rounded-lg border border-border cursor-pointer h-64 flex items-center justify-center bg-muted">
                        <img
                          src={image.src}
                          alt={image.alt}
                          className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
                          onClick={() => openViewer(image.src, image.alt)}
                        />
                        {sourceData && (
                          <a
                            href={sourceData.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="absolute bottom-2 right-2 bg-background/90 backdrop-blur-sm px-3 py-1.5 rounded-md text-sm text-foreground hover:bg-accent hover:text-accent-foreground transition-colors flex items-center gap-1.5"
                            onClick={(e) => e.stopPropagation()}
                          >
                            Источник
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    </CarouselItem>
                  );
                })}
              </CarouselContent>
              <CarouselPrevious className="left-2 md:left-4" />
              <CarouselNext className="right-2 md:right-4" />
            </Carousel>
            <div className="mt-6 text-center">
              <p className="text-muted-foreground max-w-3xl mx-auto">
                Архивные фотографии улицы показывают традиционный облик с историческим камнем
              </p>
            </div>
          </div>

          {/* Official Project Section */}
          <div>
            <h3 className="text-2xl font-bold mb-2 text-center">Проект властей</h3>
            <Carousel 
              className="w-full max-w-5xl mx-auto"
              plugins={[
                Autoplay({
                  delay: 4000,
                  stopOnInteraction: true,
                  stopOnMouseEnter: true,
                }),
              ]}
            >
              <CarouselContent>
                {officialImages.map((image, index) => (
                  <CarouselItem key={index} className="md:basis-1/2">
                    <div className="group relative overflow-hidden rounded-lg border border-border cursor-pointer h-64 flex items-center justify-center bg-muted">
                      <img
                        src={image.src}
                        alt={image.alt}
                        className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
                        onClick={() => openViewer(image.src, image.alt)}
                      />
                      {image.showMsg && (
                        <div className="absolute bottom-2 left-2 mr-2 bg-background/90 backdrop-blur-sm px-3 flex align-items py-2 rounded-md text-sm">
                          <span className="text-foreground">{image.alt}</span>
                        </div>
                      )}
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="left-2 md:left-4" />
              <CarouselNext className="right-2 md:right-4" />
            </Carousel>
            <div className="mt-6 text-center">
              <p className="text-muted-foreground max-w-3xl mx-auto mb-3">
                Планируемая реконструкция с использованием тёмного гранита
              </p>
              <p className="text-destructive font-semibold max-w-3xl mx-auto">
                ❌ Деревья и кустарники уничтожены, их восстановление проектом не предусмотрено
              </p>
            </div>
          </div>

          {/* Proposed Concept Section */}
          <div>
            <h3 className="text-2xl font-bold mb-2 text-center">Наша концепция</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {proposedImages.map((image, index) => (
                <div key={index} className="overflow-hidden rounded-lg border border-border cursor-pointer h-80 flex items-center justify-center bg-muted">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-contain transition-transform duration-300 hover:scale-105"
                    onClick={() => openViewer(image.src, image.alt)}
                  />
                </div>
              ))}
            </div>
            <div className="mt-6 text-center">
              <p className="text-muted-foreground mb-6 text-center">
                Предлагаемая концепция восстановления исторического облика со светлым камнем и озеленением
              </p>
            </div>
        </div>

        <Dialog open={isViewerOpen} onOpenChange={closeViewer}>
          <DialogContent className="max-w-[95vw] max-h-[95vh] p-0 overflow-hidden bg-black/95 flex items-center justify-center">
            <button
              onClick={closeViewer}
              className="absolute top-4 right-4 z-50 rounded-full bg-background/80 p-2 hover:bg-background transition-colors"
              aria-label="Закрыть"
            >
              <X className="h-5 w-5" />
            </button>
            {selectedImage && (
              <img
                src={selectedImage.src}
                alt={selectedImage.alt}
                className="w-full max-h-[95vh] object-contain"
              />
            )}
          </DialogContent>
        </Dialog>
        </div>
      </div>
    </section>
  );
};

export default ProjectVisualization;
