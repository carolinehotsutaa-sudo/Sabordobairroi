import { Card } from "@/components/ui/card";
import { Heart, Users, Handshake, Sparkles } from "lucide-react";

export default function QuemSomos() {
  const values = [
    {
      icon: Heart,
      title: "Apoio Mútuo",
      description: "Acreditamos que ao apoiar nossos vizinhos empreendedores, fortalecemos toda a comunidade e criamos um ciclo virtuoso de prosperidade compartilhada."
    },
    {
      icon: Users,
      title: "Comunidade Forte",
      description: "Cada negócio local é parte da identidade do nosso bairro. Juntos, construímos laços que vão além das transações comerciais."
    },
    {
      icon: Handshake,
      title: "Confiança",
      description: "Conhecer pessoalmente quem produz o que consumimos cria uma relação de confiança e transparência única."
    },
    {
      icon: Sparkles,
      title: "Qualidade Artesanal",
      description: "Produtos feitos com dedicação, carinho e a expertise que só pequenos empreendedores conseguem oferecer."
    }
  ];

  return (
    <div>
      <section className="py-16 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl font-bold text-center mb-8">
            Quem Somos
          </h1>
          
          <div className="prose prose-lg max-w-none">
            <p className="text-lg text-muted-foreground mb-6">
              O <span className="font-semibold text-primary">Sabor do Bairro</span> nasceu de um sonho simples: 
              criar uma ponte entre vizinhos que empreendem e vizinhos que consomem. Em um mundo cada vez 
              mais digital e distante, acreditamos no poder das relações locais e no impacto positivo que 
              elas geram.
            </p>

            <p className="text-lg text-muted-foreground mb-6">
              Nossa plataforma é mais do que um catálogo de produtos - é um movimento de valorização do 
              trabalho local, do conhecimento artesanal e da economia solidária. Cada empreendedor que 
              divulgamos tem uma história, um talento único e o compromisso de servir a comunidade com 
              excelência.
            </p>

            <p className="text-lg text-muted-foreground mb-8">
              Quando você escolhe comprar de um pequeno empreendedor do bairro, está fazendo muito mais 
              do que uma simples compra. Está investindo em sonhos, fortalecendo famílias e contribuindo 
              para que nosso bairro seja mais humano, próspero e acolhedor.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">
            Nossos Valores
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {values.map((value, index) => (
              <Card key={index} className="p-6 hover-elevate">
                <div className="flex items-start gap-4">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 shrink-0">
                    <value.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{value.title}</h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Faça Parte Desta História
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Se você é um empreendedor local e quer divulgar seu negócio, ou se conhece alguém que 
            merece estar aqui, entre em contato conosco. Juntos, fazemos nosso bairro mais forte!
          </p>
          <a 
            href="/contato" 
            className="inline-block bg-primary text-primary-foreground px-8 py-3 rounded-md font-semibold hover:opacity-90 transition-opacity"
            data-testid="button-contato"
          >
            Entre em Contato
          </a>
        </div>
      </section>
    </div>
  );
}
