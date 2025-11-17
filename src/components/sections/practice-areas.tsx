import { Scale, Users, Building, FileText, ScrollText, Award } from 'lucide-react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { WhatsAppIcon } from '../icons/whatsapp-icon';

const areas = [
  {
    icon: Scale,
    title: 'Direito Previdenciário',
    description: 'Aposentadorias, pensões, auxílios, LOAS/BPC, salário-maternidade e revisão de benefícios.',
  },
  {
    icon: Users,
    title: 'Direito de Família',
    description: 'Divórcio, guarda, pensão alimentícia, união estável, partilha de bens, adoção e questões familiares.',
  },
  {
    icon: Building,
    title: 'Direito Trabalhista',
    description: 'Rescisão indireta, verbas trabalhistas, acidentes de trabalho e defesa dos direitos do trabalhador.',
  },
  {
    icon: FileText,
    title: 'Direito Civil',
    description: 'Contratos, indenizações, responsabilidade civil e resolução de conflitos patrimoniais.',
  },
  {
    icon: ScrollText,
    title: 'Inventário e Sucessões',
    description: 'Inventário judicial e extrajudicial, partilha de bens e sucessões conduzidas com segurança e rapidez.',
  },
  {
    icon: Award,
    title: 'Concursos Públicos',
    description: 'Defesa em eliminações indevidas, recursos administrativos e ações judiciais para candidatos.',
  },
];

export default function PracticeAreas() {
  return (
    <section id="areas-de-atuacao" className="bg-black py-20 md:py-32">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-white">
            Atuação Jurídica Especializada
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {areas.map((area, index) => (
            <Card key={index} className="bg-card border-gray-800 flex flex-col transition-all duration-300 hover:scale-105 hover:shadow-primary/20 hover:shadow-2xl">
              <CardHeader>
                <div className="mb-4">
                  <area.icon className="h-10 w-10 text-primary" />
                </div>
                <CardTitle className="font-headline text-2xl text-white">{area.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <CardDescription className="text-gray-300">{area.description}</CardDescription>
              </CardContent>
              <CardFooter>
                <Button asChild className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-md">
                  <a href="https://wa.me/558388464092" target="_blank" rel="noopener noreferrer">
                    <WhatsAppIcon className="h-5 w-5" />
                    Fale agora no WhatsApp
                  </a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
