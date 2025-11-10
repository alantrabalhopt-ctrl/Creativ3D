'use client'

import { useState } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { Search, Package, Truck, CheckCircle, Clock, AlertCircle } from 'lucide-react'

export default function AcompanharPage() {
  const [orderNumber, setOrderNumber] = useState('')
  const [orderData, setOrderData] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // Dados de exemplo para demonstração
  const mockOrders: { [key: string]: any } = {
    'CR3D001': {
      id: 'CR3D001',
      date: '2024-01-15',
      status: 'delivered',
      items: [
        { name: 'Vaso Geométrico Personalizado', quantity: 1, price: 25.99 }
      ],
      total: 25.99,
      shipping: {
        method: 'CTT Expresso',
        tracking: 'CT123456789PT',
        address: 'Rua das Flores, 123\n1000-001 Lisboa'
      },
      timeline: [
        { status: 'confirmed', date: '2024-01-15', time: '10:30', completed: true },
        { status: 'production', date: '2024-01-16', time: '09:00', completed: true },
        { status: 'shipped', date: '2024-01-18', time: '14:20', completed: true },
        { status: 'delivered', date: '2024-01-20', time: '11:45', completed: true }
      ]
    },
    'CR3D002': {
      id: 'CR3D002',
      date: '2024-01-20',
      status: 'production',
      items: [
        { name: 'Organizador de Secretária', quantity: 2, price: 18.50 }
      ],
      total: 37.00,
      shipping: {
        method: 'DPD',
        tracking: null,
        address: 'Avenida da República, 456\n4000-001 Porto'
      },
      timeline: [
        { status: 'confirmed', date: '2024-01-20', time: '15:20', completed: true },
        { status: 'production', date: '2024-01-21', time: '08:00', completed: true },
        { status: 'shipped', date: null, time: null, completed: false },
        { status: 'delivered', date: null, time: null, completed: false }
      ]
    }
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    
    // Simular pesquisa
    setTimeout(() => {
      const order = mockOrders[orderNumber.toUpperCase()]
      if (order) {
        setOrderData(order)
        setError('')
      } else {
        setOrderData(null)
        setError('Pedido não encontrado. Verifica o número do pedido.')
      }
      setLoading(false)
    }, 1000)
  }

  const getStatusInfo = (status: string) => {
    switch (status) {
      case 'confirmed':
        return { label: 'Confirmado', color: 'text-blue-600', bg: 'bg-blue-100', icon: CheckCircle }
      case 'production':
        return { label: 'Em Produção', color: 'text-orange-600', bg: 'bg-orange-100', icon: Clock }
      case 'shipped':
        return { label: 'Enviado', color: 'text-purple-600', bg: 'bg-purple-100', icon: Truck }
      case 'delivered':
        return { label: 'Entregue', color: 'text-green-600', bg: 'bg-green-100', icon: Package }
      default:
        return { label: 'Desconhecido', color: 'text-gray-600', bg: 'bg-gray-100', icon: AlertCircle }
    }
  }

  const getTimelineStepInfo = (status: string) => {
    switch (status) {
      case 'confirmed':
        return { label: 'Pedido Confirmado', description: 'O teu pedido foi confirmado e está na nossa fila de produção' }
      case 'production':
        return { label: 'Em Produção', description: 'Estamos a imprimir o teu produto com todo o cuidado' }
      case 'shipped':
        return { label: 'Enviado', description: 'O teu produto foi enviado e está a caminho' }
      case 'delivered':
        return { label: 'Entregue', description: 'O teu produto foi entregue com sucesso' }
      default:
        return { label: '', description: '' }
    }
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#FF6F00] to-[#FF8F00] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Acompanhar Pedido
          </h1>
          <p className="text-xl max-w-2xl mx-auto">
            Insere o número do teu pedido para acompanhar o estado da produção e envio
          </p>
        </div>
      </section>

      {/* Formulário de Pesquisa */}
      <section className="py-16">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <form onSubmit={handleSearch} className="bg-white rounded-2xl shadow-lg p-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-[#1E1E1E] mb-4">
                Pesquisar Pedido
              </h2>
              <p className="text-gray-600">
                O número do pedido foi enviado por email após a confirmação da compra
              </p>
            </div>
            
            <div className="space-y-4">
              <div>
                <label htmlFor="orderNumber" className="block text-sm font-medium text-gray-700 mb-2">
                  Número do Pedido
                </label>
                <input
                  type="text"
                  id="orderNumber"
                  value={orderNumber}
                  onChange={(e) => setOrderNumber(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF6F00] focus:border-transparent"
                  placeholder="Ex: CR3D001"
                  required
                />
              </div>
              
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#FF6F00] text-white py-4 px-6 rounded-lg font-semibold hover:bg-[#FF8F00] transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Search className="h-5 w-5" />
                <span>{loading ? 'A pesquisar...' : 'Pesquisar Pedido'}</span>
              </button>
            </div>
            
            {error && (
              <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-red-600 text-sm">{error}</p>
              </div>
            )}
          </form>
        </div>
      </section>

      {/* Resultados do Pedido */}
      {orderData && (
        <section className="py-16 bg-gray-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Cabeçalho do Pedido */}
            <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-[#1E1E1E] mb-2">
                    Pedido #{orderData.id}
                  </h2>
                  <p className="text-gray-600">
                    Feito em {new Date(orderData.date).toLocaleDateString('pt-PT')}
                  </p>
                </div>
                <div className="mt-4 md:mt-0">
                  {(() => {
                    const statusInfo = getStatusInfo(orderData.status)
                    const StatusIcon = statusInfo.icon
                    return (
                      <div className={`inline-flex items-center space-x-2 px-4 py-2 rounded-full ${statusInfo.bg}`}>
                        <StatusIcon className={`h-5 w-5 ${statusInfo.color}`} />
                        <span className={`font-semibold ${statusInfo.color}`}>
                          {statusInfo.label}
                        </span>
                      </div>
                    )
                  })()}
                </div>
              </div>
              
              {/* Itens do Pedido */}
              <div className="border-t pt-6">
                <h3 className="text-lg font-semibold text-[#1E1E1E] mb-4">Itens do Pedido</h3>
                <div className="space-y-3">
                  {orderData.items.map((item: any, index: number) => (
                    <div key={index} className="flex justify-between items-center">
                      <div>
                        <p className="font-medium text-[#1E1E1E]">{item.name}</p>
                        <p className="text-sm text-gray-600">Quantidade: {item.quantity}</p>
                      </div>
                      <p className="font-semibold text-[#FF6F00]">€{item.price}</p>
                    </div>
                  ))}
                </div>
                <div className="border-t mt-4 pt-4 flex justify-between items-center">
                  <span className="text-lg font-semibold text-[#1E1E1E]">Total:</span>
                  <span className="text-xl font-bold text-[#FF6F00]">€{orderData.total}</span>
                </div>
              </div>
            </div>

            {/* Timeline do Pedido */}
            <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
              <h3 className="text-xl font-bold text-[#1E1E1E] mb-6">Estado do Pedido</h3>
              <div className="space-y-6">
                {orderData.timeline.map((step: any, index: number) => {
                  const stepInfo = getTimelineStepInfo(step.status)
                  return (
                    <div key={index} className="flex items-start space-x-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        step.completed ? 'bg-[#FF6F00] text-white' : 'bg-gray-200 text-gray-400'
                      }`}>
                        {step.completed ? (
                          <CheckCircle className="h-5 w-5" />
                        ) : (
                          <Clock className="h-5 w-5" />
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="flex flex-col md:flex-row md:justify-between md:items-center">
                          <div>
                            <h4 className={`font-semibold ${
                              step.completed ? 'text-[#1E1E1E]' : 'text-gray-400'
                            }`}>
                              {stepInfo.label}
                            </h4>
                            <p className={`text-sm ${
                              step.completed ? 'text-gray-600' : 'text-gray-400'
                            }`}>
                              {stepInfo.description}
                            </p>
                          </div>
                          {step.date && (
                            <div className={`text-sm mt-2 md:mt-0 ${
                              step.completed ? 'text-gray-600' : 'text-gray-400'
                            }`}>
                              {new Date(step.date).toLocaleDateString('pt-PT')} às {step.time}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Informações de Envio */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-xl font-bold text-[#1E1E1E] mb-6">Informações de Envio</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-[#1E1E1E] mb-2">Método de Envio</h4>
                  <p className="text-gray-600">{orderData.shipping.method}</p>
                  {orderData.shipping.tracking && (
                    <div className="mt-2">
                      <h4 className="font-semibold text-[#1E1E1E] mb-1">Código de Rastreamento</h4>
                      <p className="text-[#FF6F00] font-mono">{orderData.shipping.tracking}</p>
                    </div>
                  )}
                </div>
                <div>
                  <h4 className="font-semibold text-[#1E1E1E] mb-2">Morada de Entrega</h4>
                  <p className="text-gray-600 whitespace-pre-line">{orderData.shipping.address}</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Exemplos de Números de Pedido */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-[#1E1E1E] mb-6">
            Para Testar o Sistema
          </h2>
          <p className="text-gray-600 mb-6">
            Podes usar estes números de pedido de exemplo:
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <div className="bg-gray-50 px-6 py-4 rounded-lg">
              <p className="font-mono font-bold text-[#FF6F00]">CR3D001</p>
              <p className="text-sm text-gray-600">Pedido Entregue</p>
            </div>
            <div className="bg-gray-50 px-6 py-4 rounded-lg">
              <p className="font-mono font-bold text-[#FF6F00]">CR3D002</p>
              <p className="text-sm text-gray-600">Em Produção</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}