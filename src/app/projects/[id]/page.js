import { notFound } from 'next/navigation';
import { projects } from '@/data/projects';
import ProjectDetail from './ProjectDetail';

// Disable fallback - only pre-rendered paths will work
export const dynamicParams = false;

// Generate static params for all projects
export function generateStaticParams() {
  return projects.map((project) => ({
    id: project.id.toString(),
  }));
}

export default function ProjectDetailPage({ params }) {
  const project = projects.find(p => p.id === parseInt(params.id));

  if (!project) {
    notFound();
  }

  return <ProjectDetail projectId={params.id} />;
}
