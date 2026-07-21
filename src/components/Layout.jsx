import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link as ScrollLink } from 'react-scroll'
import { ArrowRight, Menu, X } from 'lucide-react'
import logo from '../assets/Logo.jpeg'

const navItems = [
  { label: 'Inicio', to: 'home' },
  { label: 'Nosotros', to: 'about' },
  { label: 'Beneficios', to: 'benefits' },
  { label: 'Productos', to: 'products' },
  { label: 'Contacto', to: 'contact' },
]

export function Layout({ children }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-[#365B3D]/10 bg-[#FFFDF8]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <ScrollLink to="home" smooth duration={600} className="flex cursor-pointer items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#365B3D]/20 bg-[#F7F4EC] shadow-sm overflow-hidden">
              <img src={logo} alt="GANESHA logo" className="h-full w-full object-contain" />
            </div>
            <div>
              <p className="font-[Cormorant_Garamond] text-xl font-semibold tracking-[0.2em] text-[#365B3D]">GANESHA</p>
              <p className="text-[10px] uppercase tracking-[0.35em] text-[#708D57]">arte natural</p>
            </div>
          </ScrollLink>

          <nav className="hidden items-center gap-7 md:flex">
            {navItems.map((item) => (
              <ScrollLink
                key={item.to}
                to={item.to}
                smooth
                duration={600}
                offset={-80}
                className="cursor-pointer text-sm font-medium text-[#1E1E1E]/75 transition hover:text-[#365B3D]"
              >
                {item.label}
              </ScrollLink>
            ))}
          </nav>

          <motion.a
            href="https://wa.me/5493413938650?text=Hola%20GANESHA,%20quiero%20consultar%20sobre%20sus%20productos"
            target="_blank"
            rel="noreferrer"
            whileHover={{ y: -2, scale: 1.02 }}
            className="hidden items-center gap-2 rounded-full border border-[#365B3D]/20 bg-[#365B3D] px-4 py-2 text-sm font-medium text-[#FFFDF8] shadow-sm md:inline-flex"
          >
            Consultar <ArrowRight size={16} />
          </motion.a>

          <button
            onClick={() => setMenuOpen((prev) => !prev)}
            className="rounded-full border border-[#365B3D]/15 p-2 md:hidden"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          >
            {menuOpen ? <X className="h-5 w-5 text-[#365B3D]" /> : <Menu className="h-5 w-5 text-[#365B3D]" />}
          </button>
        </div>

        {menuOpen && (
          <div className="border-t border-[#365B3D]/10 bg-[#FFFDF8] px-6 py-4 md:hidden">
            <nav className="flex flex-col gap-4">
              {navItems.map((item) => (
                <ScrollLink
                  key={item.to}
                  to={item.to}
                  smooth
                  duration={600}
                  offset={-80}
                  onClick={() => setMenuOpen(false)}
                  className="cursor-pointer text-base font-medium text-[#1E1E1E]/75 transition hover:text-[#365B3D]"
                >
                  {item.label}
                </ScrollLink>
              ))}
              <motion.a
                href="https://wa.me/5493413938650?text=Hola%20GANESHA,%20quiero%20consultar%20sobre%20sus%20productos"
                target="_blank"
                rel="noreferrer"
                whileHover={{ y: -2, scale: 1.02 }}
                className="mt-3 inline-flex items-center justify-center gap-2 rounded-full border border-[#365B3D]/20 bg-[#365B3D] px-4 py-3 text-sm font-medium text-[#FFFDF8] shadow-sm"
              >
                Consultar <ArrowRight size={16} />
              </motion.a>
            </nav>
          </div>
        )}
      </header>

      <main>{children}</main>
    </>
  )
}
