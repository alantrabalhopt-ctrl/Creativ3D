import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Link from 'next/link'
import { Star, ShoppingCart, Heart, Filter } from 'lucide-react'

export default function ProdutosPage() {
  const products = [
    {
      id: 1,
      name: 'Vaso Geométrico Personalizado',
      price: 25.99,
      originalPrice: 35.99,
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop',
      rating: 4.8,
      reviews: 24,
      category: 'Decoração',
      materials: ['PLA', 'ABS'],
      colors: ['Branco', 'Preto', 'Laranja', 'Azul'],
      customizable: true,
      productionTime: '3-5 dias'
    },
    {
      id: 2,
      name: 'Organizador de Secretária',
      price: 18.50,
      image: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&h=400&fit=crop',
      rating: 4.9,
      reviews: 31,
      category: 'Utilidades',
      materials: ['PLA', 'PETG'],
      colors: ['Branco', 'Cinza', 'Preto'],
      customizable: true,
      productionTime: '2-4 dias'
    },
    {
      id: 3,
      name: 'Brinquedo Educativo Personalizado',
      price: 22.00,
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop',
      rating: 5.0,
      reviews: 18,
      category: 'Brinquedos',
      materials: ['PLA'],
      colors: ['Multicolor', 'Azul', 'Verde', 'Rosa'],
      customizable: true,
      productionTime: '4-6 dias'
    },
    {
      id: 4,
      name: 'Suporte para Telemóvel',
      price: 12.99,
      originalPrice: 16.99,
      image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=400&h=400&fit=crop',
      rating: 4.7,
      reviews: 42,
      category: 'Utilidades',
      materials: ['PLA', 'ABS'],
      colors: ['Preto', 'Branco', 'Laranja'],
      customizable: false,
      productionTime: '1-2 dias'
    },
    {
      id: 5,
      name: 'Luminária Decorativa LED',
      price: 45.00,
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop',
      rating: 4.9,
      reviews: 15,
      category: 'Decoração',
      materials: ['PLA', 'PETG'],
      colors: ['Branco', 'Transparente'],
      customizable: true,
      productionTime: '5-7 dias'
    },
    {
      id: 6,
      name: 'Peça de Reposição Personalizada',
      price: 8.50,
      image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=400&h=400&fit=crop',
      rating: 4.6,
      reviews: 28,
      category: 'Técnicas',
      materials: ['ABS', 'PETG', 'Nylon'],
      colors: ['Preto', 'Cinza', 'Branco'],
      customizable: true,
      productionTime: '2-3 dias'
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#FF6F00] to-[#FF8F00] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Os Nossos Produtos
          </h1>
          <p className="text-xl max-w-2xl mx-auto">
            Descobre a nossa coleção de produtos únicos impressos em 3D, todos personalizáveis
          </p>
        </div>
      </section>

      {/* Filtros */}
      <section className="py-8 bg-gray-50 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center space-x-4">
              <button className="flex items-center space-x-2 bg-white px-4 py-2 rounded-lg border hover:bg-gray-50 transition-colors">
                <Filter className="h-4 w-4" />
                <span>Filtros</span>
              </button>
              <select className="bg-white px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-[#FF6F00]">
                <option>Todas as Categorias</option>
                <option>Decoração</option>
                <option>Utilidades</option>
                <option>Brinquedos</option>
                <option>Técnicas</option>
              </select>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-gray-600">Ordenar por:</span>
              <select className="bg-white px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-[#FF6F00]">
                <option>Mais Populares</option>
                <option>Preço: Menor para Maior</option>
                <option>Preço: Maior para Menor</option>
                <option>Melhor Avaliação</option>
                <option>Mais Recentes</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Grid de Produtos */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <div key={product.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                <div className="relative">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-64 object-cover"
                  />
                  {product.customizable && (
                    <div className="absolute top-3 left-3 bg-[#FF6F00] text-white px-2 py-1 rounded-full text-xs font-semibold">
                      Personalizável
                    </div>
                  )}
                  {product.originalPrice && (
                    <div className="absolute top-3 right-3 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                      Promoção
                    </div>
                  )}
                  <button className="absolute top-3 right-3 p-2 bg-white/80 rounded-full hover:bg-white transition-colors">
                    <Heart className="h-4 w-4 text-gray-600 hover:text-red-500" />
                  </button>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-[#FF6F00] font-semibold">{product.category}</span>
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <span className="text-sm text-gray-600">{product.rating} ({product.reviews})</span>
                    </div>
                  </div>
                  
                  <h3 className="text-lg font-bold text-[#1E1E1E] mb-2">
                    {product.name}
                  </h3>
                  
                  <div className="mb-3">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="text-sm text-gray-600">Materiais:</span>
                      <div className="flex space-x-1">
                        {product.materials.map((material, index) => (
                          <span key={index} className="text-xs bg-gray-100 px-2 py-1 rounded">
                            {material}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-gray-600">Cores:</span>
                      <div className="flex space-x-1">
                        {product.colors.slice(0, 3).map((color, index) => (
                          <span key={index} className="text-xs bg-gray-100 px-2 py-1 rounded">
                            {color}
                          </span>
                        ))}
                        {product.colors.length > 3 && (
                          <span className="text-xs text-gray-500">+{product.colors.length - 3}</span>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl font-bold text-[#FF6F00]">€{product.price}</span>
                      {product.originalPrice && (
                        <span className="text-lg text-gray-500 line-through">€{product.originalPrice}</span>
                      )}
                    </div>
                    <span className="text-sm text-gray-600">{product.productionTime}</span>
                  </div>
                  
                  <div className="flex space-x-2">
                    <Link 
                      href={`/produto/${product.id}`}
                      className="flex-1 bg-[#FF6F00] text-white py-2 px-4 rounded-lg font-semibold hover:bg-[#FF8F00] transition-colors text-center"
                    >
                      Ver Detalhes
                    </Link>
                    <button className="bg-gray-100 text-gray-700 p-2 rounded-lg hover:bg-gray-200 transition-colors">
                      <ShoppingCart className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Personalização */}
      <section className="py-16 bg-[#1E1E1E] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Não encontraste o que procuras?
          </h2>
          <p className="text-lg mb-8 opacity-90">
            Criamos produtos personalizados baseados na tua ideia. Envia-nos o teu projeto!
          </p>
          <Link 
            href="/contactos"
            className="inline-flex items-center bg-[#FF6F00] text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-[#FF8F00] transition-all duration-300 transform hover:scale-105"
          >
            Pedir Orçamento Personalizado
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}