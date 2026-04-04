import { Calendar, Clock, ArrowRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Blog() {
  const articles = [
    {
      title: 'Mejores prácticas en React 2026',
      excerpt: 'Descubre las últimas tendencias y patrones para desarrollar aplicaciones React modernas y eficientes.',
      date: '15 Mar 2026',
      readTime: '5 min',
      category: 'Desarrollo',
    },
    {
      title: 'CSS Grid vs Flexbox: Cuándo usar cada uno',
      excerpt: 'Aprende las diferencias clave y casos de uso para estas poderosas herramientas de layout en CSS.',
      date: '10 Mar 2026',
      readTime: '7 min',
      category: 'Diseño',
    },
    {
      title: 'Optimización de rendimiento web',
      excerpt: 'Técnicas esenciales para mejorar la velocidad y el rendimiento de tus sitios web.',
      date: '5 Mar 2026',
      readTime: '6 min',
      category: 'Optimización',
    },
  ];

  return (
    <section id="blog" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Blog</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-4"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Artículos sobre desarrollo web, diseño y las últimas tendencias tecnológicas
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {articles.map((article, index) => (
            <article
              key={index}
              className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow border border-gray-100"
            >
              <div className="h-48 bg-gradient-to-br from-blue-400 to-indigo-600 relative overflow-hidden">
                <ImageWithFallback
                  src="src\asset\Perfil.jpeg"
                  alt={article.title}
                  className="w-full h-full object-cover opacity-80"
                />
                <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full text-sm font-semibold text-blue-600">
                  {article.category}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3 hover:text-blue-600 transition-colors">
                  {article.title}
                </h3>
                <p className="text-gray-600 mb-4">{article.excerpt}</p>
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                  <div className="flex items-center gap-1">
                    <Calendar size={16} />
                    {article.date}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock size={16} />
                    {article.readTime}
                  </div>
                </div>
                <a
                  href="#"
                  className="flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-700 transition-colors"
                >
                  Leer más
                  <ArrowRight size={18} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
