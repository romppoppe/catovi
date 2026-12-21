import type { Project } from '../../types';
import ProjectImage from '../ui/ProjectImage';

interface ProjectLogoProps {
  project: Project;
  /** `dark` = logo carbón para fondos claros; `light` = logo marfil para fondos oscuros. */
  variant: 'dark' | 'light';
  className?: string;
}

/**
 * Logotipo oficial del proyecto (PNG con fondo transparente). Se muestra sin
 * filtros de color (`colorGrade="raw"`) y con `object-contain`; si el archivo no
 * existe, la imagen se oculta sin dejar un ícono roto.
 */
export default function ProjectLogo({ project, variant, className }: ProjectLogoProps) {
  if (!project.logo) return null;
  return (
    <ProjectImage
      colorGrade="raw"
      src={project.logo[variant]}
      alt={`Logotipo de ${project.name}`}
      className={`w-auto object-contain ${className ?? ''}`}
    />
  );
}
