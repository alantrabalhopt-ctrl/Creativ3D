'use client'

import { useState } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { Mail, Phone, MapPin, MessageCircle, Send } from 'lucide-react'

export default function ContactosPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Aqui seria implementada a lógica de envio do formulário
    console.log('Formulário enviado:', formData)
    alert('Mensagem enviada com sucesso! Entraremos em contacto em breve.')
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#FF6F00] to-[#FF8F00] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Contactos
          </h1>
          <p className="text-xl max-w-2xl mx-auto">
            Tens uma ideia? Precisas de ajuda? Estamos aqui para te ajudar a criar algo incrível!
          </p>
        </div>
      </section>

      {/* Informações de Contacto */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Formulário */}
            <div>
              <h2 className="text-3xl font-bold text-[#1E1E1E] mb-6">
                Envia-nos uma Mensagem
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      Nome *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF6F00] focus:border-transparent"
                      placeholder="O teu nome"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF6F00] focus:border-transparent"
                      placeholder="teu@email.com"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                      Telefone
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF6F00] focus:border-transparent"
                      placeholder="+351 123 456 789"
                    />
                  </div>
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                      Assunto *
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF6F00] focus:border-transparent"
                    >
                      <option value="">Seleciona um assunto</option>
                      <option value="produto">Informações sobre Produto</option>
                      <option value="personalizado">Projeto Personalizado</option>
                      <option value="orcamento">Pedido de Orçamento</option>
                      <option value="suporte">Suporte Técnico</option>
                      <option value="outro">Outro</option>
                    </select>
                  </div>
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Mensagem *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF6F00] focus:border-transparent resize-none"
                    placeholder="Descreve o teu projeto ou questão em detalhe..."
                  />
                </div>
                
                <button
                  type="submit"
                  className="w-full bg-[#FF6F00] text-white py-4 px-6 rounded-lg font-semibold hover:bg-[#FF8F00] transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2"
                >
                  <Send className="h-5 w-5" />
                  <span>Enviar Mensagem</span>
                </button>
              </form>
            </div>

            {/* Informações de Contacto */}
            <div>
              <h2 className="text-3xl font-bold text-[#1E1E1E] mb-6">
                Outras Formas de Contacto
              </h2>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#FF6F00] text-white rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[#1E1E1E] mb-1">Email</h3>
                    <p className="text-gray-600">info@creativ3d.pt</p>
                    <p className="text-sm text-gray-500">Resposta em 24h</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#FF6F00] text-white rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[#1E1E1E] mb-1">Telefone</h3>
                    <p className="text-gray-600">+351 123 456 789</p>
                    <p className="text-sm text-gray-500">Seg-Sex: 9h-18h</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#FF6F00] text-white rounded-lg flex items-center justify-center flex-shrink-0">
                    <MessageCircle className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[#1E1E1E] mb-1">WhatsApp</h3>
                    <p className="text-gray-600">+351 123 456 789</p>
                    <a 
                      href="https://wa.me/351123456789" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-block mt-2 bg-green-500 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-green-600 transition-colors"
                    >
                      Abrir WhatsApp
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#FF6F00] text-white rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[#1E1E1E] mb-1">Localização</h3>
                    <p className="text-gray-600">Portugal</p>
                    <p className="text-sm text-gray-500">Envios para toda a Europa</p>
                  </div>
                </div>
              </div>

              {/* Horários */}
              <div className="mt-8 bg-gray-50 rounded-2xl p-6">
                <h3 className="text-lg font-semibold text-[#1E1E1E] mb-4">Horários de Atendimento</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Segunda - Sexta:</span>
                    <span className="font-medium">9:00 - 18:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Sábado:</span>
                    <span className="font-medium">9:00 - 13:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Domingo:</span>
                    <span className="font-medium">Fechado</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Rápido */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#1E1E1E] mb-4">
              Perguntas Frequentes
            </h2>
            <p className="text-lg text-gray-600">
              Respostas rápidas às dúvidas mais comuns
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-lg font-semibold text-[#1E1E1E] mb-3">
                Quanto tempo demora a produção?
              </h3>
              <p className="text-gray-600">
                Depende da complexidade do produto. Produtos simples: 1-3 dias. 
                Produtos personalizados: 3-7 dias.
              </p>
            </div>
            
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-lg font-semibold text-[#1E1E1E] mb-3">
                Que materiais utilizam?
              </h3>
              <p className="text-gray-600">
                Utilizamos PLA, ABS, PETG, TPU e outros materiais especializados 
                conforme a aplicação do produto.
              </p>
            </div>
            
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-lg font-semibold text-[#1E1E1E] mb-3">
                Fazem envios para toda a Europa?
              </h3>
              <p className="text-gray-600">
                Sim! Enviamos para toda a Europa. Os custos de envio são calculados 
                automaticamente no checkout.
              </p>
            </div>
            
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-lg font-semibold text-[#1E1E1E] mb-3">
                Posso enviar o meu próprio design?
              </h3>
              <p className="text-gray-600">
                Claro! Aceitas ficheiros STL, OBJ e outros formatos 3D. 
                Também criamos modelos baseados nas tuas ideias.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}