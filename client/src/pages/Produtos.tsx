import BusinessCard from "@/components/BusinessCard";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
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

export default function Produtos() {
  const [selectedCategory, setSelectedCategory] = useState<string>("Todos");

  const businesses = [
    {
      id: "1",
      name: "Restaurante Moramey",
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

  const categories = ["Todos", "Restaurante", "Confeitaria"];

  const filteredBusinesses = selectedCategory === "Todos" 
    ? businesses 
    : businesses.filter(b => b.category === selectedCategory);

  return (
    <div className="min-h-screen bg-background">
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              Nossos Empreendedores
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Descubra os talentos e sabores únicos do nosso bairro
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
            {categories.map((category) => (
              <Badge
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                className="cursor-pointer px-6 py-2 text-sm hover-elevate"
                onClick={() => setSelectedCategory(category)}
                data-testid={`filter-${category.toLowerCase()}`}
              >
                {category}
              </Badge>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filteredBusinesses.map((business) => (
              <BusinessCard key={business.id} {...business} />
            ))}
          </div>

          {filteredBusinesses.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">
                Nenhum empreendedor encontrado nesta categoria.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
