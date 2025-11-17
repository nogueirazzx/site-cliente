import { Button } from '@/components/ui/button';
import { WhatsAppIcon } from '@/components/icons/whatsapp-icon';

export default function Cta() {
  return (
    <section id="contato" className="py-20 md:py-32 bg-gradient-to-b from-primary via-amber-600 to-amber-700">
      <div className="container mx-auto px-6 flex justify-center">
        <div className="bg-black rounded-lg shadow-2xl p-8 md:p-12 text-center max-w-2xl w-full">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-white mb-4">
            Entre em contato com o Dr. Moisés Mota
          </h2>
          <p className="text-gray-300 mb-8">
            Atendimento online para todo o Brasil e presencial mediante agendamento.
          </p>
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg px-8 py-6 rounded-md shadow-lg transition-transform transform hover:scale-105">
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
