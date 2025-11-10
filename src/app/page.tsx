import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Link from 'next/link'
import { ArrowRight, Palette, Gift, Home, Settings, Lightbulb, Star, CheckCircle } from 'lucide-react'

export default function HomePage() {
  const categories = [
    {
      name: 'Decoração',
      icon: Home,
      description: 'Vasos, molduras e objetos decorativos únicos',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop'
    },
    {
      name: 'Brinquedos e Presentes',
      icon: Gift,
      description: 'Brinquedos personalizados e presentes especiais',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop'
    },
    {
      name: 'Utilidades Domésticas',
      icon: Home,
      description: 'Organizadores, suportes e utensílios práticos',
      image: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&h=300&fit=crop'
    },
    {
      name: 'Peças Técnicas',
      icon: Settings,
      description: 'Componentes e peças de reposição sob medida',
      image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=400&h=300&fit=crop'
    },
    {
      name: 'Projetos Personalizados',
      icon: Lightbulb,
      description: 'Transformamos a tua ideia em realidade',
      image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=400&h=300&fit=crop'
    }
  ]

  const steps = [
    {
      number: '1',
      title: 'Escolhe o produto',
      description: 'Navega pela nossa seleção de produtos únicos'
    },
    {
      number: '2',
      title: 'Define como queres personalizar',
      description: 'Seleciona cores, materiais e opções de personalização'
    },
    {
      number: '3',
      title: 'Faz o pagamento',
      description: 'Pagamento seguro com várias opções disponíveis'
    },
    {
      number: '4',
      title: 'Envia fotos e medidas',
      description: 'Após o pagamento, envia os detalhes da personalização'
    },
    {
      number: '5',
      title: 'Recebe o teu artigo exclusivo',
      description: 'Produzimos e enviamos o teu produto personalizado'
    }
  ]

  const testimonials = [
    {
      name: 'Maria Silva',
      rating: 5,
      comment: 'Produto incrível! A qualidade superou as minhas expectativas.',
      product: 'Vaso personalizado'
    },
    {
      name: 'João Santos',
      rating: 5,
      comment: 'Atendimento excelente e entrega rápida. Recomendo!',
      product: 'Peça técnica'
    },
    {
      name: 'Ana Costa',
      rating: 5,
      comment: 'Adorei o resultado final. Exatamente como imaginei!',
      product: 'Brinquedo personalizado'
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#FF6F00] to-[#FF8F00] text-white py-20">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Transforma a tua ideia em realidade com a Creativ3D
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
            <strong>Personaliza. Cria. Recebe.</strong>
          </p>
          <p className="text-lg mb-10 max-w-2xl mx-auto opacity-90">
            Loja especializada em artigos únicos produzidos com impressora 3D. 
            Personalize cada detalhe e receba em casa o seu produto exclusivo.
          </p>
          <Link 
            href="/produtos"
            className="inline-flex items-center bg-white text-[#FF6F00] px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            Explorar Produtos
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>

      {/* Categorias */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1E1E1E] mb-4">
              Categorias Principais
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Descobre a nossa vasta gama de produtos impressos em 3D, todos personalizáveis
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.map((category, index) => {
              const IconComponent = category.icon
              return (
                <div 
                  key={index}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
                >
                  <div className="h-48 bg-gradient-to-br from-[#FF6F00] to-[#FF8F00] relative">
                    <img 
                      src={category.image} 
                      alt={category.name}
                      className="w-full h-full object-cover opacity-80"
                    />
                    <div className="absolute inset-0 bg-black/20"></div>
                    <div className="absolute top-4 left-4">
                      <IconComponent className="h-8 w-8 text-white" />
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-[#1E1E1E] mb-2">
                      {category.name}
                    </h3>
                    <p className="text-gray-600 mb-4">
                      {category.description}
                    </p>
                    <Link 
                      href="/produtos"
                      className="inline-flex items-center text-[#FF6F00] font-semibold hover:text-[#FF8F00] transition-colors"
                    >
                      Ver Produtos
                      <ArrowRight className="ml-1 h-4 w-4" />
                    </Link>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Como Funciona */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1E1E1E] mb-4">
              Como Funciona
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Processo simples e transparente para criar o teu produto personalizado
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-[#FF6F00] text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {step.number}
                </div>
                <h3 className="text-lg font-semibold text-[#1E1E1E] mb-2">
                  {step.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testemunhos */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1E1E1E] mb-4">
              O que dizem os nossos clientes
            </h2>
            <p className="text-lg text-gray-600">
              Avaliações reais de clientes satisfeitos
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4 italic">
                  "{testimonial.comment}"
                </p>
                <div className="border-t pt-4">
                  <p className="font-semibold text-[#1E1E1E]">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.product}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-16 bg-[#1E1E1E] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Pronto para criar algo único?
          </h2>
          <p className="text-lg mb-8 opacity-90">
            Junta-te a centenas de clientes satisfeitos e transforma a tua ideia em realidade
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/produtos"
              className="inline-flex items-center bg-[#FF6F00] text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-[#FF8F00] transition-all duration-300 transform hover:scale-105"
            >
              Ver Produtos
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link 
              href="/contactos"
              className="inline-flex items-center border-2 border-white text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white hover:text-[#1E1E1E] transition-all duration-300"
            >
              Contactar
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}