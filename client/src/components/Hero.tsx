import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroImage from "@assets/generated_images/Community_market_hero_banner_011b24e5.png";

export default function Hero() {
  return (
    <div className="relative h-[80vh] min-h-[500px] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
          Apoie Quem Está Perto de Você
        </h1>
        <p className="text-xl sm:text-2xl text-white/90 mb-8 max-w-2xl mx-auto">
          Descubra produtos artesanais e sabores únicos dos pequenos empreendedores do seu bairro
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a href="/produtos">
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary text-primary-foreground font-semibold px-8"
              data-testid="button-hero-produtos"
            >
              Ver Produtos
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </a>
          <a href="/contato">
            <Button 
              size="lg" 
              variant="outline" 
              className="backdrop-blur-sm bg-white/10 text-white border-white/30 hover:bg-white/20 font-semibold px-8"
              data-testid="button-hero-contato"
            >
              Divulgue Seu Negócio
            </Button>
          </a>
        </div>
      </div>
    </div>
  );
}
