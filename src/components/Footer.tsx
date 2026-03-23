// components/Footer.tsx
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-8 mt-12">
      <div className="container mx-auto text-center">
        <p className="text-lg font-semibold mb-4">Maia Atelier</p>
        <nav className="mb-4">
          <ul className="flex justify-center space-x-6">
            <li>
              <Link href="/privacy" className="text-gray-300 hover:text-pink-500 transition-colors duration-200">
                Política de Privacidade
              </Link>
            </li>
            <li>
              <Link href="/terms" className="text-gray-300 hover:text-pink-500 transition-colors duration-200">
                Termos de Uso
              </Link>
            </li>
            {/* Adicione links para redes sociais aqui */}
          </ul>
        </nav>
        <p className="text-gray-400 text-sm">&copy; {new Date().getFullYear()} Maia Atelier. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}
