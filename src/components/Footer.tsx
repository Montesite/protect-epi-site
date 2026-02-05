import { Mail, Phone, MapPin, Shield } from "lucide-react";
import logo from "@/assets/logo.png";
const Footer = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };
  const quickLinks = [{
    label: "Início",
    id: "hero"
  }, {
    label: "Sobre",
    id: "about"
  }, {
    label: "Serviços",
    id: "services"
  }, {
    label: "Contato",
    id: "contact"
  }];
  return <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-8 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-6 sm:mb-8">
          {/* Logo e Slogan */}
          <div className="space-y-4 text-center sm:text-left">
            <div className="flex flex-col sm:flex-row items-center gap-3">
              <div className="bg-white rounded-full p-1 flex items-center justify-center flex-shrink-0">
                <img src={logo} alt="PROTECT EPI" className="h-20 w-20 sm:h-24 sm:w-24 object-contain" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg sm:text-xl font-bold">PROTECT EPI</span>
                <span className="text-xs sm:text-sm text-primary-foreground/80">
                  Sua proteção, nossa missão
                </span>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-primary-foreground/70 leading-relaxed">
              Oferecemos EPIs de qualidade que garantem segurança, conforto e
              confiança no dia a dia de trabalho.
            </p>
          </div>

          {/* Links Rápidos */}
          <div className="text-center sm:text-left">
            <h3 className="text-base sm:text-lg font-bold mb-3 sm:mb-4">Links rápidos</h3>
            <ul className="space-y-2">
              {quickLinks.map(link => <li key={link.id}>
                  <button onClick={() => scrollToSection(link.id)} className="text-xs sm:text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors duration-200">
                    {link.label}
                  </button>
                </li>)}
            </ul>
          </div>

          {/* Contato */}
          <div className="text-center sm:text-left">
            <h3 className="text-base sm:text-lg font-bold mb-3 sm:mb-4">Contato</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 justify-center sm:justify-start">
                <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-accent flex-shrink-0 mt-0.5" />
                <a href="tel:+551732067413" className="text-xs sm:text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors duration-200">
                  (17) 3206-7413
                </a>
              </li>
              <li className="flex items-start gap-2 justify-center sm:justify-start">
                <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-accent flex-shrink-0 mt-0.5" />
                <a href="https://wa.me/5517997528116" target="_blank" rel="noopener noreferrer" className="text-xs sm:text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors duration-200">
                  WhatsApp: (17) 99752-8116
                </a>
              </li>
              <li className="flex items-start gap-2 justify-center sm:justify-start">
                <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-accent flex-shrink-0 mt-0.5" />
                <a href="mailto:comercial.protectepi@gmail.com" className="text-xs sm:text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors duration-200 break-all">
                  comercial.protectepi@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2 justify-center sm:justify-start">
                <svg className="w-4 h-4 sm:w-5 sm:h-5 text-accent flex-shrink-0 mt-0.5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
                <a href="https://www.instagram.com/epprotectepis" target="_blank" rel="noopener noreferrer" className="text-xs sm:text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors duration-200">
                  @epprotectepis
                </a>
              </li>
              <li className="flex items-start gap-2 justify-center sm:justify-start">
                <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-accent flex-shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm text-primary-foreground/70">
                  Av José Rodrigues Lisboa, 440 - Jardim Alice, São José do Rio
                  Preto
                </span>
              </li>
            </ul>
          </div>

          {/* Horário */}
          <div className="text-center sm:text-left">
            <h3 className="text-base sm:text-lg font-bold mb-3 sm:mb-4">Horário de atendimento</h3>
            <p className="text-xs sm:text-sm text-primary-foreground/70 mb-4">
              Segunda a sexta
              <br />
              08:00 às 18:00
            </p>
            <div className="bg-accent/20 backdrop-blur-sm rounded-lg p-3 sm:p-4 border border-accent/30">
              <p className="text-xs sm:text-sm font-semibold mb-2">CNPJ</p>
              <p className="text-xs sm:text-sm text-primary-foreground/70">
                45.079.649/0001-88
              </p>
            </div>
          </div>
        </div>

        {/* Divisor */}
        <div className="border-t border-primary-foreground/20 pt-6 sm:pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4">
            <p className="text-xs sm:text-sm text-primary-foreground/60 text-center sm:text-left">
              © {new Date().getFullYear()} PROTECT EPI. Todos os direitos
              reservados.
            </p>
            <p className="text-xs sm:text-sm text-primary-foreground/60 text-center sm:text-right">
              Desenvolvido com segurança e qualidade
            </p>
          </div>
        </div>
      </div>
    </footer>;
};
export default Footer;