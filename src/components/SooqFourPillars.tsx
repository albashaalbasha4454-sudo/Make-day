import React, { useState, useEffect } from 'react';
import { BookProduct, BookOrder } from '../types';
import { 
  BookOpen, 
  Cpu, 
  Layers, 
  Megaphone, 
  Plus, 
  Trash2, 
  CheckCircle, 
  TrendingUp, 
  Play, 
  Globe, 
  Radio, 
  Monitor, 
  Smartphone, 
  PlusCircle, 
  Search, 
  DollarSign, 
  FileText, 
  Send, 
  Sparkles, 
  Share2, 
  Mail, 
  Eye, 
  Layers3, 
  Activity, 
  ChevronRight, 
  BarChart3, 
  PenTool, 
  Zap, 
  Clock, 
  Award, 
  Settings, 
  ShieldAlert, 
  MessageSquare,
  Users
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import CopyrightBadge from './CopyrightBadge';

interface SooqFourPillarsProps {
  products: BookProduct[];
  setProducts: React.Dispatch<React.SetStateAction<BookProduct[]>>;
  orders: BookOrder[];
  setOrders: React.Dispatch<React.SetStateAction<BookOrder[]>>;
  lang?: 'ar' | 'tr';
}

// State Interfaces for Content Fields in the 4 Pages
interface NovelDraft {
  id: string;
  title: string;
  author: string;
  genre: string;
  summary: string;
  progressPercent: number;
  status: 'drafting' | 'editing' | 'ready_to_publish';
}

interface TechDevice {
  id: string;
  name: string;
  category: 'smartphones' | 'devices' | 'programming_kits' | 'servers';
  price: number;
  stock: number;
  specs: string;
}

interface ManagedPage {
  id: string;
  pageName: string;
  platform: 'facebook' | 'instagram' | 'x' | 'telegram' | 'linkedin';
  url: string;
  followersCount: number;
  scheduledPostsCount: number;
  automatedStatus: 'active' | 'paused';
}

interface AdCampaign {
  id: string;
  campaignName: string;
  type: 'precision_search' | 'social_media' | 'email_blast' | 'shaheen_broadcast_sponsorship';
  budget: number;
  reachTarget: number;
  progressPercentage: number;
  spentPercent: number;
  clicksCount: number;
  conversionsCount: number;
}

export default function SooqFourPillars({ products, setProducts, orders, setOrders, lang = 'ar' }: SooqFourPillarsProps) {
  // Current Active Pillar Page: 1, 2, 3, or 4
  const [activePillar, setActivePillar] = useState<'market' | 'technology' | 'plus' | 'ads'>('market');

  // ==========================================
  // PILLAR 1: BOOK MARKET (سوق الكتاب الأدبي) STATES
  // ==========================================
  const [novels, setNovels] = useState<NovelDraft[]>(() => {
    const saved = localStorage.getItem('fourpillars_novels');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return [
      {
        id: 'novel-1',
        title: 'عبق المنام عروضياً',
        author: 'الكاتب باسل الشهيد',
        genre: 'فلسفة أدبية وشعر',
        summary: 'دراسة تعبيرية لرابط هدوء الوجدان بالمقامات العروضية من بحر الطويل وبحر المديد.',
        progressPercent: 85,
        status: 'editing'
      },
      {
        id: 'novel-2',
        title: 'سحابة كحيلة في نجد',
        author: 'أديب نجد الصاعد',
        genre: 'رواية تاريخية',
        summary: 'مغامرة أدبية ملهمة في القرى النجدية القديمة ومجالس الشعر العفوي في القرن الثامن عشر.',
        progressPercent: 40,
        status: 'drafting'
      }
    ];
  });

  // Novel Form Fields
  const [novelTitle, setNovelTitle] = useState('');
  const [novelAuthor, setNovelAuthor] = useState('');
  const [novelGenre, setNovelGenre] = useState('رواية تاريخية');
  const [novelSummary, setNovelSummary] = useState('');
  const [novelProgress, setNovelProgress] = useState<number>(10);

  // ==========================================
  // PILLAR 2: TECHNOLOGICAL BOOK MARKET STATES
  // ==========================================
  const [devices, setDevices] = useState<TechDevice[]>(() => {
    const saved = localStorage.getItem('fourpillars_devices');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return [
      {
        id: 'dev-1',
        name: 'جهاز البث الذكي المطور (Shaheen Broadcast Pro)',
        category: 'devices',
        price: 2450,
        stock: 12,
        specs: 'معالج بث ثماني النواة، مخرج فيديو 4K، استوديو ميكروفون مدمج عالي الحساسية لبث شاهين الأدبي.'
      },
      {
        id: 'dev-2',
        name: 'هاتف الأديب الذكي الإصدار المحدود (Adeeb Phone Pro)',
        category: 'smartphones',
        price: 3899,
        stock: 5,
        specs: 'شاشة عيون الحبار مريحة للقراءة الليلية، حزمة تطبيق ديوان مدمجة، شاحن سريع 120 واط.'
      },
      {
        id: 'dev-3',
        name: 'عدة البرمجة للمبتدئين (Python Web Kit)',
        category: 'programming_kits',
        price: 750,
        stock: 25,
        specs: 'بطاقة برمجة مصغرة، كتيب الشروحات الاحترافية لبناء مواقع الويب والاتصال بقاعدة بيانات سوق الكتاب.'
      }
    ];
  });

  // Tech Device Form Fields
  const [deviceName, setDeviceName] = useState('');
  const [deviceCategory, setDeviceCategory] = useState<'smartphones' | 'devices' | 'programming_kits' | 'servers'>('devices');
  const [devicePrice, setDevicePrice] = useState<number>(150);
  const [deviceStock, setDeviceStock] = useState<number>(10);
  const [deviceSpecs, setDeviceSpecs] = useState('');

  // Live Shaheen Broadcast Simulator
  const [isBroadcasting, setIsBroadcasting] = useState(false);
  const [listenersCount, setListenersCount] = useState(148);
  const [broadcastTopic, setBroadcastTopic] = useState('شروحات برمجية: ربط خوادم سوق الكتاب التكنولوجي بلغة TypeScript');
  const [broadcastMessages, setBroadcastMessages] = useState<{ sender: string; text: string }[]>([
    { sender: 'أبو فهد النجدي', text: 'ما شاء الله الشرح ممتاز وواضح!' },
    { sender: 'خالد من الرياض', text: 'هل بث شاهين يدعم بروتوكول RTMP السريع؟' },
    { sender: 'سارة عبد الله', text: 'التصميم متناسق والجهد جبار بالتوفيق' }
  ]);
  const [newChatMsg, setNewChatMsg] = useState('');

  // ==========================================
  // PILLAR 3: BOOK MARKET PLUS (إدارة الصفحات والمواقع) STATES
  // ==========================================
  const [managedPages, setManagedPages] = useState<ManagedPage[]>(() => {
    const saved = localStorage.getItem('fourpillars_pages');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return [
      {
        id: 'page-1',
        pageName: 'صفحة ديوان العرب الرسمية',
        platform: 'x',
        url: 'https://x.com/diwan_arabic',
        followersCount: 45200,
        scheduledPostsCount: 14,
        automatedStatus: 'active'
      },
      {
        id: 'page-2',
        pageName: 'مجموعة المبرمجين والبلغاء السحابية',
        platform: 'telegram',
        url: 'https://t.me/tech_bulaqaa',
        followersCount: 12800,
        scheduledPostsCount: 8,
        automatedStatus: 'active'
      },
      {
        id: 'page-3',
        pageName: 'سوق الكتاب للقصص القصيرة',
        platform: 'instagram',
        url: 'https://instagram.com/sooq_stories',
        followersCount: 28400,
        scheduledPostsCount: 5,
        automatedStatus: 'paused'
      }
    ];
  });

  // Page Form Fields
  const [newPageName, setNewPageName] = useState('');
  const [newPagePlatform, setNewPagePlatform] = useState<'facebook' | 'instagram' | 'x' | 'telegram' | 'linkedin'>('x');
  const [newPageUrl, setNewPageUrl] = useState('');
  const [newPageFollowers, setNewPageFollowers] = useState<number>(5000);

  // Web Creator Request
  const [reqDomain, setReqDomain] = useState('');
  const [reqTemplate, setReqTemplate] = useState('سوق تجاري متكامل للكتب');
  const [reqHosting, setReqHosting] = useState('خوادم سحابية مجهزة للبيع (SaaS VPS)');
  const [createdWebsitesLogs, setCreatedWebsitesLogs] = useState<{ id: string; domain: string; template: string; date: string }[]>([
    { id: 'web-1', domain: 'sooqalketab-riyadh.com', template: 'سوق تجاري متكامل للكتب', date: '2026-07-19' },
    { id: 'web-2', domain: 'shaheen-poetry-studio.sa', template: 'منصة استماع وبث صوتي', date: '2026-07-20' }
  ]);

  // ==========================================
  // PILLAR 4: BOOK MARKET ADS (الترويج والإعلان الاحترافي) STATES
  // ==========================================
  const [campaigns, setCampaigns] = useState<AdCampaign[]>(() => {
    const saved = localStorage.getItem('fourpillars_campaigns');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return [
      {
        id: 'camp-1',
        campaignName: 'حملة إطلاق ديوان المتنبي العروضي الفخم',
        type: 'precision_search',
        budget: 5500,
        reachTarget: 150000,
        progressPercentage: 78,
        spentPercent: 65,
        clicksCount: 18450,
        conversionsCount: 924
      },
      {
        id: 'camp-2',
        campaignName: 'حملة سوق الكتاب التكنولوجي للطلاب والمطورين',
        type: 'social_media',
        budget: 12000,
        reachTarget: 350000,
        progressPercentage: 35,
        spentPercent: 42,
        clicksCount: 39500,
        conversionsCount: 1420
      },
      {
        id: 'camp-3',
        campaignName: 'إشهار نشرة بلس البريدية ودعوة دور النشر',
        type: 'email_blast',
        budget: 3500,
        reachTarget: 80000,
        progressPercentage: 100,
        spentPercent: 100,
        clicksCount: 22100,
        conversionsCount: 2310
      }
    ];
  });

  // Ad Form Fields
  const [adName, setAdName] = useState('');
  const [adType, setAdType] = useState<'precision_search' | 'social_media' | 'email_blast' | 'shaheen_broadcast_sponsorship'>('precision_search');
  const [adBudget, setAdBudget] = useState<number>(1200);
  const [adReach, setAdReach] = useState<number>(30000);

  // Email dispatch queue
  const [dispatchProgress, setDispatchProgress] = useState(0);
  const [isDispatching, setIsDispatching] = useState(false);
  const [dispatchStatus, setDispatchStatus] = useState<'idle' | 'running' | 'completed'>('idle');

  // Persistence hooks
  useEffect(() => {
    localStorage.setItem('fourpillars_novels', JSON.stringify(novels));
  }, [novels]);

  useEffect(() => {
    localStorage.setItem('fourpillars_devices', JSON.stringify(devices));
  }, [devices]);

  useEffect(() => {
    localStorage.setItem('fourpillars_pages', JSON.stringify(managedPages));
  }, [managedPages]);

  useEffect(() => {
    localStorage.setItem('fourpillars_campaigns', JSON.stringify(campaigns));
  }, [campaigns]);

  // Handle addition functions
  const handleAddNovel = (e: React.FormEvent) => {
    e.preventDefault();
    if (!novelTitle || !novelAuthor) return;

    const draft: NovelDraft = {
      id: `novel-${Date.now()}`,
      title: novelTitle,
      author: novelAuthor,
      genre: novelGenre,
      summary: novelSummary || 'لا يوجد ملخص مضاف.',
      progressPercent: novelProgress,
      status: novelProgress === 100 ? 'ready_to_publish' : novelProgress >= 50 ? 'editing' : 'drafting'
    };

    setNovels([...novels, draft]);
    setNovelTitle('');
    setNovelAuthor('');
    setNovelSummary('');
    setNovelProgress(10);
  };

  const handleAddDevice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!deviceName || !devicePrice) return;

    const newDev: TechDevice = {
      id: `dev-${Date.now()}`,
      name: deviceName,
      category: deviceCategory,
      price: Number(devicePrice),
      stock: Number(deviceStock),
      specs: deviceSpecs || 'المواصفات الأساسية الافتراضية للجهاز.'
    };

    setDevices([...devices, newDev]);
    setDeviceName('');
    setDeviceSpecs('');
    setDevicePrice(150);
    setDeviceStock(10);
  };

  const handleAddPage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPageName || !newPageUrl) return;

    const page: ManagedPage = {
      id: `page-${Date.now()}`,
      pageName: newPageName,
      platform: newPagePlatform,
      url: newPageUrl,
      followersCount: Number(newPageFollowers),
      scheduledPostsCount: Math.floor(Math.random() * 15) + 1,
      automatedStatus: 'active'
    };

    setManagedPages([...managedPages, page]);
    setNewPageName('');
    setNewPageUrl('');
    setNewPageFollowers(5000);
  };

  const handleCreateWebsite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reqDomain) return;

    const newLog = {
      id: `web-${Date.now()}`,
      domain: reqDomain,
      template: reqTemplate,
      date: new Date().toISOString().split('T')[0]
    };

    setCreatedWebsitesLogs([newLog, ...createdWebsitesLogs]);
    setReqDomain('');
    alert(lang === 'ar' ? `تم إدراج طلب برمجة وحجز نطاق ${reqDomain} بنجاح واحترافية!` : 'Web sitesi oluşturma isteğiniz kaydedildi!');
  };

  const handleAddCampaign = (e: React.FormEvent) => {
    e.preventDefault();
    if (!adName || !adBudget) return;

    const camp: AdCampaign = {
      id: `camp-${Date.now()}`,
      campaignName: adName,
      type: adType,
      budget: Number(adBudget),
      reachTarget: Number(adReach),
      progressPercentage: 0,
      spentPercent: 0,
      clicksCount: 0,
      conversionsCount: 0
    };

    setCampaigns([...campaigns, camp]);
    setAdName('');
    setAdBudget(1000);
    setAdReach(20000);
  };

  // Simulating live email dispatch
  const startEmailDispatch = () => {
    if (isDispatching) return;
    setIsDispatching(true);
    setDispatchStatus('running');
    setDispatchProgress(0);

    const interval = setInterval(() => {
      setDispatchProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsDispatching(false);
          setDispatchStatus('completed');
          // Add dummy conversions to campaigns
          setCampaigns(camps => camps.map(c => c.type === 'email_blast' ? {
            ...c,
            progressPercentage: 100,
            reachTarget: c.reachTarget + 1500,
            clicksCount: c.clicksCount + 420,
            conversionsCount: c.conversionsCount + 85
          } : c));
          return 100;
        }
        return prev + 10;
      });
    }, 400);
  };

  // Shaheen broadcast message helper
  const handleSendBroadcastMsg = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newChatMsg.trim()) return;

    setBroadcastMessages([
      ...broadcastMessages,
      { sender: lang === 'ar' ? 'الزائر الكريم' : 'Değerli Misafir', text: newChatMsg }
    ]);
    setNewChatMsg('');
    setListenersCount(prev => prev + Math.floor(Math.random() * 5) + 1);
  };

  // Deletions
  const handleDeleteNovel = (id: string) => { setNovels(novels.filter(n => n.id !== id)); };
  const handleDeleteDevice = (id: string) => { setDevices(devices.filter(d => d.id !== id)); };
  const handleDeletePage = (id: string) => { setManagedPages(managedPages.filter(p => p.id !== id)); };
  const handleDeleteCampaign = (id: string) => { setCampaigns(campaigns.filter(c => c.id !== id)); };

  const totalCampaignReach = campaigns.reduce((sum, c) => sum + c.reachTarget, 0);
  const totalCampaignConversions = campaigns.reduce((sum, c) => sum + c.conversionsCount, 0);
  const totalClicks = campaigns.reduce((sum, c) => sum + c.clicksCount, 0);
  const avgConversionRate = totalClicks > 0 ? ((totalCampaignConversions / totalClicks) * 100).toFixed(1) : '0';

  return (
    <div className="space-y-6" id="sooq-four-pillars-root">
      
      {/* BRAND HEADER & GRID INTRO BANNER */}
      <div className="bg-gradient-to-br from-[#0c0d19] via-[#111227] to-[#0a0f1d] border border-indigo-950/65 rounded-3xl p-6 relative overflow-hidden shadow-2xl">
        <div className="absolute right-0 top-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute left-0 bottom-0 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6" dir="rtl">
          <div className="space-y-2 text-right">
            <div className="inline-flex items-center gap-1.5 bg-indigo-500/10 text-indigo-300 border border-indigo-500/25 px-3 py-1 rounded-full text-[10px] font-mono font-bold tracking-widest uppercase">
              <Sparkles className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
              <span>مؤسسة سوق الكتاب للتجارة الرقمية والدعاية ✦ 2026</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-black text-slate-100 tracking-tight leading-tight">
              أربعة أسواق رقمية رائدة متكاملة <span className="text-amber-400">تحت سقف واحد 👑</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 max-w-3xl leading-relaxed">
              اختر إحدى بوابات سوق الكتاب التخصصية الأربعة المجهزة بمهنية فائقة وتدرج لوني ساحر. أدخل البيانات والمحتوى بحرية، تابع تقدم مشاريعك برسوم بيانية فورية، وهيئ المنصة تجارياً للعرض والبيع!
            </p>
          </div>

          {/* Quick Metrics Badge */}
          <div className="bg-slate-950/80 border border-slate-900 rounded-2xl p-4 flex flex-col justify-center text-center shrink-0 w-full md:w-52">
            <span className="text-[10px] text-slate-500 font-bold tracking-wider mb-0.5">جاهزية الملفات للرفع</span>
            <span className="text-2xl font-mono font-black text-emerald-400">100% READY</span>
            <span className="text-[9.5px] text-slate-400 font-serif mt-1">تراخيص آمنة ورموز نظيفة 🛡️</span>
          </div>
        </div>

        {/* RECTANGULAR PILLAR SELECTOR - ACCORDING TO USER'S THREE-COLUMN / BADGE LOGOS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 mt-8 border-t border-slate-900/60 pt-6" dir="rtl">
          
          {/* Pillar 1 Select */}
          <button
            onClick={() => setActivePillar('market')}
            className={`text-right p-4 rounded-2xl border transition duration-350 cursor-pointer relative overflow-hidden flex flex-col gap-1 text-xs font-bold ${
              activePillar === 'market'
                ? 'bg-gradient-to-br from-amber-950/60 to-slate-950 border-amber-500 shadow-lg shadow-amber-500/10'
                : 'bg-slate-950/45 border-slate-900/80 hover:bg-slate-900/40 hover:text-slate-100'
            }`}
          >
            <div className="absolute top-2 left-2 w-10 h-10 bg-amber-500/5 rounded-full blur-sm pointer-events-none" />
            <div className="flex items-center gap-2 mb-1">
              <span className="p-1.5 bg-amber-500/10 text-amber-400 rounded-lg border border-amber-500/20">
                <BookOpen className="w-4 h-4" />
              </span>
              <span className="text-amber-400 text-[10px] tracking-wider uppercase font-mono">Pillar 01</span>
            </div>
            <span className="text-slate-200 font-black text-sm">سوق الكتاب الأدبي 📚</span>
            <span className="text-slate-400 text-[10px] font-normal leading-relaxed mt-1">
              بيع دواوين الشعر والروايات، وأدوات مساعدة المبدعين في التأليف والتصميم والنشر والترقية الأدبية.
            </span>
          </button>

          {/* Pillar 2 Select */}
          <button
            onClick={() => setActivePillar('technology')}
            className={`text-right p-4 rounded-2xl border transition duration-350 cursor-pointer relative overflow-hidden flex flex-col gap-1 text-xs font-bold ${
              activePillar === 'technology'
                ? 'bg-gradient-to-br from-cyan-950/60 to-slate-950 border-cyan-500 shadow-lg shadow-cyan-500/10'
                : 'bg-slate-950/45 border-slate-900/80 hover:bg-slate-900/40 hover:text-slate-100'
            }`}
          >
            <div className="absolute top-2 left-2 w-10 h-10 bg-cyan-500/5 rounded-full blur-sm pointer-events-none" />
            <div className="flex items-center gap-2 mb-1">
              <span className="p-1.5 bg-cyan-500/10 text-cyan-400 rounded-lg border border-cyan-500/20">
                <Cpu className="w-4 h-4" />
              </span>
              <span className="text-cyan-400 text-[10px] tracking-wider uppercase font-mono">Pillar 02</span>
            </div>
            <span className="text-slate-200 font-black text-sm">سوق الكتاب التكنولوجي ⚡</span>
            <span className="text-slate-400 text-[10px] font-normal leading-relaxed mt-1">
              تقنيات البرمجة، حواسيب وتطوير، أجهزة الأديب المحمولة، وبث شاهين (Shaheen) التفاعلي المباشر.
            </span>
          </button>

          {/* Pillar 3 Select */}
          <button
            onClick={() => setActivePillar('plus')}
            className={`text-right p-4 rounded-2xl border transition duration-350 cursor-pointer relative overflow-hidden flex flex-col gap-1 text-xs font-bold ${
              activePillar === 'plus'
                ? 'bg-gradient-to-br from-purple-950/60 to-slate-950 border-purple-500 shadow-lg shadow-purple-500/10'
                : 'bg-slate-950/45 border-slate-900/80 hover:bg-slate-900/40 hover:text-slate-100'
            }`}
          >
            <div className="absolute top-2 left-2 w-10 h-10 bg-purple-500/5 rounded-full blur-sm pointer-events-none" />
            <div className="flex items-center gap-2 mb-1">
              <span className="p-1.5 bg-purple-500/10 text-purple-400 rounded-lg border border-purple-500/20">
                <Layers className="w-4 h-4" />
              </span>
              <span className="text-purple-400 text-[10px] tracking-wider uppercase font-mono">Pillar 03</span>
            </div>
            <span className="text-slate-200 font-black text-sm">سوق كتاب بلس (Plus) 🔮</span>
            <span className="text-slate-400 text-[10px] font-normal leading-relaxed mt-1">
              صناعة وبرمجة مواقع الويب المخصصة، وإدارة صفحات التواصل الاجتماعي وأتمتة النشر وجدولته ببراعة.
            </span>
          </button>

          {/* Pillar 4 Select */}
          <button
            onClick={() => setActivePillar('ads')}
            className={`text-right p-4 rounded-2xl border transition duration-350 cursor-pointer relative overflow-hidden flex flex-col gap-1 text-xs font-bold ${
              activePillar === 'ads'
                ? 'bg-gradient-to-br from-amber-950/40 via-yellow-950/30 to-slate-950 border-yellow-500 shadow-lg shadow-yellow-500/10'
                : 'bg-slate-950/45 border-slate-900/80 hover:bg-slate-900/40 hover:text-slate-100'
            }`}
          >
            <div className="absolute top-2 left-2 w-10 h-10 bg-yellow-500/5 rounded-full blur-sm pointer-events-none" />
            <div className="flex items-center gap-2 mb-1">
              <span className="p-1.5 bg-yellow-500/10 text-yellow-400 rounded-lg border border-yellow-500/20">
                <Megaphone className="w-4 h-4" />
              </span>
              <span className="text-yellow-400 text-[10px] tracking-wider uppercase font-mono">Pillar 04</span>
            </div>
            <span className="text-slate-200 font-black text-sm">سوق كتاب إعلانات (Ads) 📢</span>
            <span className="text-slate-400 text-[10px] font-normal leading-relaxed mt-1">
              إدارة الحملات الترويجية بالغة الدقة، ونشرات البريد الإلكتروني، وتتبع منجزات الإعلان الذكي.
            </span>
          </button>

        </div>
      </div>

      {/* PILLAR CONTENT DISPLAY AREA */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activePillar}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.28, ease: "easeOut" }}
          className="space-y-6"
        >
          
          {/* ======================================================== */}
          {/* PILLAR 1: BOOK MARKET (سوق الكتاب الأدبي)                */}
          {/* ======================================================== */}
          {activePillar === 'market' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-right" dir="rtl">
              
              {/* Novel Creation & Writer Helper Tools (Left-Col) */}
              <div className="lg:col-span-7 space-y-6">
                
                {/* Author Assistant Novel Creator Fields */}
                <div className="bg-gradient-to-br from-[#0a0f1d] to-[#121626] border border-slate-800/80 rounded-3xl p-5 md:p-6 shadow-xl space-y-4">
                  <div className="flex justify-between items-center border-b border-slate-850 pb-2">
                    <h3 className="font-serif font-black text-amber-400 text-sm flex items-center gap-2">
                      <PenTool className="w-4.5 h-4.5 text-amber-500" />
                      منصة إنشاء ومراجعة الروايات للمؤلفين (Add Novel Content Fields)
                    </h3>
                    <span className="text-[10px] text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded-md font-bold">بوابة النشر</span>
                  </div>

                  <p className="text-xs text-slate-400 leading-relaxed">
                    هذا الحقل مخصص للمؤلفين الذين يرغبون بكتابة رواية أو ديوان شعر جديد. يمكنهم إدخال البيانات وتتبع نسبة الإنجاز والمسودة حتى نشرها في سوق الكتاب.
                  </p>

                  <form onSubmit={handleAddNovel} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-400 mb-1">اسم الرواية / الديوان الأدبي:</label>
                        <input
                          type="text"
                          required
                          value={novelTitle}
                          onChange={(e) => setNovelTitle(e.target.value)}
                          placeholder="مثال: غواية الحرف والنبر السعيد"
                          className="w-full px-3 py-2 bg-slate-950 border border-slate-850 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-amber-500 focus:bg-slate-900 placeholder:text-slate-650"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-slate-400 mb-1">اسم المؤلف الشاعر:</label>
                        <input
                          type="text"
                          required
                          value={novelAuthor}
                          onChange={(e) => setNovelAuthor(e.target.value)}
                          placeholder="مثال: الشاعر باسل النجدي"
                          className="w-full px-3 py-2 bg-slate-950 border border-slate-850 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-amber-500 focus:bg-slate-900 placeholder:text-slate-650"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-400 mb-1">التصنيف الأدبي:</label>
                        <select
                          value={novelGenre}
                          onChange={(e) => setNovelGenre(e.target.value)}
                          className="w-full px-3 py-2 bg-slate-950 border border-slate-850 rounded-xl text-xs text-slate-200 focus:outline-none focus:bg-slate-900 font-bold"
                        >
                          <option value="رواية تاريخية">رواية تاريخية 📜</option>
                          <option value="فلسفة أدبية وشعر">فلسفة أدبية وشعر 🌸</option>
                          <option value="ديوان عروضي محقق">ديوان عروضي محقق ✍️</option>
                          <option value="رواية خيال علمي">رواية خيال علمي 🛸</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-slate-400 mb-1">نسبة جاهزية المسودة الحالية ({novelProgress}%):</label>
                        <div className="flex items-center gap-2">
                          <input
                            type="range"
                            min="5"
                            max="100"
                            step="5"
                            value={novelProgress}
                            onChange={(e) => setNovelProgress(Number(e.target.value))}
                            className="w-full h-1.5 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-amber-500"
                          />
                          <span className="text-xs font-mono font-bold text-amber-400 w-10 shrink-0 text-left">{novelProgress}%</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-400 mb-1">ملخص القصة ومحاور الرواية الأساسية:</label>
                      <textarea
                        rows={3}
                        value={novelSummary}
                        onChange={(e) => setNovelSummary(e.target.value)}
                        placeholder="اكتب فكرة الرواية، الموازين اللغوية المستخدمة، أو هيكل الفصول الإبداعي..."
                        className="w-full px-3 py-2 bg-slate-950 border border-slate-850 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-amber-500 focus:bg-slate-900 leading-relaxed placeholder:text-slate-650 font-sans"
                      />
                    </div>

                    <div className="flex justify-end">
                      <button
                        type="submit"
                        className="px-5 py-2.5 bg-amber-600 hover:bg-amber-700 text-white text-xs font-black rounded-xl transition cursor-pointer flex items-center gap-1.5 shadow-lg shadow-amber-600/10"
                      >
                        <Plus className="w-4 h-4" />
                        حفظ الرواية والبدء في الإعداد والمراجعة ✍️
                      </button>
                    </div>
                  </form>
                </div>

                {/* Drafts Progress List */}
                <div className="bg-[#0a0f1d] border border-slate-800/85 rounded-3xl p-5 shadow-xl space-y-4">
                  <h4 className="font-serif font-black text-slate-200 text-xs sm:text-sm flex items-center gap-1.5">
                    <Activity className="w-4 h-4 text-amber-400" />
                    روايات ودواوين قيد التدقيق والنشر ({novels.length})
                  </h4>

                  <div className="space-y-3.5">
                    {novels.map((n) => (
                      <div key={n.id} className="bg-slate-950/70 border border-slate-900 rounded-2xl p-4 space-y-3">
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="text-xs font-black text-slate-100 block">{n.title}</span>
                            <span className="text-[10px] text-slate-400 block mt-0.5">{n.author} | <span className="text-amber-500 font-bold">{n.genre}</span></span>
                          </div>
                          
                          <div className="flex items-center gap-2">
                            <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                              n.status === 'ready_to_publish' ? 'bg-emerald-500/15 text-emerald-400' :
                              n.status === 'editing' ? 'bg-sky-500/15 text-sky-400' : 'bg-amber-500/15 text-amber-400'
                            }`}>
                              {n.status === 'ready_to_publish' ? 'جاهز للنشر' :
                               n.status === 'editing' ? 'قيد التدقيق والتحسين' : 'مسودة أولية'}
                            </span>

                            <button
                              onClick={() => handleDeleteNovel(n.id)}
                              className="text-slate-600 hover:text-rose-400 p-1 rounded transition"
                              title="حذف"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        <p className="text-[11px] text-slate-400 bg-slate-900/30 p-2 rounded-xl border border-slate-900 leading-relaxed italic">
                          &ldquo;{n.summary}&rdquo;
                        </p>

                        {/* Progress Bar */}
                        <div className="space-y-1">
                          <div className="flex justify-between items-center text-[9.5px]">
                            <span className="text-slate-400 font-medium">مقياس التقدم اللغوي والتحقيقي:</span>
                            <span className="font-mono text-slate-300 font-bold">{n.progressPercent}%</span>
                          </div>
                          <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden border border-slate-850">
                            <div 
                              className="h-full bg-gradient-to-r from-amber-500 to-yellow-400 rounded-full transition-all duration-500"
                              style={{ width: `${n.progressPercent}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Digital Library Store & Sales Ledger (Right-Col) */}
              <div className="lg:col-span-5 space-y-6">
                
                {/* Visual Novel Cover Showcase */}
                <div className="bg-[#0a0f1d] border border-slate-800/85 rounded-3xl p-5 shadow-xl space-y-4">
                  <h3 className="text-xs font-black text-slate-400 font-mono uppercase tracking-wider flex items-center gap-1">
                    <Award className="w-4 h-4 text-amber-500" />
                    Bestseller Novels & Poetry (Sooq Book Library)
                  </h3>

                  <div className="grid grid-cols-2 gap-3">
                    {products.slice(0, 4).map((book) => (
                      <div key={book.id} className="bg-slate-950 border border-slate-900 rounded-2xl p-3 flex flex-col justify-between h-52 text-right relative group hover:border-amber-500/20 transition">
                        <div className={`w-full h-24 rounded-xl flex items-center justify-center p-2 text-center border ${book.coverColor || 'bg-slate-850 border-slate-800'}`}>
                          <span className="text-[10px] font-serif font-black leading-tight line-clamp-2">{book.title}</span>
                        </div>
                        <div className="mt-2 space-y-1">
                          <span className="text-[9px] text-slate-500 block truncate">{book.author}</span>
                          <span className="text-xs font-bold text-slate-200 block font-mono">{book.price} ريال</span>
                          <span className="text-[9.5px] text-emerald-400 block font-bold">متوفر بالمستودع: {book.stock} نسخة</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Digital Licensing Certificate */}
                <div className="bg-gradient-to-br from-amber-950/25 to-[#0a0f1d] border border-amber-500/15 rounded-3xl p-5 shadow-xl space-y-3 text-right">
                  <div className="flex items-center gap-2 text-amber-400">
                    <CheckCircle className="w-5 h-5 text-amber-500" />
                    <span className="text-xs font-black font-serif text-slate-100">حقوق النشر والملكية الأدبية محفوظة</span>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-relaxed">
                    جميع المؤلفات المدرجة تخضع للتشفير العروضي الرقمي للديوان لضمان حقوق المؤلفين المادي والفكري ونسب مبيعات دور النشر بالرياض وجدة والقاهرة فورياً.
                  </p>
                  <div className="p-2.5 bg-slate-950 rounded-xl border border-slate-900 flex justify-between items-center text-[10.5px]">
                    <span className="text-slate-400">رخصة توزيع سحابي نشطة:</span>
                    <span className="font-mono text-emerald-400 font-bold">SOOQ-ADEEB-2026-X</span>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* PILLAR 2: TECHNOLOGICAL BOOK MARKET (سوق الكتاب التكنولوجي) */}
          {/* ======================================================== */}
          {activePillar === 'technology' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-right" dir="rtl">
              
              {/* Technological Inventory & Shaheen Broadcast (Left-Col) */}
              <div className="lg:col-span-8 space-y-6">
                
                {/* Shaheen Interactive Broadcast Terminal */}
                <div className="bg-gradient-to-br from-[#02151e] to-[#041117] border border-cyan-950/70 rounded-3xl p-5 md:p-6 shadow-xl space-y-4">
                  <div className="flex justify-between items-center border-b border-cyan-950/40 pb-2">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 bg-rose-500 rounded-full animate-ping shrink-0" />
                      <h3 className="font-serif font-black text-cyan-400 text-sm flex items-center gap-2">
                        <Radio className="w-4.5 h-4.5 text-cyan-500 animate-pulse" />
                        بث شاهين التفاعلي المباشر (Shaheen Broadcast Live Terminal)
                      </h3>
                    </div>
                    <span className="text-[10px] text-cyan-400 bg-cyan-500/10 px-2.5 py-0.5 rounded-full font-bold">مباشر الآن 🎙️</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
                    
                    {/* Left: Interactive Radio Display */}
                    <div className="md:col-span-5 bg-slate-950 border border-slate-900 rounded-2xl p-4 flex flex-col justify-between h-64 text-center">
                      <div className="space-y-1 text-right">
                        <span className="text-[9px] text-cyan-500 font-mono font-bold tracking-widest uppercase block">STREAMING AUDIO CHANNEL</span>
                        <h4 className="text-xs font-bold text-slate-100 line-clamp-2">{broadcastTopic}</h4>
                      </div>

                      {/* Visual Soundwaves */}
                      <div className="flex justify-center items-center gap-1.5 h-20 my-3">
                        {[12, 28, 48, 16, 32, 64, 40, 20, 52, 12].map((height, i) => (
                          <div 
                            key={i} 
                            className="w-1.5 bg-gradient-to-t from-cyan-500 to-emerald-400 rounded-full transition-all duration-300"
                            style={{ 
                              height: isBroadcasting ? `${height}px` : '4px',
                              animation: isBroadcasting ? `bounce 1.2s ease-in-out infinite alternate ${i * 0.1}s` : 'none'
                            }}
                          />
                        ))}
                      </div>

                      <div className="flex justify-between items-center border-t border-slate-900 pt-3">
                        <span className="text-[10px] text-slate-400 flex items-center gap-1">
                          <Users className="w-3.5 h-3.5 text-slate-500" />
                          <span>{listenersCount} مستمع</span>
                        </span>

                        <button
                          onClick={() => {
                            setIsBroadcasting(!isBroadcasting);
                            if(!isBroadcasting) setListenersCount(prev => prev + 24);
                          }}
                          className={`px-4 py-1.5 rounded-xl text-[11px] font-black cursor-pointer transition flex items-center gap-1 ${
                            isBroadcasting 
                              ? 'bg-rose-600 text-white shadow-lg shadow-rose-600/10' 
                              : 'bg-cyan-600 hover:bg-cyan-700 text-white shadow-lg shadow-cyan-600/10'
                          }`}
                        >
                          <Play className="w-3 h-3 fill-current" />
                          <span>{isBroadcasting ? 'إيقاف البث' : 'تشغيل البث 🎧'}</span>
                        </button>
                      </div>
                    </div>

                    {/* Right: Simulated Chat Log */}
                    <div className="md:col-span-7 bg-slate-950/60 border border-slate-900 rounded-2xl p-4 flex flex-col justify-between h-64">
                      <div className="space-y-2 overflow-y-auto max-h-44 scrollbar-thin text-right">
                        {broadcastMessages.map((msg, idx) => (
                          <div key={idx} className="text-[10.5px] bg-slate-950 p-2 rounded-xl border border-slate-900/50 space-y-0.5">
                            <span className="font-bold text-cyan-400 block">{msg.sender}:</span>
                            <span className="text-slate-300">{msg.text}</span>
                          </div>
                        ))}
                      </div>

                      <form onSubmit={handleSendBroadcastMsg} className="flex gap-1.5 border-t border-slate-900 pt-2">
                        <input
                          type="text"
                          value={newChatMsg}
                          onChange={(e) => setNewChatMsg(e.target.value)}
                          placeholder="اكتب رسالة للمستمعين..."
                          className="flex-1 bg-slate-950 border border-slate-850 rounded-xl px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                        />
                        <button
                          type="submit"
                          className="px-3 bg-cyan-600 hover:bg-cyan-700 text-white rounded-xl text-xs font-bold cursor-pointer"
                        >
                          إرسال
                        </button>
                      </form>
                    </div>

                  </div>
                </div>

                {/* Tech Inventory Add Device & Phone Catalog Form */}
                <div className="bg-[#050e15] border border-slate-850 rounded-3xl p-5 md:p-6 shadow-xl space-y-4">
                  <h3 className="font-serif font-black text-cyan-400 text-sm flex items-center gap-1.5 border-b border-slate-900 pb-2">
                    <Smartphone className="w-4.5 h-4.5 text-cyan-500" />
                    أجهزة الأديب والمبرمج وهواتف البث (Add Hardware Devices Content Fields)
                  </h3>

                  <form onSubmit={handleAddDevice} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="md:col-span-2">
                        <label className="block text-[11px] font-bold text-slate-400 mb-1">اسم الجهاز / الهاتف البرمجي:</label>
                        <input
                          type="text"
                          required
                          value={deviceName}
                          onChange={(e) => setDeviceName(e.target.value)}
                          placeholder="مثال: لوحة برمجة شاشات الأندرويد المحمولة"
                          className="w-full px-3 py-2 bg-slate-950 border border-slate-850 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-cyan-500 focus:bg-slate-900 placeholder:text-slate-700"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-slate-400 mb-1">تصنيف الجهاز:</label>
                        <select
                          value={deviceCategory}
                          onChange={(e) => setDeviceCategory(e.target.value as any)}
                          className="w-full px-3 py-2 bg-slate-950 border border-slate-850 rounded-xl text-xs text-slate-200 focus:outline-none focus:bg-slate-900 font-bold"
                        >
                          <option value="devices">أجهزة وملحقات بث 🎙️</option>
                          <option value="smartphones">هواتف ذكية 📱</option>
                          <option value="programming_kits">عدد برمجية 🛠️</option>
                          <option value="servers">خوادم وراوتر 🌐</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-400 mb-1">السعر المقترح للمستهلك (SAR):</label>
                        <input
                          type="number"
                          required
                          min="1"
                          value={devicePrice}
                          onChange={(e) => setDevicePrice(Number(e.target.value))}
                          className="w-full px-3 py-2 bg-slate-950 border border-slate-850 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-cyan-500 focus:bg-slate-900 font-mono font-bold"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-slate-400 mb-1">الكمية المتوفرة بالمستودع:</label>
                        <input
                          type="number"
                          required
                          min="0"
                          value={deviceStock}
                          onChange={(e) => setDeviceStock(Number(e.target.value))}
                          className="w-full px-3 py-2 bg-slate-950 border border-slate-850 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-cyan-500 focus:bg-slate-900 font-mono font-bold"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-400 mb-1">المواصفات التقنية والمزايا التنافسية:</label>
                      <textarea
                        rows={2}
                        value={deviceSpecs}
                        onChange={(e) => setDeviceSpecs(e.target.value)}
                        placeholder="أدخل المعالج، الرام، سعة التخزين، أو الفئات المستهدفة من مبرمجي البث..."
                        className="w-full px-3 py-2 bg-slate-950 border border-slate-850 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-cyan-500 focus:bg-slate-900 leading-relaxed placeholder:text-slate-750 font-sans"
                      />
                    </div>

                    <div className="flex justify-end">
                      <button
                        type="submit"
                        className="px-5 py-2.5 bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-black rounded-xl transition cursor-pointer flex items-center gap-1.5 shadow-lg shadow-cyan-600/10"
                      >
                        <Plus className="w-4 h-4" />
                        إدراج الجهاز في المتجر السحابي 📱
                      </button>
                    </div>
                  </form>
                </div>

              </div>

              {/* Hardware Inventory Catalog List (Right-Col) */}
              <div className="lg:col-span-4 space-y-6">
                
                {/* Tech Devices Active Stock */}
                <div className="bg-[#050e15] border border-slate-850 rounded-3xl p-5 shadow-xl space-y-4">
                  <h3 className="text-xs font-black text-slate-400 font-mono uppercase tracking-wider">
                    Hardware Stock Catalog ({devices.length})
                  </h3>

                  <div className="space-y-3.5 max-h-[500px] overflow-y-auto scrollbar-thin">
                    {devices.map((dev) => (
                      <div key={dev.id} className="bg-slate-950 border border-slate-900 rounded-2xl p-4.5 space-y-2">
                        <div className="flex justify-between items-start gap-1">
                          <span className="text-xs font-black text-slate-200 block leading-tight">{dev.name}</span>
                          <button
                            onClick={() => handleDeleteDevice(dev.id)}
                            className="text-slate-700 hover:text-rose-400 p-0.5"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="flex justify-between items-center text-[10px]">
                          <span className="font-mono text-cyan-400 font-black bg-cyan-500/10 border border-cyan-500/20 px-2 py-0.5 rounded">
                            {dev.price.toLocaleString()} SAR
                          </span>
                          <span className="text-slate-400 font-bold">
                            المخزون: <span className="text-emerald-400 font-mono">{dev.stock} وحدة</span>
                          </span>
                        </div>

                        <p className="text-[10.5px] text-slate-400 leading-relaxed border-t border-slate-900 pt-2 italic">
                          {dev.specs}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech specifications notice */}
                <div className="bg-gradient-to-br from-cyan-950/25 to-[#050e15] border border-cyan-500/15 rounded-3xl p-5 shadow-xl text-right">
                  <span className="text-[10px] text-cyan-400 font-black tracking-wider block mb-1">SOFTWARE & SYSTEMS SERVICES</span>
                  <p className="text-[11px] text-slate-400 leading-relaxed">
                    متجر سوق الكتاب التكنولوجي يربط بين المبيعات المادية للمعدات وبين توفير برامج الترخيص السحابي المتكاملة التي تدعم لغة Python و TypeScript.
                  </p>
                </div>

              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* PILLAR 3: BOOK MARKET PLUS (سوق كتاب بلس لبرمجة وإدارة الصفحات) */}
          {/* ======================================================== */}
          {activePillar === 'plus' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-right" dir="rtl">
              
              {/* Page Management (Left-Col) */}
              <div className="lg:col-span-7 space-y-6">
                
                {/* Active Pages Manager Dashboard */}
                <div className="bg-gradient-to-br from-[#12081f] to-[#0a0515] border border-purple-950/70 rounded-3xl p-5 md:p-6 shadow-xl space-y-4">
                  <div className="flex justify-between items-center border-b border-purple-950/40 pb-2">
                    <h3 className="font-serif font-black text-purple-400 text-sm flex items-center gap-2">
                      <Layers className="w-4.5 h-4.5 text-purple-500" />
                      بوابة بلس لإدارة وجدولة منشورات الصفحات (Page Management Hub)
                    </h3>
                    <span className="text-[10px] text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded-md font-bold">إدارة ذكية ⚙️</span>
                  </div>

                  <p className="text-xs text-slate-400 leading-relaxed">
                    يختص "سوق كتاب بلس" ببرمجة المواقع وإدارة صفحات التواصل الاجتماعي المختلفة بشكل مبرمج ومؤتمت لمساعدة دور النشر في زيادة المتابعين والوصول.
                  </p>

                  <form onSubmit={handleAddPage} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-400 mb-1">اسم الصفحة / الحساب الأدبي:</label>
                        <input
                          type="text"
                          required
                          value={newPageName}
                          onChange={(e) => setNewPageName(e.target.value)}
                          placeholder="مثال: منبر أديب تِك للترجمات"
                          className="w-full px-3 py-2 bg-slate-950 border border-slate-850 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-purple-500 focus:bg-slate-900 placeholder:text-slate-700"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-slate-400 mb-1">المنصة الرقمية:</label>
                        <select
                          value={newPagePlatform}
                          onChange={(e) => setNewPagePlatform(e.target.value as any)}
                          className="w-full px-3 py-2 bg-slate-950 border border-slate-850 rounded-xl text-xs text-slate-200 focus:outline-none focus:bg-slate-900 font-bold"
                        >
                          <option value="x">إكس (تويتر سابقاً) 🐦</option>
                          <option value="telegram">تيليجرام ✈️</option>
                          <option value="instagram">إنستقرام 📸</option>
                          <option value="facebook">فيسبوك 👥</option>
                          <option value="linkedin">لينكد إن 💼</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-400 mb-1">رابط الصفحة الكامل (URL):</label>
                        <input
                          type="url"
                          required
                          value={newPageUrl}
                          onChange={(e) => setNewPageUrl(e.target.value)}
                          placeholder="https://x.com/username"
                          className="w-full px-3 py-2 bg-slate-950 border border-slate-850 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-purple-500 focus:bg-slate-900 placeholder:text-slate-750 font-mono"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-slate-400 mb-1">عدد المتابعين الحاليين للمزامنة:</label>
                        <input
                          type="number"
                          required
                          min="100"
                          value={newPageFollowers}
                          onChange={(e) => setNewPageFollowers(Number(e.target.value))}
                          className="w-full px-3 py-2 bg-slate-950 border border-slate-850 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-purple-500 focus:bg-slate-900 font-mono font-bold"
                        />
                      </div>
                    </div>

                    <div className="flex justify-end">
                      <button
                        type="submit"
                        className="px-5 py-2.5 bg-purple-600 hover:bg-purple-700 text-white text-xs font-black rounded-xl transition cursor-pointer flex items-center gap-1.5 shadow-lg shadow-purple-600/10"
                      >
                        <Plus className="w-4 h-4" />
                        ربط الصفحة والبدء بالجدولة الفورية ⚡
                      </button>
                    </div>
                  </form>
                </div>

                {/* List of active managed pages */}
                <div className="bg-[#0a0515] border border-slate-850 rounded-3xl p-5 shadow-xl space-y-4">
                  <h4 className="font-serif font-black text-slate-200 text-xs sm:text-sm flex items-center gap-1.5">
                    <Layers3 className="w-4 h-4 text-purple-400" />
                    الصفحات المتصلة ببوابة بلس وجدولة المحتوى الأدبي ({managedPages.length})
                  </h4>

                  <div className="space-y-3.5">
                    {managedPages.map((page) => (
                      <div key={page.id} className="bg-slate-950 border border-slate-900 rounded-2xl p-4.5 flex flex-col md:flex-row justify-between md:items-center gap-3">
                        <div className="text-right">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-black text-slate-100">{page.pageName}</span>
                            <span className="font-mono text-[9px] bg-purple-500/15 text-purple-400 px-2 py-0.5 rounded border border-purple-500/20 uppercase">
                              {page.platform}
                            </span>
                          </div>
                          <span className="text-[10px] text-slate-500 block truncate mt-1 font-mono">{page.url}</span>
                        </div>

                        <div className="flex items-center gap-4 justify-between border-t border-slate-900 pt-2.5 md:border-t-0 md:pt-0">
                          <div className="text-right">
                            <span className="text-[10px] text-slate-400 block">المتابعين: <span className="font-mono text-slate-200 font-black">{page.followersCount.toLocaleString()}</span></span>
                            <span className="text-[10px] text-slate-400 block mt-0.5">منشورات مجدولة: <span className="font-mono text-purple-400 font-black">{page.scheduledPostsCount} منشور</span></span>
                          </div>

                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => {
                                setManagedPages(pages => pages.map(p => p.id === page.id ? {
                                  ...p,
                                  automatedStatus: p.automatedStatus === 'active' ? 'paused' : 'active'
                                } : p));
                              }}
                              className={`px-2.5 py-1 rounded text-[9.5px] font-bold cursor-pointer border transition ${
                                page.automatedStatus === 'active' 
                                  ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' 
                                  : 'bg-amber-500/10 border-amber-500/20 text-amber-400'
                              }`}
                            >
                              {page.automatedStatus === 'active' ? 'نشط مؤتمت' : 'متوقف مؤقتاً'}
                            </button>

                            <button
                              onClick={() => handleDeletePage(page.id)}
                              className="text-slate-650 hover:text-rose-400 p-1 rounded"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Website Creator Hub & API Specs (Right-Col) */}
              <div className="lg:col-span-5 space-y-6">
                
                {/* Website Programming Request form */}
                <div className="bg-[#0a0515] border border-slate-850 rounded-3xl p-5 shadow-xl space-y-4">
                  <h3 className="font-serif font-black text-purple-400 text-xs sm:text-sm flex items-center gap-1.5 border-b border-slate-900 pb-2">
                    <Globe className="w-4 h-4 text-purple-500" />
                    حجز خوادم وبرمجة مواقع مخصصة (SaaS Core)
                  </h3>

                  <form onSubmit={handleCreateWebsite} className="space-y-4">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-400 mb-1">اسم النطاق المطلوب حجزه وبرمجته:</label>
                      <input
                        type="text"
                        required
                        value={reqDomain}
                        onChange={(e) => setReqDomain(e.target.value)}
                        placeholder="example-bookstore.com"
                        className="w-full px-3 py-2 bg-slate-950 border border-slate-850 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-purple-500 focus:bg-slate-900 font-mono"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-400 mb-1">القالب الأساسي المختار وميزات البرمجة:</label>
                      <select
                        value={reqTemplate}
                        onChange={(e) => setReqTemplate(e.target.value)}
                        className="w-full px-3 py-2 bg-slate-950 border border-slate-850 rounded-xl text-xs text-slate-200 focus:outline-none focus:bg-slate-900 font-bold"
                      >
                        <option value="سوق تجاري متكامل للكتب">سوق تجاري متكامل للكتب ورقي ورقمي 📚</option>
                        <option value="منصة استماع وبث صوتي">منصة استماع وبث صوتي (بودكاست) 🎙️</option>
                        <option value="بوابة مدونة أدبية ومقالات">بوابة مدونة أدبية ومقالات ومؤلفات ✍️</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-400 mb-1">مواصفات الاستضافة وقواعد البيانات:</label>
                      <select
                        value={reqHosting}
                        onChange={(e) => setReqHosting(e.target.value)}
                        className="w-full px-3 py-2 bg-slate-950 border border-slate-850 rounded-xl text-xs text-slate-200 focus:outline-none focus:bg-slate-900 font-bold"
                      >
                        <option value="خوادم سحابية مجهزة للبيع (SaaS VPS)">خوادم سحابية مجهزة للبيع (SaaS VPS)</option>
                        <option value="استضافة مشتركة اقتصادية">استضافة مشتركة اقتصادية (Shared Host)</option>
                        <option value="خوادم مخصصة ذات جودة فائقة">خوادم مخصصة ذات جودة فائقة (Dedicated Node)</option>
                      </select>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-2.5 bg-purple-600 hover:bg-purple-700 text-white text-xs font-black rounded-xl transition cursor-pointer flex items-center justify-center gap-1.5 shadow-md"
                    >
                      <Zap className="w-4 h-4 text-amber-400" />
                      إرسال أمر بناء الموقع واستصلاح السيرفر 🖥️
                    </button>
                  </form>
                </div>

                {/* Generated websites log */}
                <div className="bg-[#0a0515] border border-slate-850 rounded-3xl p-5 shadow-xl space-y-3">
                  <span className="text-[10px] text-purple-400 font-black block uppercase tracking-wider">Websites Setup Logs ({createdWebsitesLogs.length})</span>
                  
                  <div className="space-y-2 max-h-44 overflow-y-auto scrollbar-thin">
                    {createdWebsitesLogs.map((log) => (
                      <div key={log.id} className="p-3 bg-slate-950 border border-slate-900 rounded-xl flex justify-between items-center text-[10.5px]">
                        <div>
                          <span className="font-mono font-bold text-slate-200 block">{log.domain}</span>
                          <span className="text-[9.5px] text-slate-500 block mt-0.5">{log.template}</span>
                        </div>
                        <span className="text-slate-400 font-mono">{log.date}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* PILLAR 4: BOOK MARKET ADS (سوق كتاب إعلانات والترويج الاحترافي) */}
          {/* ======================================================== */}
          {activePillar === 'ads' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-right" dir="rtl">
              
              {/* Campaign Creation & Progress Stats Graphs (Left-Col) */}
              <div className="lg:col-span-8 space-y-6">
                
                {/* Precise Campaign Fields */}
                <div className="bg-[#07070a] border border-yellow-500/15 rounded-3xl p-5 md:p-6 shadow-2xl space-y-4 relative overflow-hidden">
                  <div className="absolute right-0 top-0 w-36 h-36 bg-amber-500/5 rounded-full blur-2xl pointer-events-none" />
                  
                  <div className="flex justify-between items-center border-b border-slate-900 pb-2.5">
                    <h3 className="font-serif font-black text-amber-400 text-sm flex items-center gap-2">
                      <Megaphone className="w-4.5 h-4.5 text-amber-500" />
                      بوابة الإعلان الدقيق ونشر الترويج الاحترافي (Add Ad Campaign Fields)
                    </h3>
                    <span className="text-[10px] text-amber-500 bg-amber-500/10 px-2.5 py-0.5 rounded-full font-bold">بوابة المعلن 📢</span>
                  </div>

                  <p className="text-xs text-slate-400 leading-relaxed">
                    يختص "سوق كتاب إعلانات" بترويج المنتجات والكتب ودور النشر بدقة واحترافية متناهية للوصول للمهتمين بالثقافة والأدب العربي والترجمة التقنية.
                  </p>

                  <form onSubmit={handleAddCampaign} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-400 mb-1">اسم الحملة الإعلانية:</label>
                        <input
                          type="text"
                          required
                          value={adName}
                          onChange={(e) => setAdName(e.target.value)}
                          placeholder="مثال: ترويج ديوان المعري للباحثين"
                          className="w-full px-3 py-2 bg-slate-950 border border-slate-900 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-amber-500 focus:bg-slate-900 placeholder:text-slate-700"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-slate-400 mb-1">نوع الاستهداف والمنصة:</label>
                        <select
                          value={adType}
                          onChange={(e) => setAdType(e.target.value as any)}
                          className="w-full px-3 py-2 bg-slate-950 border border-slate-900 rounded-xl text-xs text-slate-200 focus:outline-none focus:bg-slate-900 font-bold"
                        >
                          <option value="precision_search">إعلانات البحث الدقيق (Google Ads) 🎯</option>
                          <option value="social_media">شبكات التواصل الاجتماعي (Meta & X) 👥</option>
                          <option value="email_blast">بريد إلكتروني لنشرة بلس السنوية ✉️</option>
                          <option value="shaheen_broadcast_sponsorship">رعاية برنامج بث شاهين المباشر 🎙️</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-400 mb-1">الميزانية الإجمالية المخصصة (SAR):</label>
                        <input
                          type="number"
                          required
                          min="100"
                          value={adBudget}
                          onChange={(e) => setAdBudget(Number(e.target.value))}
                          className="w-full px-3 py-2 bg-slate-950 border border-slate-900 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-amber-500 focus:bg-slate-900 font-mono font-bold"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-slate-400 mb-1">الوصول التقديري المستهدف (شخص):</label>
                        <input
                          type="number"
                          required
                          min="1000"
                          value={adReach}
                          onChange={(e) => setAdReach(Number(e.target.value))}
                          className="w-full px-3 py-2 bg-slate-950 border border-slate-900 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-amber-500 focus:bg-slate-900 font-mono font-bold"
                        />
                      </div>
                    </div>

                    <div className="flex justify-end">
                      <button
                        type="submit"
                        className="px-5 py-2.5 bg-gradient-to-r from-amber-600 to-yellow-500 hover:from-amber-700 hover:to-yellow-600 text-slate-950 text-xs font-black rounded-xl transition cursor-pointer flex items-center gap-1.5 shadow-lg shadow-amber-500/10"
                      >
                        <Megaphone className="w-4 h-4" />
                        إطلاق وجدولة الحملة الإعلانية فوراً 🚀
                      </button>
                    </div>
                  </form>
                </div>

                {/* GRAPH PROGRESS CHANNELS (Graphs for Progress) */}
                <div className="bg-[#07070a] border border-slate-900 rounded-3xl p-5 shadow-xl space-y-5">
                  <div className="flex justify-between items-center border-b border-slate-900 pb-2">
                    <h4 className="font-serif font-black text-slate-100 text-xs sm:text-sm flex items-center gap-1.5">
                      <BarChart3 className="w-4 h-4 text-amber-500" />
                      إحصائيات ومنحنيات تقدم أداء الحملات النشطة (Graphs for Progress)
                    </h4>
                    <span className="text-[10px] text-slate-500 font-mono font-bold">محدث فورياً</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
                    
                    {/* SVG Progress Graph Plot (Visual progress curve) */}
                    <div className="md:col-span-7 bg-slate-950 border border-slate-900 rounded-2xl p-4 space-y-3">
                      <span className="text-[10.5px] font-bold text-slate-400 block text-right">مخطط تفاعل النقرات الأسبوعي وسرعة التحويل:</span>
                      
                      {/* Interactive Graph Box */}
                      <div className="h-40 w-full relative pt-2">
                        {/* Custom SVG line representing Conversion Curves */}
                        <svg className="w-full h-full stroke-amber-500 fill-none" viewBox="0 0 400 150">
                          <defs>
                            <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.15" />
                              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
                            </linearGradient>
                          </defs>
                          
                          {/* Grid Lines */}
                          <line x1="0" y1="30" x2="400" y2="30" stroke="#111" strokeDasharray="4 4" />
                          <line x1="0" y1="75" x2="400" y2="75" stroke="#111" strokeDasharray="4 4" />
                          <line x1="0" y1="120" x2="400" y2="120" stroke="#111" strokeDasharray="4 4" />

                          {/* Shaded Area */}
                          <path d="M 0 140 L 40 120 L 100 85 L 160 110 L 220 50 L 300 70 L 360 20 L 400 15 L 400 150 L 0 150 Z" fill="url(#chartGrad)" />

                          {/* Curves */}
                          <path 
                            d="M 0 140 Q 40 120 100 85 T 160 110 T 220 50 T 300 70 T 360 20 T 400 15" 
                            strokeWidth="3.5" 
                            strokeLinecap="round"
                            className="stroke-amber-500 drop-shadow-[0_0_8px_rgba(245,158,11,0.4)]"
                          />

                          {/* Interactive markers */}
                          <circle cx="220" cy="50" r="5" fill="#f59e0b" className="animate-pulse" />
                          <circle cx="360" cy="20" r="5" fill="#f59e0b" className="animate-pulse" />
                        </svg>

                        <div className="absolute top-2 left-2 bg-slate-900 border border-slate-800 px-2 py-0.5 rounded text-[9px] font-mono text-amber-400 font-bold">
                          الذروة: +14,200 نقرة
                        </div>
                      </div>

                      <div className="flex justify-between items-center text-[10px] text-slate-500 font-mono">
                        <span>السبت</span>
                        <span>الأحد</span>
                        <span>الإثنين</span>
                        <span>الثلاثاء</span>
                        <span>الأربعاء</span>
                        <span>الخميس</span>
                        <span>الجمعة</span>
                      </div>
                    </div>

                    {/* Progress Stats Summary meters */}
                    <div className="md:col-span-5 space-y-4">
                      
                      {/* Metric 1 */}
                      <div className="bg-slate-950 p-3 rounded-2xl border border-slate-900 text-right">
                        <span className="text-[10px] text-slate-400 block">إجمالي الوصول الفعلي للحملات:</span>
                        <span className="text-xl font-mono font-black text-slate-100">{totalCampaignReach.toLocaleString()} شخص</span>
                        <div className="w-full bg-slate-900 h-1.5 rounded-full mt-2 overflow-hidden border border-slate-850">
                          <div className="h-full bg-amber-500 rounded-full" style={{ width: '72%' }} />
                        </div>
                      </div>

                      {/* Metric 2 */}
                      <div className="bg-slate-950 p-3 rounded-2xl border border-slate-900 text-right">
                        <span className="text-[10px] text-slate-400 block">إجمالي نقرات الإعلان المسجلة:</span>
                        <span className="text-xl font-mono font-black text-amber-400">{totalClicks.toLocaleString()} نقرة</span>
                        <div className="w-full bg-slate-900 h-1.5 rounded-full mt-2 overflow-hidden border border-slate-850">
                          <div className="h-full bg-yellow-400 rounded-full" style={{ width: '64%' }} />
                        </div>
                      </div>

                      {/* Metric 3 */}
                      <div className="bg-slate-950 p-3 rounded-2xl border border-slate-900 text-right">
                        <span className="text-[10px] text-slate-400 block">متوسط معدل التحويل والمبيعات (CVR):</span>
                        <span className="text-xl font-mono font-black text-emerald-400">{avgConversionRate}% ناتج</span>
                      </div>

                    </div>

                  </div>
                </div>

              </div>

              {/* Active Campaigns Management List (Right-Col) */}
              <div className="lg:col-span-4 space-y-6">
                
                {/* Email Dispatcher Utility */}
                <div className="bg-[#07070a] border border-yellow-500/15 rounded-3xl p-5 shadow-xl space-y-4">
                  <h3 className="font-serif font-black text-amber-400 text-xs sm:text-sm flex items-center gap-1.5">
                    <Mail className="w-4 h-4 text-amber-500" />
                    مرسل النشرات البريدية الاحترافي (Email Dispatcher)
                  </h3>

                  <p className="text-[11px] text-slate-400 leading-relaxed">
                    أرسل ترويجات مخصصة وحملات ترويجية لقاعدة بيانات دور النشر والباحثين المسجلين فورياً:
                  </p>

                  <div className="bg-slate-950 p-4 rounded-2xl border border-slate-900 space-y-3">
                    <div className="flex justify-between items-center text-[10px]">
                      <span className="text-slate-400">حالة الإرسال البريدي:</span>
                      <span className={`font-bold uppercase ${
                        dispatchStatus === 'completed' ? 'text-emerald-400' :
                        dispatchStatus === 'running' ? 'text-amber-400' : 'text-slate-500'
                      }`}>
                        {dispatchStatus === 'completed' ? 'اكتمل الإرسال ✉️' :
                         dispatchStatus === 'running' ? 'قيد التدفق...' : 'في الانتظار'}
                      </span>
                    </div>

                    {/* Progress dispatch bar */}
                    <div className="w-full bg-slate-900 h-2.5 rounded-full overflow-hidden border border-slate-850 relative">
                      <div 
                        className="h-full bg-gradient-to-r from-amber-500 to-yellow-400 rounded-full transition-all duration-300"
                        style={{ width: `${dispatchProgress}%` }}
                      />
                    </div>

                    <div className="flex justify-between items-center text-[9.5px] text-slate-500">
                      <span>0%</span>
                      <span>{dispatchProgress}% مرسل</span>
                      <span>100%</span>
                    </div>

                    <button
                      onClick={startEmailDispatch}
                      disabled={isDispatching}
                      className="w-full py-2 bg-amber-600 hover:bg-amber-700 disabled:bg-slate-900 disabled:text-slate-500 text-slate-950 text-xs font-black rounded-xl transition cursor-pointer"
                    >
                      {isDispatching ? 'جاري الإرسال الآن...' : 'بدء التدفق البريدي الاحترافي ✉️'}
                    </button>
                  </div>
                </div>

                {/* Campaigns List */}
                <div className="bg-[#07070a] border border-slate-900 rounded-3xl p-5 shadow-xl space-y-4">
                  <h3 className="text-xs font-black text-slate-400 font-mono uppercase tracking-wider">
                    Active Ad Campaigns ({campaigns.length})
                  </h3>

                  <div className="space-y-3.5 max-h-80 overflow-y-auto scrollbar-thin">
                    {campaigns.map((camp) => (
                      <div key={camp.id} className="bg-slate-950 border border-slate-900 rounded-2xl p-4 space-y-3">
                        <div className="flex justify-between items-start gap-1">
                          <span className="text-xs font-black text-slate-200 block leading-tight">{camp.campaignName}</span>
                          <button
                            onClick={() => handleDeleteCampaign(camp.id)}
                            className="text-slate-700 hover:text-rose-400 p-0.5"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="flex justify-between items-center text-[10px]">
                          <span className="text-slate-400">الميزانية: <span className="font-mono text-amber-400 font-bold">{camp.budget.toLocaleString()} SAR</span></span>
                          <span className="text-[10px] text-slate-400">النوع: <span className="text-slate-300 font-bold">{camp.type}</span></span>
                        </div>

                        {/* Progress meter */}
                        <div className="space-y-1 pt-1.5 border-t border-slate-900/60">
                          <div className="flex justify-between items-center text-[9px] text-slate-500">
                            <span>نسبة تقدم الإعلان:</span>
                            <span>{camp.progressPercentage}%</span>
                          </div>
                          <div className="w-full bg-slate-900 h-1 rounded-full overflow-hidden">
                            <div className="h-full bg-amber-500" style={{ width: `${camp.progressPercentage}%` }} />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          )}

        </motion.div>
      </AnimatePresence>

      <div className="pt-6 border-t border-slate-900/60 flex justify-center">
        <CopyrightBadge lang={lang} />
      </div>

    </div>
  );
}
