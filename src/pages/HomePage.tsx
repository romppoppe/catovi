import HeroSection from '../components/home/HeroSection';
import TrustPillarsBar from '../components/home/TrustPillarsBar';
import FeaturedProjectsSection from '../components/home/FeaturedProjectsSection';
import PhilosophySection from '../components/home/PhilosophySection';
import ContactCtaSection from '../components/home/ContactCtaSection';
import { usePageMeta } from '../hooks/usePageMeta';
import { getFeaturedProjects } from '../data/projects';

export default function HomePage() {
  usePageMeta({
    title: 'Constructora CATOVI | Arquitectura y proyectos inmobiliarios en Cuenca',
    fullTitle: true,
    description:
      'Constructora CATOVI: soluciones habitacionales con altos estándares de calidad en Cuenca, Ecuador. Conozca Torres de Luca, departamentos de 1, 2 y 3 dormitorios.',
    image: getFeaturedProjects()[0]?.heroImage,
  });

  return (
    <>
      <HeroSection />
      <TrustPillarsBar />
      <FeaturedProjectsSection />
      <PhilosophySection />
      <ContactCtaSection />
    </>
  );
}
