export interface Donor {
  id: string;
  name: string;
  amount: number;
  date: string;
  message?: string;
  isArtist?: boolean;
  artistHandle?: string;
  isAnonymous: boolean;
  tierName?: string;
  badge?: string;
  monsterAvatar?: string;
}

export interface FundraisingMilestone {
  id: string;
  targetAmount: number;
  targetLabel?: string;
  title: string;
  summary: string;
  details: string;
  isKeyHeart?: boolean;
  isMinimumStart?: boolean;
  isNiceToHave?: boolean;
  tag: string;
}

export interface BudgetItem {
  id: string;
  category: string;
  title: string;
  cost: number;
  funded: number;
  description: string;
  icon: string;
  specs: string;
}

export interface MasterBudgetRow {
  phase: string;
  scope: string;
  cabinetsOnly: string;
  completeWithAmps: string;
  isTotal?: boolean;
}

export interface BudgetPhaseLineItem {
  category: string;
  spec: string;
  costDisplay: string;
  minCost: number;
  maxCost: number;
}

export interface BudgetPhaseDetail {
  id: string;
  title: string;
  totalLabel?: string;
  totalDisplay: string;
  cabinetsOnlyNote: string;
  meta: string[];
  items: BudgetPhaseLineItem[];
}

export interface MasterProjectBudget {
  title: string;
  subtitle: string;
  minimumStartRange: string;
  minimumStartAmount: number;
  fullSystemRange: string;
  fullSystemMin: number;
  fullSystemMax: number;
  cabinetsOnlyRange: string;
  vatNote: string;
  summaryRows: MasterBudgetRow[];
  phases: BudgetPhaseDetail[];
}

export interface EventItem {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  formattedDate: string;
  time: string;
  venue: string;
  city: string;
  description: string;
  lineup: string[];
  tags: string[];
  ticketPrice: string;
  status: 'upcoming' | 'past' | 'selling_fast' | 'free_entry' | 'fundraiser_special';
  ticketLink?: string;
}

export interface CrewMember {
  id: string;
  name: string;
  monsterAlias: string;
  role: string;
  bio: string;
  monsterEmoji: string;
  specialty: string;
  favoriteHz: string;
  favoriteGenre: string;
  pronouns: string;
  accentColor: string;
}

export interface DonationTier {
  id: string;
  name: string;
  minAmount: number;
  perk: string;
  monsterTitle: string;
  badge: string;
  color: string;
  icon?: string;
}
