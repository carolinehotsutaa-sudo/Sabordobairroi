import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Clock } from "lucide-react";

export interface BusinessCardProps {
  id: string;
  name: string;
  category: string;
  image: string;
  address: string;
  phone: string;
  hours: Array<{ day: string; time: string }>;
  menuImages?: string[];
}

export default function BusinessCard({ 
  name, 
  category, 
  image, 
  address, 
  phone, 
  hours,
  menuImages 
}: BusinessCardProps) {
  return (
    <Card className="overflow-hidden hover-elevate" data-testid={`card-business-${name.toLowerCase().replace(/\s/g, "-")}`}>
      <div className="aspect-[4/3] overflow-hidden">
        <img 
          src={image} 
          alt={name} 
          className="w-full h-full object-cover transition-transform hover:scale-105 duration-300"
        />
      </div>
      <div className="p-6 space-y-4">
        <div>
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="text-xl font-bold" data-testid={`text-business-name-${name.toLowerCase().replace(/\s/g, "-")}`}>
              {name}
            </h3>
            <Badge variant="secondary" className="shrink-0" data-testid={`badge-category-${category.toLowerCase()}`}>
              {category}
            </Badge>
          </div>
        </div>

        <div className="space-y-3 text-sm">
          <div className="flex items-start gap-2">
            <MapPin className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
            <span className="text-muted-foreground" data-testid="text-address">{address}</span>
          </div>

          <div className="flex items-center gap-2">
            <Phone className="w-4 h-4 text-muted-foreground shrink-0" />
            <a 
              href={`tel:${phone.replace(/\D/g, '')}`} 
              className="text-muted-foreground hover:text-primary transition-colors"
              data-testid="link-phone"
            >
              {phone}
            </a>
          </div>

          <div className="flex items-start gap-2">
            <Clock className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
            <div className="flex-1">
              <div className="text-muted-foreground space-y-1">
                {hours.map((item, index) => (
                  <div key={index} className="flex justify-between gap-4">
                    <span className="font-medium">{item.day}</span>
                    <span>{item.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {menuImages && menuImages.length > 0 && (
          <div>
            <h4 className="text-sm font-semibold mb-3">Destaques do Cardápio</h4>
            <div className="grid grid-cols-2 gap-2">
              {menuImages.map((img, index) => (
                <div key={index} className="aspect-[3/4] overflow-hidden rounded-md">
                  <img 
                    src={img} 
                    alt={`Produto ${index + 1}`}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        <Button 
          className="w-full" 
          variant="outline"
          onClick={() => window.open(`tel:${phone.replace(/\D/g, '')}`, '_self')}
          data-testid="button-contact"
        >
          Entrar em Contato
        </Button>
      </div>
    </Card>
  );
}
