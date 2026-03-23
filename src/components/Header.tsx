// components/Header.tsx
import Link from 'next/link';
import Image from 'next/image'; // Importar o componente Image

export default function Header() {
  return (
    <header className="bg-white shadow-sm py-4 px-6 md:px-12 sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="flex items-center space-x-2">
          <Image
            src="/img/logo2.png" // Caminho para a nova imagem MochilaLeide
            alt="Maia Atelier Logo"
            width={40} // Largura em pixels
            height={40} // Altura em pixels
            className="rounded-full" // Exemplo: para um logo circular
          />
          <span className="text-2xl font-bold text-pink-600 hidden md:block">Maia Atelier</span> {/* Oculta o texto em telas pequenas */}
        </Link>
        <nav>
          <ul className="flex space-x-6">
            <li>
              <Link href="/" className="text-gray-700 hover:text-pink-600 transition-colors duration-200">
                Catálogo
              </Link>
            </li>
            <li>
              <Link href="/about" className="text-gray-700 hover:text-pink-600 transition-colors duration-200">
                Sobre Nós
              </Link>
            </li>
            <li>
              <Link href="/contact" className="text-gray-700 hover:text-pink-600 transition-colors duration-200">
                Contato
              </Link>
            </li>
            {/* Futuramente: Link para o carrinho ou login */}
          </ul>
        </nav>
      </div>
    </header>
  );
}
