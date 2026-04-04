import { ImageWithFallback } from './figma/ImageWithFallback';
import { Github, Linkedin, Mail } from 'lucide-react';

export function Hero() {
  return (
    <section id="inicio" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 pt-16">
      <div className="container mx-auto px-4 py-16">
        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-16">
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Hola, soy Dayana <span className="text-blue-600">Desarrolladora Web Junior</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 mb-8">
              "Transformando ideas en experiencias digitales excepcionales"
            </p>
            <p className="text-lg text-gray-600 mb-8">
              Creando soluciones web modernas, responsive y centradas en el usuario
            </p>
            <div className="flex gap-4 justify-center md:justify-start">
              <a
                href="#contacto"
                className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Contáctame
              </a>
              <a
                href="https://github.com/DayanaMercedes?tab=repositories"
                className="border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-lg hover:bg-blue-50 transition-colors"
              >
                Ver Proyectos
              </a>
            </div>
            <div className="flex gap-6 mt-8 justify-center md:justify-start">
              <a href="https://github.com/DayanaMercedes?tab=repositories" className="text-gray-600 hover:text-blue-600 transition-colors">
                <Github size={28} />
              </a>
              <a href="https://www.linkedin.com/in/dayana-mercedes-machado-campo-919963371/" className="text-gray-600 hover:text-blue-600 transition-colors">
                <Linkedin size={28} />
              </a>
              <a href="https://mail.google.com/mail/u/0/#inbox" className="text-gray-600 hover:text-blue-600 transition-colors">
                <Mail size={28} />
              </a>
            </div>
          </div>
          <div className="flex-1 flex justify-center">
            <div className="relative">
              <div className="w-80 h-80 md:w-96 md:h-96 rounded-full overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src="/public/Perfil.jpeg"
                  alt="Developer workspace"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-blue-600 text-white p-6 rounded-lg text-center shadow-lg">
                <p className="text-2x1 font-bold">Me gustaría adquirir experiencia y contribuir con mis habilidades.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
