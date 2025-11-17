import Link from 'next/link';
import { Logo } from '@/components/logo';
import { WhatsAppIcon } from '@/components/icons/whatsapp-icon';
import { InstagramIcon } from '@/components/icons/instagram-icon';

const institutionalLinks = [
  { name: 'Home', href: '#home' },
  { name: 'Áreas de Atuação', href: '#areas-de-atuacao' },
  { name: 'Sobre o Advogado', href: '#sobre' },
  { name: 'Contato', href: '#contato' },
];

const practiceAreaLinks = [
  { name: 'Direito Previdenciário', href: '#areas-de-atuacao' },
  { name: 'Direito de Família', href: '#areas-de-atuacao' },
  { name: 'Direito Trabalhista', href: '#areas-de-atuacao' },
  { name: 'Direito Civil', href: '#areas-de-atuacao' },
  { name: 'Inventário e Sucessões', href: '#areas-de-atuacao' },
  { name: 'Concursos Públicos', href: '#areas-de-atuacao' },
];

export default function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="space-y-4">
            <Logo className="text-primary" />
            <p className="text-sm text-gray-300 max-w-xs">
              Defesa dos seus direitos com atendimento humano e técnico.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div>
              <h3 className="font-bold text-white mb-4">Institucional</h3>
              <ul className="space-y-2">
                {institutionalLinks.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className="text-sm text-gray-300 hover:text-primary transition-colors">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-white mb-4">Áreas de Atuação</h3>
              <ul className="space-y-2">
                {practiceAreaLinks.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className="text-sm text-gray-300 hover:text-primary transition-colors">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-white mb-4">Contatos</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <WhatsAppIcon className="h-5 w-5 text-primary" />
                <a href="https://wa.me/558388464092" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-300 hover:text-primary transition-colors">
                  (83) 8846-4092
                </a>
              </li>
              <li className="flex items-center gap-3">
                <InstagramIcon className="h-5 w-5 text-primary" />
                <a href="https://instagram.com/moisesmota.adv" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-300 hover:text-primary transition-colors">
                  @moisesmota.adv
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="bg-primary/90 text-primary-foreground py-3">
        <p className="text-center text-xs">
          © {new Date().getFullYear()} Moisés Mota Advocacia. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
