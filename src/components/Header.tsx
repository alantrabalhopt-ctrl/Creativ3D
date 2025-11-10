'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ShoppingCart, Menu, X, User, Search } from 'lucide-react'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="text-2xl font-bold text-[#FF6F00]">
              Creativ<span className="text-[#1E1E1E]">3D</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link href="/" className="text-gray-700 hover:text-[#FF6F00] transition-colors">
              Início
            </Link>
            <Link href="/produtos" className="text-gray-700 hover:text-[#FF6F00] transition-colors">
              Produtos
            </Link>
            <Link href="/sobre" className="text-gray-700 hover:text-[#FF6F00] transition-colors">
              Sobre Nós
            </Link>
            <Link href="/contactos" className="text-gray-700 hover:text-[#FF6F00] transition-colors">
              Contactos
            </Link>
            <Link href="/acompanhar" className="text-gray-700 hover:text-[#FF6F00] transition-colors">
              Acompanhar Pedido
            </Link>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <button className="text-gray-700 hover:text-[#FF6F00] transition-colors">
              <Search className="h-5 w-5" />
            </button>
            <button className="text-gray-700 hover:text-[#FF6F00] transition-colors">
              <User className="h-5 w-5" />
            </button>
            <button className="relative text-gray-700 hover:text-[#FF6F00] transition-colors">
              <ShoppingCart className="h-5 w-5" />
              <span className="absolute -top-2 -right-2 bg-[#FF6F00] text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                0
              </span>
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-gray-700 hover:text-[#FF6F00] transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <nav className="flex flex-col space-y-4">
              <Link 
                href="/" 
                className="text-gray-700 hover:text-[#FF6F00] transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Início
              </Link>
              <Link 
                href="/produtos" 
                className="text-gray-700 hover:text-[#FF6F00] transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Produtos
              </Link>
              <Link 
                href="/sobre" 
                className="text-gray-700 hover:text-[#FF6F00] transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Sobre Nós
              </Link>
              <Link 
                href="/contactos" 
                className="text-gray-700 hover:text-[#FF6F00] transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Contactos
              </Link>
              <Link 
                href="/acompanhar" 
                className="text-gray-700 hover:text-[#FF6F00] transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Acompanhar Pedido
              </Link>
              <div className="flex items-center space-x-4 pt-4 border-t border-gray-200">
                <button className="text-gray-700 hover:text-[#FF6F00] transition-colors">
                  <Search className="h-5 w-5" />
                </button>
                <button className="text-gray-700 hover:text-[#FF6F00] transition-colors">
                  <User className="h-5 w-5" />
                </button>
                <button className="relative text-gray-700 hover:text-[#FF6F00] transition-colors">
                  <ShoppingCart className="h-5 w-5" />
                  <span className="absolute -top-2 -right-2 bg-[#FF6F00] text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    0
                  </span>
                </button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}