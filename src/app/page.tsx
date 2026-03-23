// app/page.tsx
import ProductCard from '../components/ProductCard';
import Link from 'next/link';

// Dados mock para simular os produtos do seu catálogo
// ATENÇÃO: Substitua os caminhos das imagens pelos nomes dos seus arquivos na pasta public/img
const mockProducts = [
  {
    id: 'bolsa-verao-001',
    name: 'Bolsa de Crochê Verão',
    description: 'Uma linda bolsa de crochê feita à mão, perfeita para o verão. Cores vibrantes e design moderno, ideal para passeios e praia.',
    imageUrl: '/img/bolsa-verao.jpg', // Certifique-se que este arquivo existe em public/img
    price: 180.00, // Descomente quando for para e-commerce
    // linkToStore: 'https://elo7.com.br/maiaatelier/bolsa-verao', // Descomente para linkar a loja externa
  },
  {
    id: 'clutch-noite-002',
    name: 'Clutch Elegante Noite',
    description: 'Clutch sofisticada em crochê com detalhes em fio dourado, ideal para eventos noturnos e ocasiões especiais.',
    imageUrl: '/img/clutch-noite.jpg', // Certifique-se que este arquivo existe em public/img
    // price: 120.00,
  },
  {
    id: 'sacola-praia-003',
    name: 'Sacola de Praia Artesanal',
    description: 'Espaçosa sacola de praia em crochê, com forro interno e alças resistentes. Estilo e praticidade para seus dias de sol.',
    imageUrl: '/img/sacola-praia.jpg', // Certifique-se que este arquivo existe em public/img
    // price: 220.00,
  },
  {
    id: 'bolsa-dia-a-dia-004',
    name: 'Bolsa de Ombro Casual',
    description: 'Bolsa de crochê versátil para o dia a dia, com design confortável e espaço para seus itens essenciais. Disponível em diversas cores.',
    imageUrl: '/img/bolsa-dia-a-dia.jpg', // Exemplo, crie esta imagem
    // price: 150.00,
  },
  {
    id: 'mini-bag-005',
    name: 'Mini Bag Charmosa',
    description: 'Pequena e charmosa, esta mini bag de crochê é perfeita para carregar o básico com muito estilo. Ideal para um look descontraído.',
    imageUrl: '/img/mini-bag.jpg', // Exemplo, crie esta imagem
    // price: 90.00,
  },
  // Adicione mais produtos conforme necessário, com seus respectivos IDs e caminhos de imagem
];

export default function Home() {
  return (
    <div className="container mx-auto p-4 md:p-8">
      <h1 className="text-4xl md:text-5xl font-extrabold text-center my-8 md:my-12 text-gray-900">
        Descubra a Arte em Crochê do Maia Atelier
      </h1>
      <p className="text-lg text-center text-gray-700 max-w-3xl mx-auto mb-10">
        Cada peça é única, feita à mão com paixão e dedicação, combinando a tradição artesanal com as tendências mais modernas.
      </p>

      <section className="mb-12">
        <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">Nosso Catálogo</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
          {mockProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="my-16 text-center bg-pink-50 p-8 rounded-lg shadow-inner">
        <h2 className="text-3xl font-semibold text-gray-800 mb-4">A História por Trás de Cada Ponto</h2>
        <p className="text-lg text-gray-700 max-w-2xl mx-auto mb-6">
          No Maia Atelier, acreditamos que a beleza está nos detalhes e na alma de cada criação. Conheça a artesã e a filosofia que transformam fios em sonhos.
        </p>
        <Link href="/about" className="inline-block bg-pink-600 text-white px-8 py-3 rounded-full text-lg font-medium hover:bg-pink-700 transition-colors duration-300 shadow-md">
          Conheça Nossa História
        </Link>
      </section>

      <section className="my-16 text-center">
        <h2 className="text-3xl font-semibold text-gray-800 mb-4">Fale Conosco</h2>
        <p className="text-lg text-gray-700 max-w-2xl mx-auto mb-6">
          Tem alguma dúvida, sugestão ou gostaria de uma peça personalizada? Estamos aqui para te atender!
        </p>
        <Link href="/contact" className="inline-block bg-indigo-600 text-white px-8 py-3 rounded-full text-lg font-medium hover:bg-indigo-700 transition-colors duration-300 shadow-md">
          Entre em Contato
        </Link>
      </section>
    </div>
  );
}
