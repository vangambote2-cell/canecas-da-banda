
export enum ProjectSection {
  BRIEFING = 'briefing',
  MOODBOARD = 'moodboard',
  LOGO_DRAFTS = 'logo_drafts',
  STYLE_GUIDE = 'style_guide',
  ILLUSTRATION = 'illustration',
  AI_GENERATOR = 'ai_generator'
}

export interface ColorInfo {
  name: string;
  hex: string;
  variable: string;
  description: string;
}

export interface BrandingData {
  name: string;
  location: string;
  audience: string;
  values: string[];
}
