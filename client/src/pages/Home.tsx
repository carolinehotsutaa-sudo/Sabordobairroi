import Hero from "@/components/Hero";
import BusinessCard from "@/components/BusinessCard";
import { Card } from "@/components/ui/card";
import { Heart, Users, Store } from "lucide-react";
import morameyImage from "@assets/image_1762611886418.png";
import toqueDoceImage from "@assets/image_1762612170724.png";
import menuImage1 from "@assets/image_1762612903491.png";
import menuImage2 from "@assets/image_1762612927244.png";
import menuImage3 from "@assets/image_1762612944241.png";
import menuImage4 from "@assets/image_1762612965110.png";
import morameyMenu1 from "@assets/image_1762613113664.png";
import morameyMenu2 from "@assets/image_1762613139361.png";
import morameyMenu3 from "@assets/image_1762613150659.png";
import morameyMenu4 from "@assets/image_1762613194158.png";

export default function Home() {
  const businesses = [
    {
      id: "1",
      name: "Restaurante Moramay",
      category: "Restaurante",
      image: morameyImage,
      address: "Av. da Barreira Grande, 1844 - Vila Bancária, São Paulo",
      phone: "(11) 91148-8005",
      hours: [
        { day: "Segunda a Sexta", time: "10:00 - 15:00" },
        { day: "Sábado", time: "10:00 - 15:00" },
        { day: "Domingo", time: "Fechado" }
      ],
      menuImages: [morameyMenu1, morameyMenu2, morameyMenu3, morameyMenu4]
    },
    {
      id: "2",
      name: "Confeitaria Toque Doce",
      category: "Confeitaria",
      image: toqueDoceImage,
      address: "Alameda dos Contadores, 80, Vila Bancária, São Paulo",
      phone: "(11) 2717-1360",
      hours: [
        { day: "Segunda a Sexta", time: "10:00 - 18:00" },
        { day: "Sábado", time: "Fechado" },
        { day: "Domingo", time: "Fechado" }
      ],
      menuImages: [menuImage1, menuImage2, menuImage3, menuImage4]
    }
  ];

  const values = [
    {
      icon: Heart,
      title: "Apoio Local",
      description: "Fortalecemos a economia do nosso bairro consumindo de quem está perto"
    },
    {
      icon: Users,
      title: "Comunidade",
      description: "Criamos laços entre vizinhos e promovemos o espírito de coletividade"
    },
    {
      icon: Store,
      title: "Qualidade",
      description: "Produtos artesanais feitos com dedicação e amor pelos nossos empreendedores"
    }
  ];

  return (
    <div>
      <Hero />

      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Conheça Nossa Missão
            </h2>
            <p className="text-lg text-muted-foreground">
              O Sabor do Bairro nasceu do desejo de unir a comunidade e valorizar o trabalho 
              de pequenos empreendedores. Acreditamos que cada compra local é um voto de confiança 
              em nossos vizinhos e um passo para um bairro mais forte e acolhedor.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {values.map((value, index) => (
              <Card key={index} className="p-6 text-center hover-elevate">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                  <value.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Empreendedores em Destaque
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Conheça alguns dos negócios locais que fazem parte da nossa comunidade
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 lg:gap-8">
            {businesses.map((business) => (
              <BusinessCard key={business.id} {...business} />
            ))}
          </div>

          <div className="text-center mt-12">
            <a 
              href="/produtos" 
              className="inline-block text-primary hover:underline font-semibold"
              data-testid="link-ver-todos"
            >
              Ver todos os empreendedores →
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
