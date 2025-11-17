import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const aboutImage = PlaceHolderImages.find(p => p.id === 'about-lawyer');

export default function About() {
  return (
    <section id="sobre" className="bg-stone-100 dark:bg-background py-20 md:py-32">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          <div className="text-gray-800 dark:text-gray-300 space-y-6">
            <h2 className="font-headline text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
              Moisés Mota Advocacia
            </h2>
            <div className="prose prose-lg dark:prose-invert max-w-none text-justify">
              <p>
                O escritório Moisés Mota Advocacia atua há mais de 15 anos oferecendo serviços jurídicos com excelência, seriedade e dedicação.
              </p>
              <p>
                Nossa experiência permite atender em diversas áreas do Direito, com foco em Previdenciário, Família, Trabalhista, Civil, Inventário, Sucessões e Concursos Públicos.
              </p>
              <p>
                Construímos ao longo do tempo uma relação de confiança com nossos clientes, sempre guiados por princípios éticos e familiares. Cada caso é tratado como único, com atendimento próximo, humano e transparente, buscando não apenas soluções jurídicas, mas também segurança e tranquilidade para quem nos procura.
              </p>
              <p>
                Nosso compromisso vai além da defesa de direitos: buscamos constantemente promover justiça, preservar valores éticos e oferecer orientação jurídica clara, fortalecendo a credibilidade que conquistamos no mercado.
              </p>
            </div>
          </div>
          <div className="relative h-80 md:h-full w-full min-h-[400px]">
            {aboutImage && (
              <Image
                src={aboutImage.imageUrl}
                alt={aboutImage.description}
                fill
                className="object-cover rounded-lg shadow-xl"
                sizes="(max-width: 768px) 100vw, 50vw"
                data-ai-hint={aboutImage.imageHint}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
