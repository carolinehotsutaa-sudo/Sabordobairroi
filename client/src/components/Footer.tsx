import { Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-card border-t mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold text-primary mb-4">Sabor do Bairro</h3>
            <p className="text-muted-foreground">
              Conectando vizinhos e promovendo o comércio local. Juntos, fortalecemos nossa comunidade.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Links Rápidos</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li><a href="/" className="hover:text-foreground transition-colors">Home</a></li>
              <li><a href="/quem-somos" className="hover:text-foreground transition-colors">Quem Somos</a></li>
              <li><a href="/produtos" className="hover:text-foreground transition-colors">Produtos</a></li>
              <li><a href="/contato" className="hover:text-foreground transition-colors">Contato</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contato</h4>
            <p className="text-muted-foreground">
              Quer divulgar seu negócio?<br />
              Entre em contato conosco!
            </p>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t text-center text-muted-foreground flex items-center justify-center gap-2">
          <span>© 2024 Sabor do Bairro. Feito com</span>
          <Heart className="w-4 h-4 text-primary fill-primary" />
          <span>para nossa comunidade.</span>
        </div>
      </div>
    </footer>
  );
}
