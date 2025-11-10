import Link from 'next/link'
import { Facebook, Instagram, Mail, Phone, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-[#1E1E1E] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo e Descrição */}
          <div className="col-span-1 md:col-span-2">
            <div className="text-2xl font-bold text-[#FF6F00] mb-4">
              Creativ<span className="text-white">3D</span>
            </div>
            <p className="text-gray-300 mb-4">
              Transformamos a tua ideia em realidade com impressão 3D personalizada. 
              Cada produto é único, feito com tecnologia e criatividade.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-[#FF6F00] transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-[#FF6F00] transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="mailto:info@creativ3d.pt" className="text-gray-300 hover:text-[#FF6F00] transition-colors">
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Links Rápidos */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Links Rápidos</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/produtos" className="text-gray-300 hover:text-[#FF6F00] transition-colors">
                  Produtos
                </Link>
              </li>
              <li>
                <Link href="/sobre" className="text-gray-300 hover:text-[#FF6F00] transition-colors">
                  Sobre Nós
                </Link>
              </li>
              <li>
                <Link href="/contactos" className="text-gray-300 hover:text-[#FF6F00] transition-colors">
                  Contactos
                </Link>
              </li>
              <li>
                <Link href="/acompanhar" className="text-gray-300 hover:text-[#FF6F00] transition-colors">
                  Acompanhar Pedido
                </Link>
              </li>
            </ul>
          </div>

          {/* Contactos */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contactos</h3>
            <ul className="space-y-2">
              <li className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-[#FF6F00]" />
                <span className="text-gray-300">info@creativ3d.pt</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-[#FF6F00]" />
                <span className="text-gray-300">+351 123 456 789</span>
              </li>
              <li className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-[#FF6F00]" />
                <span className="text-gray-300">Portugal</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-300">
            © 2024 Creativ3D. Todos os direitos reservados. | 
            <Link href="/privacidade" className="text-[#FF6F00] hover:underline ml-1">
              Política de Privacidade
            </Link> | 
            <Link href="/termos" className="text-[#FF6F00] hover:underline ml-1">
              Termos de Uso
            </Link>
          </p>
        </div>
      </div>
    </footer>
  )
}