import { MapPin, Phone, Mail, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-foreground text-background pt-16 pb-8 border-t-[8px] border-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          {/* Brand Col */}
          <div className="flex flex-col items-start">
            <div className="flex items-center gap-3 mb-6">
              <img 
                src="https://idoxeyh.sufydely.com/logo.jpeg" 
                alt="Logo" 
                className="w-16 h-16 rounded-full border-2 border-primary object-cover"
              />
              <div>
                <h3 className="text-2xl font-bold text-white">Vale do Sapucaí</h3>
                <p className="text-primary font-medium tracking-widest text-sm">Cerâmica</p>
              </div>
            </div>
            <p className="text-background/70 text-sm max-w-sm">
              Desde 1993 produzindo qualidade e construindo a base de grandes obras com a força do barro e a tradição de nossa terra.
            </p>
          </div>

          {/* Contact Info Col */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6 uppercase tracking-wider">Contato</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-background/80 hover:text-white transition-colors">
                <Phone className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <a href="https://wa.me/5535999578635" target="_blank" rel="noopener noreferrer">
                  (35) 99957-8635
                </a>
              </li>
              <li className="flex items-start gap-3 text-background/80 hover:text-white transition-colors">
                <Mail className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <a href="mailto:ceramicavaledosapucai@yahoo.com.br">
                  ceramicavaledosapucai@yahoo.com.br
                </a>
              </li>
              <li className="flex items-start gap-3 text-background/80 hover:text-white transition-colors">
                <Instagram className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <a href="https://www.instagram.com/ceramicavaledosapucai" target="_blank" rel="noopener noreferrer">
                  @ceramicavaledosapucai
                </a>
              </li>
            </ul>
          </div>

          {/* Address Col */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6 uppercase tracking-wider">Localização</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-background/80">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span>
                  Av. Frederico de Paula Cunha, Nº 71<br/>
                  Maristela – Santa Rita do Sapucaí, MG<br/>
                  CEP 37540-000
                </span>
              </li>
              <li className="text-background/50 text-sm mt-4">
                CNPJ: 54.061.011/0001-00
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-background/10 text-center text-background/50 text-sm flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>© {new Date().getFullYear()} Cerâmica Vale do Sapucaí. Todos os direitos reservados.</p>
          <p>Construindo com a força da nossa terra.</p>
        </div>
      </div>
    </footer>
  );
}
