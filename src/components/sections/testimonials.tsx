import Image from 'next/image';
import { Star } from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const testimonials = [
  {
    id: 1,
    name: 'João S.',
    time: '2 meses atrás',
    avatar: PlaceHolderImages.find(p => p.id === 'testimonial-avatar-1'),
    text: 'Muito bom, atendimento excelente e sempre em contato com seus clientes com total confiança.',
  },
  {
    id: 2,
    name: 'Maria P.',
    time: '1 ano atrás',
    avatar: PlaceHolderImages.find(p => p.id === 'testimonial-avatar-2'),
    text: 'Ótimo escritório! Tive uma ótima experiência, com um atendimento de excelência que resolveu meu caso rapidamente.',
  },
  {
    id: 3,
    name: 'Carlos F.',
    time: '3 anos atrás',
    avatar: PlaceHolderImages.find(p => p.id === 'testimonial-avatar-3'),
    text: 'Profissionalismo e dedicação definem o trabalho. Fui muito bem assessorado do início ao fim do processo.',
  },
  {
    id: 4,
    name: 'Ana L.',
    time: '4 meses atrás',
    avatar: PlaceHolderImages.find(p => p.id === 'testimonial-avatar-1'),
    text: 'Recomendo a todos! Transparência e competência em cada etapa. Me senti segura e amparada.',
  },
];

const StarRating = ({ rating = 5 }: { rating?: number }) => (
  <div className="flex gap-0.5 text-primary">
    {[...Array(5)].map((_, i) => (
      <Star key={i} className={`h-4 w-4 ${i < rating ? 'fill-current' : ''}`} />
    ))}
  </div>
);

export default function Testimonials() {
  return (
    <section className="bg-stone-200 dark:bg-black py-20 md:py-32">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
            Avaliações de Clientes
          </h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
            O que falam sobre o Advogado Moisés Mota
          </p>
        </div>

        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full max-w-5xl mx-auto"
        >
          <CarouselContent>
            {testimonials.map((testimonial) => (
              <CarouselItem key={testimonial.id} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-1">
                  <Card className="h-full bg-white dark:bg-card border-gray-200 dark:border-gray-800 shadow-lg">
                    <CardHeader>
                      <div className="flex items-center gap-4">
                        <Avatar>
                          {testimonial.avatar && <AvatarImage src={testimonial.avatar.imageUrl} alt={testimonial.name} data-ai-hint={testimonial.avatar.imageHint}/>}
                          <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-semibold text-gray-900 dark:text-white">{testimonial.name}</p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">{testimonial.time}</p>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <StarRating />
                      <p className="mt-4 text-sm text-gray-700 dark:text-gray-300">"{testimonial.text}"</p>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:flex" />
          <CarouselNext className="hidden sm:flex" />
        </Carousel>
      </div>
    </section>
  );
}
