// components/ProductCard.tsx
import Image from 'next/image';
import Link from 'next/link';

interface Product {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  price?: number; // Opcional, para quando virar e-commerce
  linkToStore?: string; // Opcional, para linkar a lojas externas
}

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="border border-gray-200 rounded-lg shadow-md overflow-hidden bg-white hover:shadow-lg transition-shadow duration-300">
      <div className="relative w-full h-60"> {/* Container para a imagem */}
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill // Preenche o container pai
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" // Otimização de imagem responsiva
          style={{ objectFit: 'cover' }} // Corta a imagem para cobrir o container
          className="transition-transform duration-300 hover:scale-105"
        />
      </div>
      <div className="p-4">
        <h3 className="text-xl font-semibold text-gray-800 mb-2">{product.name}</h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-3">{product.description}</p> {/* Limita a 3 linhas */}
        {product.price && (
          <p className="text-lg font-bold text-pink-600 mb-4">R$ {product.price.toFixed(2)}</p>
        )}
        {product.linkToStore ? (
          <a
            href={product.linkToStore}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-pink-500 text-white px-4 py-2 rounded hover:bg-pink-600 transition-colors duration-200 text-sm"
          >
            Ver na Loja
          </a>
        ) : (
          <Link href={`/products/${product.id}`} className="inline-block bg-gray-200 text-gray-800 px-4 py-2 rounded hover:bg-gray-300 transition-colors duration-200 text-sm">
            Detalhes
          </Link>
        )}
      </div>
    </div>
  );
}
