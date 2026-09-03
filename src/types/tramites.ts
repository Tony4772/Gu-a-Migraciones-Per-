export type TramiteCategory = 'pasaporte' | 'residencia' | 'calidad' | 'biometrico' | 'regularizacion' | 'nacionalizacion';

export interface RequirementItem {
  id: string;
  title: string;
  description: string;
  mandatory: boolean;
  notes?: string;
  docTemplateUrl?: string;
  conditionalOn?: {
    field: string;
    value: string | boolean;
  };
}

export interface PagaloFee {
  code: string;
  concept: string;
  amount: number;
  currency: 'PEN';
  tupaItem: string;
  paymentUrl: string;
}

export interface StepGuide {
  stepNumber: number;
  title: string;
  shortDesc: string;
  fullInstruction: string;
  platform: 'Agencia Digital' | 'Págalo.pe' | 'Presencial' | 'SUNAT' | 'Banco de la Nación';
  directLink?: string;
  tips: string[];
  warningNote?: string;
}

export interface Tramite {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  category: TramiteCategory;
  badge: string;
  iconName: string;
  targetAudience: 'Peruanos' | 'Extranjeros' | 'Ambos';
  estimatedDuration: string;
  legalBase: string;
  overview: string;
  pagaloFee?: PagaloFee;
  requirements: RequirementItem[];
  steps: StepGuide[];
  faqs: { question: string; answer: string }[];
  importantWarnings: string[];
}

export interface UserChecklistState {
  tramiteId: string;
  completedRequirements: string[]; // requirement IDs
  completedSteps: number[]; // step numbers
  userNotes: string;
  updatedAt: string;
}
