import { Code, Palette, Zap, Users } from 'lucide-react';

export function About() {
  const skills = ['HTML', 'CSS', 'JavaScript', 'React', 'TypeScript', 'Bootstrap', 'Tailwind CSS', 'Git', 'Python', 'Node.js', 'API REST', 'Angular', 'Vue.js'];

  const features = [
    {
      icon: <Code className="w-8 h-8" />,
      title: 'Desarrollo Frontend',
      description: 'Experta en crear interfaces modernas y responsivas',
    },
    {
      icon: <Palette className="w-8 h-8" />,
      title: 'Diseño UI/UX',
      description: 'Enfocada en la experiencia del usuario y diseño visual',
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Optimización',
      description: 'Sitios web rápidos y optimizados para SEO',
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Trabajo en Equipo',
      description: 'Colaboración efectiva y comunicación clara',
    },
  ];

  return (
    <section id="sobre-mi" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Sobre mí</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
        </div>

        <div className="max-w-4xl mx-auto mb-16">
          <div className="bg-gray-50 p-8 rounded-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Biografía</h3>
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              Soy un desarrolladora web apasionada por la creación de aplicaciones web modernas y escalables.
              Mi conocimiento se centra en el desarrollo frontend.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Me gustaría trabajar en diversos proyectos, desde sitios corporativos hasta aplicaciones web complejas,
              siempre enfocándome en crear experiencias de usuario excepcionales y código de alta calidad.
            </p>
          </div>
        </div>

        <div className="max-w-4xl mx-auto mb-16">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Habilidades Técnicas</h3>
          <div className="flex flex-wrap gap-4 justify-center">
            {skills.map((skill) => (
              <div
                key={skill}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold shadow-md hover:bg-blue-700 transition-colors"
              >
                {skill}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow border border-gray-100"
            >
              <div className="text-blue-600 mb-4">{feature.icon}</div>
              <h4 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h4>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
