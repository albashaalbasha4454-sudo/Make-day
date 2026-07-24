export interface Verse {
  id: string;
  sadr: string; // الصدر (First hemistich)
  ajuz: string; // العجز (Second hemistich)
  order: number;
}

export interface Poem {
  id: string;
  title: string;
  description?: string;
  category: string; // e.g., غزل، مديح، رثاء، وطني، فلسفة
  poet: string;
  meter?: string; // البحر الشعري (e.g., الطويل، البسيط، الكامل)
  rhyme?: string; // حرف الروي
  verses: Verse[];
  alignmentStyle: 'centered' | 'justified' | 'spread';
  fontFamily: 'Amiri' | 'Cairo' | 'Tajawal' | 'ReemKufi' | 'Lateef' | 'Scheherazade';
  fontSize: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  borderColor: string; // for custom decoration
  textColor?: string; // e.g. text-slate-800, text-amber-950, text-emerald-950, etc.
  bgColor?: string;   // e.g. bg-white, bg-amber-50/40, bg-emerald-50/40, etc.
  ornamentColor?: string; // e.g. text-sky-600, text-amber-700, etc.
  rhymeScheme?: string; // e.g. موحدة, مزدوجة, رباعية, موشح
  tags?: string[]; // علامات وتصنيفات فرعية
  createdAt: string;
}

export interface SleepLog {
  id: string;
  date: string; // YYYY-MM-DD
  sleepTime: string; // HH:MM
  wakeTime: string; // HH:MM
  duration: number; // in hours
  quality: number; // 1 to 5 stars
  factors: string[]; // e.g., قهوة متأخرة، شاشات، رياضة، قراءة
  notes?: string;
}

export interface SleepScheduleGoal {
  bedtimeGoal: string; // HH:MM
  wakeGoal: string; // HH:MM
  remCyclesGoal: number; // e.g., 5 or 6 cycles
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  priority: 'high' | 'medium' | 'low' | 'urgent_fast' | 'urgent_slow' | 'important_urgent' | 'important_not_urgent' | 'urgent_important' | 'urgent_not_important';
  status: 'todo' | 'in-progress' | 'completed';
  category: 'personal' | 'work' | 'poems' | 'other';
  dueDate: string; // YYYY-MM-DD
  dueTime?: string; // HH:MM
  tags?: string[];
}

export interface Note {
  id: string;
  title: string;
  content: string;
  category: string;
  color: string; // hex or tailwind bg class
  updatedAt: string;
  tags?: string[];
}

export interface BookProduct {
  id: string;
  title: string;
  author: string;
  price: number;
  category: string;
  stock: number;
  description?: string;
  coverColor?: string;
  createdAt: string;
}

export interface BookOrderItem {
  productId: string;
  quantity: number;
  priceAtOrder: number;
  titleSnapshot: string; // Snapshot of the title for easier viewing if a product is deleted
}

export interface BookOrder {
  id: string;
  customerName: string;
  customerPhone?: string;
  items: BookOrderItem[];
  totalAmount: number;
  status: 'pending' | 'processing' | 'shipped' | 'completed' | 'cancelled';
  orderDate: string;
  notes?: string;
  shippingFees?: number;
  isShipping?: boolean;
}

export interface BackupData {
  poems: Poem[];
  sleepLogs: SleepLog[];
  sleepGoal: SleepScheduleGoal;
  tasks: Task[];
  notes: Note[];
  products?: BookProduct[];
  orders?: BookOrder[];
}

// Operational Tracking Interfaces (NEW)
export interface PhysicalOperation {
  id: string;
  title: string;
  status: 'planned' | 'in_progress' | 'completed' | 'urgent';
  date: string;
  description: string;
  assignedResources: string[]; // MaterialResource IDs
}

export interface MaterialResource {
  id: string;
  name: string;
  category: string; // classification e.g. "ورق طباعة", "جلود تجليد", "علب تغليف"
  dimensions: string; // dimensions e.g. "A5", "17x24 cm", etc.
  quantity: number;
  unit: string; // e.g. "حزمة", "متر", "كرتون"
}

// Brand & Standards Asset Interfaces (NEW)
export interface BrandAsset {
  id: string;
  name: string;
  value: string;
  category: 'colors' | 'typography' | 'logos' | 'guidelines';
  description?: string;
}

// Publishing Control Center Interfaces (NEW)
export interface PublishingDraft {
  id: string;
  title: string;
  content: string;
  contentType: 'poem' | 'social_media' | 'press_release' | 'announcement';
  status: 'draft' | 'under_review' | 'approved';
  reviewFeedback?: string;
  createdAt: string;
}

export interface ManagedPage {
  id: string;
  name: string;
  platform: 'instagram' | 'threads' | 'tiktok' | 'snapchat' | 'x_twitter' | 'facebook' | 'other';
  followerCount: number;
  viewCount: number;
  engagementRate: number;
  description: string;
  notes?: string;
  status: 'active' | 'growth' | 'paused';
  recentPostCount: number;
  colorTheme: string;
}

