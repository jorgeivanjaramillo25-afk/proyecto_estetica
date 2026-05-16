import BarraNavegacion from '@/components/BarraNavegacion';
import Portada from '@/components/Portada';
import Servicios from '@/components/Servicios';
import Galeria from '@/components/Galeria';
import Ubicacion from '@/components/Ubicacion';
import Agendamiento from '@/components/Agendamiento';
import MetodosPago from '@/components/MetodosPago';
import WhatsAppButton from '@/components/WhatsAppButton';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main>
      <BarraNavegacion />
      <Portada />
      <Servicios />
      <Galeria />
      <Ubicacion />
      <Agendamiento />
      <MetodosPago />
      <WhatsAppButton />
      <Footer />
    </main>
  );
}
