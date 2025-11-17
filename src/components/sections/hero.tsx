import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { WhatsAppIcon } from '@/components/icons/whatsapp-icon';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const heroImage = PlaceHolderImages.find(p => p.id === 'hero-gavel');

export default function Hero() {
  return (
    <section id="home" className="relative h-screen min-h-[600px] flex items-center bg-black">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          priority
          className="object-cover object-right opacity-30"
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-2xl text-left">
          <h1 className="font-headline text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
            Atuação Jurídica com Estratégia, Ética e Resultado
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-8">
            Defesa dos seus direitos com atendimento humano e técnico. Foco em Direito Previdenciário, Família, Trabalhista, Civil, Inventário e Concursos Públicos.
          </p>
          <Button asChild size="lg" className="bg-gradient-to-r from-primary via-amber-500 to-primary text-primary-foreground font-bold text-lg px-8 py-6 rounded-md shadow-lg transition-transform transform hover:scale-105">
            <a href="https://wa.me/558388464092" target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon className="h-6 w-6" />
              Fale agora no WhatsApp
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
