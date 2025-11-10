import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Link from 'next/link'
import { CheckCircle, Award, Users, Lightbulb } from 'lucide-react'

export default function SobrePage() {
  const values = [
    {
      icon: Lightbulb,
      title: 'Inovação',
      description: 'Utilizamos as mais recentes tecnologias de impressão 3D para criar produtos únicos e funcionais.'
    },
    {
      icon: Award,
      title: 'Qualidade',
      description: 'Cada produto passa por rigorosos controlos de qualidade para garantir a máxima satisfação.'
    },
    {
      icon: Users,
      title: 'Personalização',
      description: 'Trabalhamos contigo para transformar as tuas ideias em produtos reais e personalizados.'
    },
    {
      icon: CheckCircle,
      title: 'Compromisso',
      description: 'Estamos comprometidos em entregar produtos que superem as tuas expectativas.'
    }
  ]

  const stats = [
    { number: '500+', label: 'Produtos Criados' },
    { number: '200+', label: 'Clientes Satisfeitos' },
    { number: '50+', label: 'Projetos Personalizados' },
    { number: '99%', label: 'Taxa de Satisfação' }
  ]

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#FF6F00] to-[#FF8F00] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Sobre a Creativ3D
          </h1>
          <p className="text-xl max-w-3xl mx-auto">
            Transformamos imaginação em realidade através da impressão 3D personalizada
          </p>
        </div>
      </section>

      {/* Nossa História */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1E1E1E] mb-6">
                A Nossa História
              </h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  A Creativ3D nasceu da paixão por tecnologia e criatividade. Fundada em 2020, 
                  começámos como um pequeno projeto para criar produtos personalizados usando 
                  impressão 3D.
                </p>
                <p>
                  Hoje, somos uma referência em Portugal na criação de artigos únicos e 
                  personalizados. Produzimos desde objetos decorativos até peças técnicas 
                  complexas, sempre com foco na qualidade e inovação.
                </p>
                <p>
                  Cada produto é pensado para refletir a tua ideia, transformando imaginação 
                  em realidade através da tecnologia de impressão 3D mais avançada.
                </p>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=600&h=400&fit=crop"
                alt="Impressora 3D em funcionamento"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-[#FF6F00] text-white p-6 rounded-2xl">
                <div className="text-2xl font-bold">4+ Anos</div>
                <div className="text-sm">de Experiência</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Estatísticas */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1E1E1E] mb-4">
              Os Nossos Números
            </h2>
            <p className="text-lg text-gray-600">
              Resultados que demonstram a nossa dedicação e qualidade
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-[#FF6F00] mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Nossos Valores */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1E1E1E] mb-4">
              Os Nossos Valores
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Princípios que guiam o nosso trabalho e definem a nossa identidade
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const IconComponent = value.icon
              return (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-[#FF6F00] text-white rounded-full flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-bold text-[#1E1E1E] mb-3">
                    {value.title}
                  </h3>
                  <p className="text-gray-600">
                    {value.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Processo de Trabalho */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1E1E1E] mb-4">
              Como Trabalhamos
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Do conceito à entrega, seguimos um processo rigoroso para garantir a qualidade
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="w-12 h-12 bg-[#FF6F00] text-white rounded-lg flex items-center justify-center text-xl font-bold mb-4">
                1
              </div>
              <h3 className="text-xl font-bold text-[#1E1E1E] mb-3">
                Design & Modelação
              </h3>
              <p className="text-gray-600">
                Criamos ou adaptamos o modelo 3D baseado nas tuas especificações, 
                garantindo que todos os detalhes estão perfeitos.
              </p>
            </div>
            
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="w-12 h-12 bg-[#FF6F00] text-white rounded-lg flex items-center justify-center text-xl font-bold mb-4">
                2
              </div>
              <h3 className="text-xl font-bold text-[#1E1E1E] mb-3">
                Impressão & Produção
              </h3>
              <p className="text-gray-600">
                Utilizamos impressoras 3D de alta qualidade e materiais premium 
                para produzir o teu produto com máxima precisão.
              </p>
            </div>
            
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="w-12 h-12 bg-[#FF6F00] text-white rounded-lg flex items-center justify-center text-xl font-bold mb-4">
                3
              </div>
              <h3 className="text-xl font-bold text-[#1E1E1E] mb-3">
                Acabamento & Entrega
              </h3>
              <p className="text-gray-600">
                Fazemos os acabamentos finais, controlo de qualidade e embalamos 
                cuidadosamente para envio seguro.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#1E1E1E] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Pronto para criar algo incrível?
          </h2>
          <p className="text-lg mb-8 opacity-90">
            Junta-te à nossa comunidade de criadores e transforma as tuas ideias em realidade
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/produtos"
              className="inline-flex items-center bg-[#FF6F00] text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-[#FF8F00] transition-all duration-300 transform hover:scale-105"
            >
              Ver Produtos
            </Link>
            <Link 
              href="/contactos"
              className="inline-flex items-center border-2 border-white text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white hover:text-[#1E1E1E] transition-all duration-300"
            >
              Contactar-nos
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}