import { BookOpenCheck, Bot, HandHeart, Scale } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const pillars = [
  {
    icon: BookOpenCheck,
    title: 'Excelência Técnica',
    description: 'Estudo profundo e minucioso de cada caso.',
  },
  {
    icon: Bot,
    title: 'Estratégia Personalizada',
    description: 'Planejamento jurídico feito sob medida.',
  },
  {
    icon: HandHeart,
    title: 'Acolhimento Humanizado',
    description: 'Atendimento próximo, claro e transparente.',
  },
  {
    icon: Scale,
    title: 'Compromisso com a Justiça',
    description: 'Atuação ética e responsável em cada causa.',
  },
];

export default function Pillars() {
  return (
    <section className="bg-stone-100 dark:bg-black py-20 md:py-32">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
            Atuação com dedicação, clareza e compromisso.
          </h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
            Buscando sempre as melhores soluções jurídicas para cada cliente, de forma ética e personalizada.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {pillars.map((pillar, index) => (
            <Card key={index} className="bg-white dark:bg-card text-center p-6 border-gray-200 dark:border-gray-800 shadow-lg">
              <CardHeader className="items-center">
                <div className="bg-primary/10 text-primary p-4 rounded-full mb-4">
                  <pillar.icon className="h-8 w-8" />
                </div>
                <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">{pillar.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 dark:text-gray-300">{pillar.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
