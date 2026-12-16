export type ProjectCategory = "Full-Stack" | "Front-End" | "Back-End";

export type DecisionIconName =
  | "zap"
  | "shield"
  | "layers"
  | "database"
  | "code"
  | "layout";

export interface ProjectFeature {
  number: string;
  title: string;
  description: string;
}

export interface ProjectSpec {
  label: string;
  value: string;
}

export interface ProjectGalleryItem {
  fig: string;
  routeLabel: string;
  title: string;
  description: string;
  image?: string;
}

export interface ProjectDecision {
  number: string;
  icon: DecisionIconName;
  title: string;
  description: string;
  result: string | null;
}

export interface Project {
  slug: string;
  order: string;
  badgeLabel: string;
  category: ProjectCategory;
  year: number;
  title: string;
  shortDescription: string;
  techStack: string[];
  coverImage: string;
  coverCaption: string;
  liveUrl?: string;
  liveLabel?: string;
  repoUrl?: string;
  repoLabel?: string;
  isPrivateRepo?: boolean;
  about: {
    headline: string;
    paragraphs: string[];
    features: ProjectFeature[];
    specs: ProjectSpec[];
  };
  gallery: ProjectGalleryItem[];
  decisions: ProjectDecision[];
}
