import React, { useState, useEffect } from 'react';
import { 
  DollarSign, 
  TrendingUp, 
  CheckCircle, 
  Award, 
  Terminal, 
  Sliders, 
  ShieldCheck, 
  BookOpen, 
  Sparkles, 
  Plus, 
  Trash2, 
  Play, 
  Send, 
  Share2, 
  Compass, 
  Briefcase, 
  Layers, 
  Activity, 
  Code, 
  Cpu, 
  Database, 
  Key, 
  FileText,
  User,
  Building,
  Mail,
  HelpCircle,
  Copy,
  ChevronRight,
  Zap,
  Globe
} from 'lucide-react';
import { motion } from 'motion/react';
import CopyrightBadge from './CopyrightBadge';

interface SaaSInvestmentPortalProps {
  lang?: 'ar' | 'tr';
}

// Interfaces for our stateful elements
interface AcquisitionBid {
  id: string;
  buyerName: string;
  companyName: string;
  email: string;
  bidAmount: number;
  proposalText: string;
  date: string;
  status: 'pending' | 'reviewed' | 'accepted' | 'rejected';
}

interface LiteraryProject {
  id: string;
  title: string;
  targetMarket: string;
  budget: number;
  progress: number; // percentage computed dynamically from milestones
  status: 'planning' | 'in-progress' | 'completed';
  milestones: { id: string; text: string; completed: boolean }[];
}

export default function SaaSInvestmentPortal({ lang = 'ar' }: SaaSInvestmentPortalProps) {
  const [activeSubTab, setActiveSubTab] = useState<'acquisition' | 'tech_sooq' | 'projects' | 'docs'>('acquisition');

  // --- 1. Acquisition State (Bids / Offers) ---
  const [bids, setBids] = useState<AcquisitionBid[]>(() => {
    const saved = localStorage.getItem('adeebtech_acquisition_bids');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return [
      {
        id: 'bid-1',
        buyerName: 'شركة النشر الرقمي العربية',
        companyName: 'Arabian Digital Ventures',
        email: 'ventures@arabianpublish.com',
        bidAmount: 450000,
        proposalText: 'نحن مهتمون جداً بالاستحواذ على الكود المصدري للمنصة ودمجها مع شبكة التوزيع السحابي الخاصة بنا في الرياض ودبي. نظام المنام عروضياً فريد ومبتكر للغاية.',
        date: '2026-07-20',
        status: 'pending'
      },
      {
        id: 'bid-2',
        buyerName: 'د. خالد اليحيى',
        companyName: 'منصة قوافي للاستثمار الأدبي',
        email: 'khaled@qawafi-invest.sa',
        bidAmount: 520000,
        proposalText: 'عرض شراء كامل مع ترخيص حقوق الملكية الفكرية. نعتزم تحويل التطبيق إلى نموذج اشتراك شهري (SaaS) يستهدف دور النشر والمؤلفين المستقلين في الوطن العربي.',
        date: '2026-07-21',
        status: 'reviewed'
      }
    ];
  });

  // --- 2. Literary Projects State ---
  const [projects, setProjects] = useState<LiteraryProject[]>(() => {
    const saved = localStorage.getItem('adeebtech_literary_projects');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return [
      {
        id: 'proj-1',
        title: 'مشروع رقمنة وتوزيع الطبعة الفاخرة لديوان المتنبي عروضياً',
        targetMarket: 'المملكة العربية السعودية ومصر',
        budget: 120000,
        progress: 60,
        status: 'in-progress',
        milestones: [
          { id: 'm1-1', text: 'مراجعة وتدقيق بحور الشعر الأربعة الكبرى وتنسيق الشطور', completed: true },
          { id: 'm1-2', text: 'ربط المحتوى الأدبي ببوابة مبيعات سوق الكتاب التكنولوجي', completed: true },
          { id: 'm1-3', text: 'إطلاق النسخة الإلكترونية الرقمية المشفرة (ePub)', completed: true },
          { id: 'm1-4', text: 'تفعيل طباعة النسخ المجلدة الفاخرة بالجلود الطبيعية', completed: false },
          { id: 'm1-5', text: 'توزيع شحنات المطبوعات على منافذ البيع بالرياض وجدة', completed: false }
        ]
      },
      {
        id: 'proj-2',
        title: 'إنشاء بوابة الربط والترخيص البرمجي (SaaS Publisher API)',
        targetMarket: 'الشرق الأوسط ودور النشر التركية',
        budget: 85000,
        progress: 25,
        status: 'planning',
        milestones: [
          { id: 'm2-1', text: 'تطوير مولد رخص التفعيل والرموز المشفرة (API Licenses)', completed: true },
          { id: 'm2-2', text: 'توفير التوثيق البرمجي الكامل وطريقة الدمج في المتاجر الأخرى', completed: false },
          { id: 'm2-3', text: 'تفعيل نظام احتساب العمولات السحابية ومتابعة المبيعات فورياً', completed: false },
          { id: 'm2-4', text: 'اختبار خوادم التدفق العروضي للأبيات الشعرية', completed: false }
        ]
      }
    ];
  });

  // --- 3. Valuation Calculator Input States ---
  const [monthlyUsers, setMonthlyUsers] = useState<number>(4500);
  const [monthlySales, setMonthlySales] = useState<number>(38000);
  const [codeQuality, setCodeQuality] = useState<number>(92);
  const [includeDomain, setIncludeDomain] = useState<boolean>(true);
  const [includeCopyright, setIncludeCopyright] = useState<boolean>(true);
  const [includeDatabase, setIncludeDatabase] = useState<boolean>(false);

  // --- 4. Submit Bid Form States ---
  const [buyerName, setBuyerName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');
  const [bidAmount, setBidAmount] = useState<number>(150000);
  const [proposalText, setProposalText] = useState('');

  // --- 5. New Project Form States ---
  const [newProjTitle, setNewProjTitle] = useState('');
  const [newProjMarket, setNewProjMarket] = useState('');
  const [newProjBudget, setNewProjBudget] = useState<number>(30000);
  const [newProjMilestoneTexts, setNewProjMilestoneTexts] = useState<string>('مرحلة التخطيط والتحليل الأدبي\nمرحلة إدخال البيانات والتنسيق العروضي\nمرحلة إطلاق المبيعات بسوق الكتاب السحابي');

  // --- 6. Digital licensing tool State ---
  const [generatedLicense, setGeneratedLicense] = useState<string>('');
  const [licensee, setLicensee] = useState<string>('');
  const [licenseType, setLicenseType] = useState<'standard' | 'enterprise'>('standard');
  const [licenseLogs, setLicenseLogs] = useState<{ id: string; licensee: string; key: string; date: string }[]>([]);

  // Persistent Savings
  useEffect(() => {
    localStorage.setItem('adeebtech_acquisition_bids', JSON.stringify(bids));
  }, [bids]);

  useEffect(() => {
    localStorage.setItem('adeebtech_literary_projects', JSON.stringify(projects));
  }, [projects]);

  // Calculate live valuation
  const calculateValuation = () => {
    let base = monthlyUsers * 12 * 3.5; // multiplier for users
    base += monthlySales * 12 * 2.8;    // multiplier for sales
    base = base * (codeQuality / 100);  // quality score adjustment
    
    if (includeDomain) base += 45000;
    if (includeCopyright) base += 75000;
    if (includeDatabase) base += 35000;

    return {
      sar: Math.round(base),
      usd: Math.round(base / 3.75)
    };
  };

  const currentValuation = calculateValuation();

  // Handlers
  const handleAddBid = (e: React.FormEvent) => {
    e.preventDefault();
    if (!buyerName || !email) return;

    const newBid: AcquisitionBid = {
      id: 'bid-' + Math.random().toString(36).substring(2, 9),
      buyerName,
      companyName: companyName || 'مستثمر مستقل',
      email,
      bidAmount,
      proposalText: proposalText || 'مهتمون بالاستحواذ على منصة سوق الكتاب والديوان السحابي.',
      date: new Date().toISOString().split('T')[0],
      status: 'pending'
    };

    setBids([newBid, ...bids]);
    // Clear form
    setBuyerName('');
    setCompanyName('');
    setEmail('');
    setProposalText('');
    alert(lang === 'ar' ? 'تم تسجيل عرض الشراء بنجاح! سيظهر العرض فوراً في لوحة تحكم عروض المستثمرين بالأسفل لتقييمه.' : 'Teklifiniz başarıyla kaydedildi!');
  };

  const handleUpdateBidStatus = (id: string, newStatus: 'reviewed' | 'accepted' | 'rejected') => {
    setBids(bids.map(b => b.id === id ? { ...b, status: newStatus } : b));
  };

  const handleDeleteBid = (id: string) => {
    setBids(bids.filter(b => b.id !== id));
  };

  // Toggle Project Milestones
  const handleToggleMilestone = (projId: string, milestoneId: string) => {
    setProjects(projects.map(p => {
      if (p.id === projId) {
        const updatedMilestones = p.milestones.map(m => m.id === milestoneId ? { ...m, completed: !m.completed } : m);
        const completedCount = updatedMilestones.filter(m => m.completed).length;
        const progressPercent = Math.round((completedCount / updatedMilestones.length) * 100);
        
        return {
          ...p,
          milestones: updatedMilestones,
          progress: progressPercent,
          status: progressPercent === 100 ? 'completed' : progressPercent > 0 ? 'in-progress' : 'planning'
        };
      }
      return p;
    }));
  };

  // Create Project
  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProjTitle.trim()) return;

    const msLines = newProjMilestoneTexts.split('\n').filter(line => line.trim() !== '');
    const createdMilestones = msLines.map((line, idx) => ({
      id: `m-${Date.now()}-${idx}`,
      text: line.trim(),
      completed: false
    }));

    const newProj: LiteraryProject = {
      id: 'proj-' + Math.random().toString(36).substring(2, 9),
      title: newProjTitle,
      targetMarket: newProjMarket || 'سوق الكتاب العام',
      budget: newProjBudget,
      progress: 0,
      status: 'planning',
      milestones: createdMilestones
    };

    setProjects([...projects, newProj]);
    setNewProjTitle('');
    setNewProjMarket('');
    setNewProjBudget(50000);
    setNewProjMilestoneTexts('مرحلة التخطيط والتحليل الأدبي\nمرحلة إدخال البيانات والتنسيق العروضي\nمرحلة إطلاق المبيعات بسوق الكتاب السحابي');
    alert(lang === 'ar' ? 'تم إنشاء المشروع الأدبي وإضافته لعجلة إدارة المشاريع!' : 'Proje başarıyla oluşturuldu!');
  };

  const handleDeleteProject = (id: string) => {
    setProjects(projects.filter(p => p.id !== id));
  };

  // Digital License Tool
  const handleGenerateLicense = (e: React.FormEvent) => {
    e.preventDefault();
    if (!licensee.trim()) return;

    const randomKey = 'ADE-' + Math.random().toString(36).substring(2, 6).toUpperCase() + '-' + Math.random().toString(36).substring(2, 6).toUpperCase() + '-' + Math.random().toString(36).substring(2, 6).toUpperCase();
    setGeneratedLicense(randomKey);

    const log = {
      id: 'log-' + Math.random().toString(36).substring(2, 9),
      licensee,
      key: randomKey,
      date: new Date().toLocaleString()
    };
    setLicenseLogs([log, ...licenseLogs]);
  };

  const [showSaasGuide, setShowSaasGuide] = useState(false);

  return (
    <div className="space-y-6" id="saas-investment-portal-root">
      
      {/* Brand Header Banner */}
      <div className="bg-gradient-to-br from-[#1e1b4b] via-[#0f172a] to-[#111827] border border-slate-800 rounded-3xl p-6 md:p-8 relative overflow-hidden shadow-2xl">
        <div className="absolute right-0 top-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute left-0 bottom-0 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl text-right" dir="rtl">
            <div className="inline-flex items-center gap-1.5 bg-amber-500/15 text-amber-400 border border-amber-500/25 px-3 py-1 rounded-full text-[10px] font-mono font-bold tracking-widest uppercase">
              <Zap className="w-3.5 h-3.5 animate-pulse text-amber-400" />
              <span>{lang === 'ar' ? 'بوابة استثمار وتوسيع المنصة SaaS' : 'SaaS YATIRIM PORTALI'}</span>
            </div>
            <h2 className="text-xl sm:text-3xl font-serif font-black text-slate-100 tracking-tight">
              {lang === 'ar' ? 'بوابة الاستثمار والتشغيل وبناء المشاريع 📈' : 'SaaS Yatırım ve Ölçeklendirme Portalı'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-medium">
              {lang === 'ar' 
                ? 'المنصة مجهزة بالكامل تقنياً وقابلة للاستحواذ والبيع التجاري. هنا يمكنك تقدير القيمة السوقية للمنصة، تقديم عروض شراء حقيقية، تتبع مشاريع الكتب الرقمية المفتوحة، وتوليد رخص البث البرمجي!'
                : 'Yatırımcılar için platform değerlemesi, lisans anahtarı üretimi ve satın alma teklifleri yönetim paneli.'}
            </p>
          </div>
          
          <div className="flex flex-col items-center gap-3 shrink-0">
            <div className="bg-slate-950/80 border border-slate-800 p-4.5 rounded-2xl flex flex-col items-center justify-center text-center shadow-lg w-full md:w-56">
              <span className="text-[10px] text-slate-500 font-bold mb-1 uppercase tracking-wider block">
                {lang === 'ar' ? 'القيمة التقديرية للمنصة' : 'ESTIMATED VALUATION'}
              </span>
              <span className="text-2xl font-serif font-black text-amber-400 font-mono">
                {currentValuation.sar.toLocaleString()} <span className="text-xs text-slate-400 font-serif">SAR</span>
              </span>
              <span className="text-[11px] text-slate-500 font-mono mt-1">
                ≈ ${currentValuation.usd.toLocaleString()} USD
              </span>
            </div>

            <button
              onClick={() => setShowSaasGuide(!showSaasGuide)}
              className="w-full px-3.5 py-2 bg-amber-900/50 hover:bg-amber-900 border border-amber-700/50 text-amber-200 rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 cursor-pointer shrink-0"
            >
              <TrendingUp className="w-4 h-4 text-amber-400" />
              <span>{showSaasGuide ? (lang === 'ar' ? 'إغلاق الشروحات' : 'Kılavuzu Kapat') : (lang === 'ar' ? 'دليل الاستثمار والتوسع 💡' : 'Yatırım Kılavuzu 💡')}</span>
            </button>
          </div>
        </div>

        {/* Tab Selection */}
        <div className="flex flex-wrap gap-1.5 mt-8 border-t border-slate-850 pt-5 justify-center md:justify-start" dir="rtl">
          <button
            onClick={() => setActiveSubTab('acquisition')}
            className={`px-4.5 py-2.5 rounded-xl text-xs font-black transition cursor-pointer flex items-center gap-1.5 border ${
              activeSubTab === 'acquisition' 
                ? 'bg-amber-600 text-white border-amber-600 shadow-lg shadow-amber-600/10' 
                : 'bg-slate-950/60 text-slate-400 border-slate-850 hover:bg-slate-900/60 hover:text-slate-200'
            }`}
          >
            <Briefcase className="w-3.5 h-3.5 shrink-0" />
            <span>بوابة الاستحواذ والبيع والتقييم 🏢</span>
          </button>

          <button
            onClick={() => setActiveSubTab('tech_sooq')}
            className={`px-4.5 py-2.5 rounded-xl text-xs font-black transition cursor-pointer flex items-center gap-1.5 border ${
              activeSubTab === 'tech_sooq' 
                ? 'bg-amber-600 text-white border-amber-600 shadow-lg shadow-amber-600/10' 
                : 'bg-slate-950/60 text-slate-400 border-slate-850 hover:bg-slate-900/60 hover:text-slate-200'
            }`}
          >
            <Cpu className="w-3.5 h-3.5 shrink-0" />
            <span>سوق الكتاب التكنولوجي والترخيص ⚡</span>
          </button>

          <button
            onClick={() => setActiveSubTab('projects')}
            className={`px-4.5 py-2.5 rounded-xl text-xs font-black transition cursor-pointer flex items-center gap-1.5 border ${
              activeSubTab === 'projects' 
                ? 'bg-amber-600 text-white border-amber-600 shadow-lg shadow-amber-600/10' 
                : 'bg-slate-950/60 text-slate-400 border-slate-850 hover:bg-slate-900/60 hover:text-slate-200'
            }`}
          >
            <Layers className="w-3.5 h-3.5 shrink-0" />
            <span>إدارة المشاريع والمراحل 🗺️</span>
          </button>

          <button
            onClick={() => setActiveSubTab('docs')}
            className={`px-4.5 py-2.5 rounded-xl text-xs font-black transition cursor-pointer flex items-center gap-1.5 border ${
              activeSubTab === 'docs' 
                ? 'bg-amber-600 text-white border-amber-600 shadow-lg shadow-amber-600/10' 
                : 'bg-slate-950/60 text-slate-400 border-slate-850 hover:bg-slate-900/60 hover:text-slate-200'
            }`}
          >
            <FileText className="w-3.5 h-3.5 shrink-0" />
            <span>الشروحات التقنية والملخص 📚</span>
          </button>
        </div>
      </div>

      {/* Explanatory Guide Card */}
      {showSaasGuide && (
        <div className="bg-indigo-950/40 border border-indigo-800/60 rounded-2xl p-5 text-slate-200 space-y-3 shadow-md text-xs">
          <div className="flex items-center justify-between font-bold border-b border-indigo-800/40 pb-2">
            <span className="text-amber-300 font-serif text-sm flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-400" />
              تسهيلات وخطوات الفرص الاستثمارية وتراخيص SaaS:
            </span>
            <span className="text-[10px] bg-indigo-900/80 px-2 py-0.5 rounded text-indigo-300 font-mono">Investment Guide</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="bg-slate-900/60 p-3 rounded-xl border border-indigo-900/40 space-y-1">
              <span className="font-bold text-amber-400 block font-serif">1. حاسبة التقويم المالي والـ ARR</span>
              <p className="text-slate-300 leading-normal text-[11px]">
                احسب الإيرادات السنوية المكررة المتوقعة بناءً على الاشتراكات السحابية النشطة ومبيعات سوق الكتاب.
              </p>
            </div>
            <div className="bg-slate-900/60 p-3 rounded-xl border border-indigo-900/40 space-y-1">
              <span className="font-bold text-emerald-400 block font-serif">2. مولد مفاتيح التراخيص الرقمية</span>
              <p className="text-slate-300 leading-normal text-[11px]">
                أصدر مفاتيح تراخيص رقمية معتمدة للجامعات والمؤسسات الأدبية مع سجل توثيق عمليات التفعيل.
              </p>
            </div>
            <div className="bg-slate-900/60 p-3 rounded-xl border border-indigo-900/40 space-y-1">
              <span className="font-bold text-sky-400 block font-serif">3. تقديم ومراجعة عروض الاستحواذ</span>
              <p className="text-slate-300 leading-normal text-[11px]">
                أداة مخصصة لاستقبال المزايدات وعروض الشراء والاندماج الاستثماري مع التحكم بحالة كل عرض.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB CONTENT 1: ACQUISITION PORTAL */}
      {activeSubTab === 'acquisition' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-right" dir="rtl">
          
          {/* Left Panel: Valuation Tool & Acquisition Form */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Live Valuation Tool */}
            <div className="bg-[#0c1220] border border-slate-800 rounded-3xl p-5 md:p-6 shadow-xl space-y-5">
              <div className="border-b border-slate-850 pb-2 flex justify-between items-center">
                <h3 className="font-serif font-black text-slate-100 text-sm flex items-center gap-1.5 text-amber-400">
                  <Sliders className="w-4 h-4" />
                  مخطط تقدير قيمة الصفقة والاستثمار الرقمي
                </h3>
                <span className="text-[10px] text-amber-500 bg-amber-500/10 border border-amber-500/20 px-2.5 py-0.5 rounded-full font-bold">تفاعلي 🎛️</span>
              </div>

              <p className="text-xs text-slate-400 leading-relaxed">
                اضبط المؤشرات التالية بناءً على نمو المنصة لتقدير القيمة العادلة للأصول التقنية ونظم البيانات في سوق الكتب الأدبية السحابية:
              </p>

              <div className="space-y-4">
                {/* Sliders 1 */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-slate-300">معدل الزوار والمستخدمين النشطين شهرياً:</span>
                    <span className="font-mono text-amber-400 font-black">{monthlyUsers.toLocaleString()} زائر</span>
                  </div>
                  <input
                    type="range"
                    min="500"
                    max="50000"
                    step="500"
                    value={monthlyUsers}
                    onChange={(e) => setMonthlyUsers(Number(e.target.value))}
                    className="w-full h-1 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-amber-500"
                  />
                </div>

                {/* Sliders 2 */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-slate-300">مبيعات الكتب السنوية المقدرة بسوق الكتاب:</span>
                    <span className="font-mono text-amber-400 font-black">{monthlySales.toLocaleString()} ريال</span>
                  </div>
                  <input
                    type="range"
                    min="1000"
                    max="150000"
                    step="1000"
                    value={monthlySales}
                    onChange={(e) => setMonthlySales(Number(e.target.value))}
                    className="w-full h-1 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-amber-500"
                  />
                </div>

                {/* Sliders 3 */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-slate-300">مقياس جاهزية ونظافة الكود المصدري (Linter %):</span>
                    <span className="font-mono text-emerald-400 font-black">{codeQuality}% جودة</span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="100"
                    step="1"
                    value={codeQuality}
                    onChange={(e) => setCodeQuality(Number(e.target.value))}
                    className="w-full h-1 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                  />
                </div>

                {/* Additional assets switches */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 pt-2">
                  <button
                    type="button"
                    onClick={() => setIncludeDomain(!includeDomain)}
                    className={`p-3 rounded-xl border text-xs font-bold transition flex flex-col items-center justify-center text-center gap-1 cursor-pointer ${
                      includeDomain 
                        ? 'bg-amber-500/10 border-amber-500/30 text-amber-400' 
                        : 'bg-slate-950/40 border-slate-900 text-slate-500'
                    }`}
                  >
                    <span>اسم النطاق الفاخر 🌐</span>
                    <span className="text-[10px] text-slate-400">+45,000 ريال</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setIncludeCopyright(!includeCopyright)}
                    className={`p-3 rounded-xl border text-xs font-bold transition flex flex-col items-center justify-center text-center gap-1 cursor-pointer ${
                      includeCopyright 
                        ? 'bg-amber-500/10 border-amber-500/30 text-amber-400' 
                        : 'bg-slate-950/40 border-slate-900 text-slate-500'
                    }`}
                  >
                    <span>الملكية الأدبية لدار النشر 📜</span>
                    <span className="text-[10px] text-slate-400">+75,000 ريال</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setIncludeDatabase(!includeDatabase)}
                    className={`p-3 rounded-xl border text-xs font-bold transition flex flex-col items-center justify-center text-center gap-1 cursor-pointer ${
                      includeDatabase 
                        ? 'bg-amber-500/10 border-amber-500/30 text-amber-400' 
                        : 'bg-slate-950/40 border-slate-900 text-slate-500'
                    }`}
                  >
                    <span>خوادم وقواعد بيانات حية 🗄️</span>
                    <span className="text-[10px] text-slate-400">+35,000 ريال</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Submission Form for prospective buyers */}
            <div className="bg-[#0c1220] border border-slate-800 rounded-3xl p-5 md:p-6 shadow-xl space-y-4">
              <h3 className="font-serif font-black text-slate-100 text-sm flex items-center gap-1.5 text-sky-400">
                <Send className="w-4 h-4 text-sky-400" />
                تقديم عرض استحواذ أو استفسار كجهة معنية بالاستثمار
              </h3>
              
              <form onSubmit={handleAddBid} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-400 mb-1">الاسم الكامل للمستثمر:</label>
                    <div className="relative">
                      <User className="absolute right-3 top-2.5 w-3.5 h-3.5 text-slate-500" />
                      <input
                        type="text"
                        required
                        value={buyerName}
                        onChange={(e) => setBuyerName(e.target.value)}
                        placeholder="مثال: المهندس فيصل العتيبي"
                        className="w-full pr-9 pl-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-amber-500 focus:bg-slate-900 placeholder:text-slate-600"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-400 mb-1">اسم الشركة أو الصندوق الاستثماري:</label>
                    <div className="relative">
                      <Building className="absolute right-3 top-2.5 w-3.5 h-3.5 text-slate-500" />
                      <input
                        type="text"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder="مثال: ريادة للأدب والتقنية"
                        className="w-full pr-9 pl-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-amber-500 focus:bg-slate-900 placeholder:text-slate-600"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-400 mb-1">البريد الإلكتروني للتواصل المهني:</label>
                    <div className="relative">
                      <Mail className="absolute right-3 top-2.5 w-3.5 h-3.5 text-slate-500" />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="buyer@domain.com"
                        className="w-full pr-9 pl-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-amber-500 focus:bg-slate-900 placeholder:text-slate-600 font-mono"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-400 mb-1">مبلغ العرض المقترح للاستحواذ (SAR):</label>
                    <div className="relative">
                      <DollarSign className="absolute right-3 top-2.5 w-3.5 h-3.5 text-slate-500" />
                      <input
                        type="number"
                        min="10000"
                        required
                        value={bidAmount}
                        onChange={(e) => setBidAmount(Number(e.target.value))}
                        className="w-full pr-9 pl-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-amber-500 focus:bg-slate-900 font-mono font-bold"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">تفاصيل العرض، الشروط، وأهداف الاستحواذ:</label>
                  <textarea
                    rows={4}
                    value={proposalText}
                    onChange={(e) => setProposalText(e.target.value)}
                    placeholder="اكتب هنا تفاصيل الشروط، مثل رغبتك بالبث السحابي، الاحتفاظ بفريق المطورين، ترخيص الأجهزة، أو الحصص المقترحة..."
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-amber-500 focus:bg-slate-900 leading-relaxed font-sans placeholder:text-slate-600"
                  />
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-amber-600 hover:bg-amber-700 text-white text-xs font-black rounded-xl shadow-md transition duration-150 cursor-pointer flex items-center gap-1.5"
                  >
                    <Send className="w-4 h-4" />
                    تقديم العرض رسمياً 🛡️
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Right Panel: Sale Readiness & Submissions List */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Sale Readiness Checklist */}
            <div className="bg-[#0c1220] border border-slate-800 rounded-3xl p-5 shadow-xl space-y-4">
              <h3 className="text-xs font-black text-slate-400 font-mono uppercase tracking-wider">
                Sale Preparation Readiness 📦
              </h3>
              
              <div className="space-y-2.5">
                {[
                  { text: 'هيكلة برمجية منقحة ومبنية بالكامل بلغة TypeScript والأنماط المعيارية.', ok: true },
                  { text: 'تكامل مع محرك عروضي لوزن القصائد وعقد الهمسات الأدبية يومياً.', ok: true },
                  { text: 'بوابة متكاملة لمبيعات وإحصائيات مبيعات سوق الكتب الورقية والكميات.', ok: true },
                  { text: 'قواعد تخزين هجينة (LocalStorage) ومجهزة للربط البرمجي مع Firestore.', ok: true },
                  { text: 'تعديل وتطبيق المعايير العروضية واللغوية بترميز UTF-8 آمن.', ok: true },
                  { text: 'تصميم فخم، تفاعلي، ومظلم بنسبة كفاءة تباين ألوان ومقاييس 100%.', ok: true },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-300 bg-slate-950/40 p-2.5 rounded-xl border border-slate-900">
                    <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span className="font-medium leading-relaxed">{item.text}</span>
                  </div>
                ))}
              </div>

              <div className="p-3 bg-emerald-500/5 border border-emerald-500/25 rounded-xl text-center">
                <span className="text-[10.5px] font-black text-emerald-400">الموقع جاهز برمجياً للبيع والاستحواذ بنسبة 100% ✅</span>
              </div>
            </div>

            {/* List of prospective buyer offers (Manageable / simulated admin) */}
            <div className="bg-[#0c1220] border border-slate-800 rounded-3xl p-5 shadow-xl space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-xs font-black text-slate-400 font-mono uppercase tracking-wider">
                  Investor Submissions ({bids.length})
                </h3>
                <span className="text-[10px] text-slate-500 font-bold">بوابة المالك</span>
              </div>

              {bids.length === 0 ? (
                <div className="text-center py-6 text-slate-500 text-xs italic">
                  لا توجد عروض شراء مستلمة بعد. استخدم الاستمارة بالأعلى لمحاكاة تقديم عرض!
                </div>
              ) : (
                <div className="space-y-3 max-h-96 overflow-y-auto scrollbar-thin">
                  {bids.map((bid) => (
                    <div key={bid.id} className="bg-slate-950/80 border border-slate-900 rounded-2xl p-4 space-y-2.5">
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="text-xs font-black text-slate-200 block">{bid.buyerName}</span>
                          <span className="text-[10px] text-slate-500 block">{bid.companyName}</span>
                        </div>
                        <span className="text-xs font-mono font-black text-amber-400">
                          {bid.bidAmount.toLocaleString()} SAR
                        </span>
                      </div>

                      <p className="text-[11px] text-slate-400 leading-relaxed italic bg-slate-900/40 p-2 rounded-lg border border-slate-900">
                        &ldquo;{bid.proposalText}&rdquo;
                      </p>

                      <div className="flex justify-between items-center text-[10px]">
                        <span className="text-slate-500 font-mono">{bid.date} | {bid.email}</span>
                        <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                          bid.status === 'accepted' ? 'bg-emerald-500/15 text-emerald-400' :
                          bid.status === 'rejected' ? 'bg-rose-500/15 text-rose-400' :
                          bid.status === 'reviewed' ? 'bg-sky-500/15 text-sky-400' : 'bg-amber-500/15 text-amber-400'
                        }`}>
                          {bid.status === 'accepted' ? 'تم القبول' :
                           bid.status === 'rejected' ? 'مرفوض' :
                           bid.status === 'reviewed' ? 'تمت المراجعة' : 'قيد الانتظار'}
                        </span>
                      </div>

                      {/* Admin Controls */}
                      <div className="flex justify-end gap-1.5 pt-1.5 border-t border-slate-900">
                        <button
                          onClick={() => handleUpdateBidStatus(bid.id, 'accepted')}
                          className="px-2 py-1 bg-emerald-600/10 hover:bg-emerald-600 text-emerald-400 hover:text-white border border-emerald-500/20 rounded text-[9.5px] font-bold cursor-pointer transition"
                        >
                          قبول
                        </button>
                        <button
                          onClick={() => handleUpdateBidStatus(bid.id, 'rejected')}
                          className="px-2 py-1 bg-rose-600/10 hover:bg-rose-600 text-rose-400 hover:text-white border border-rose-500/20 rounded text-[9.5px] font-bold cursor-pointer transition"
                        >
                          رفض
                        </button>
                        <button
                          onClick={() => handleDeleteBid(bid.id)}
                          className="p-1 text-slate-600 hover:text-rose-500 rounded cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        </div>
      )}

      {/* SUBTAB CONTENT 2: TECHNOLOGICAL BOOK MARKET */}
      {activeSubTab === 'tech_sooq' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-right" dir="rtl">
          
          {/* Tech market overview & Commission SaaS calc */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* SaaS Book Market concept */}
            <div className="bg-[#0c1220] border border-slate-800 rounded-3xl p-5 md:p-6 shadow-xl space-y-4">
              <div className="flex items-center gap-2 text-amber-400">
                <Zap className="w-5 h-5 text-amber-500" />
                <h3 className="font-serif font-black text-slate-100 text-sm">
                  سوق الكتاب التكنولوجي السحابي (SaaS Distribution)
                </h3>
              </div>
              
              <p className="text-xs text-slate-400 leading-relaxed">
                لا يقتصر "سوق الكتاب الأساسي" على الكتب الورقية والمخازن المادية فقط، بل يمتد ليكون نموذجاً تكنولوجياً متكاملاً لتوفير تراخيص رقمية، حجز كتب مشفرة، وتصدير رخص التفعيل للشركاء العالميين. يوفر هذا النظام عائداً ربحياً ضخماً عبر نموذج العمولات السحابية.
              </p>

              {/* Commission simulation */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-950/50 p-4 rounded-2xl border border-slate-900 text-center">
                <div className="p-3">
                  <span className="text-[10px] text-slate-500 block mb-1">العمولة المقترحة للمنصة</span>
                  <span className="text-xl font-mono font-black text-amber-400">12%</span>
                </div>
                <div className="p-3 border-r border-slate-900">
                  <span className="text-[10px] text-slate-500 block mb-1">متوسط سعر الكتاب الرقمي</span>
                  <span className="text-xl font-mono font-black text-slate-200">45 ريال</span>
                </div>
                <div className="p-3 border-r border-slate-900">
                  <span className="text-[10px] text-slate-500 block mb-1">صافي أرباح المنصة شهرياً</span>
                  <span className="text-xl font-mono font-black text-emerald-400">20,520 ريال</span>
                </div>
              </div>
            </div>

            {/* Simulated API Licensing Key Generator */}
            <div className="bg-[#0c1220] border border-slate-800 rounded-3xl p-5 md:p-6 shadow-xl space-y-4">
              <div className="border-b border-slate-850 pb-2">
                <h4 className="font-serif font-black text-slate-100 text-sm flex items-center gap-1.5 text-sky-400">
                  <Key className="w-4 h-4 text-sky-400" />
                  مولد تراخيص الكتب الرقمية السحابية (Publisher API License Generator)
                </h4>
              </div>

              <p className="text-xs text-slate-400 leading-relaxed">
                استخدم هذه الأداة لإنشاء مفاتيح برمجية لتفويض بائعي المتاجر الخارجية من الاتصال بقاعدة بيانات سوق الكتاب وعرض منتجاتك لديهم بسلاسة:
              </p>

              <form onSubmit={handleGenerateLicense} className="space-y-3.5">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div className="md:col-span-2">
                    <label className="block text-[10.5px] font-bold text-slate-400 mb-1">اسم الموزع / الدار المستفيدة:</label>
                    <input
                      type="text"
                      required
                      value={licensee}
                      onChange={(e) => setLicensee(e.target.value)}
                      placeholder="مثال: دار الآفاق الرقمية بجدة"
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-sky-500 focus:bg-slate-900"
                    />
                  </div>

                  <div>
                    <label className="block text-[10.5px] font-bold text-slate-400 mb-1">فئة الترخيص:</label>
                    <select
                      value={licenseType}
                      onChange={(e) => setLicenseType(e.target.value as any)}
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:bg-slate-900 font-bold"
                    >
                      <option value="standard">قياسي (1,500 كتاب)</option>
                      <option value="enterprise">مفتوح (غير محدود)</option>
                    </select>
                  </div>
                </div>

                <div className="flex justify-end pt-1">
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-sky-600 hover:bg-sky-700 text-white text-xs font-black rounded-xl shadow-md transition cursor-pointer flex items-center gap-1.5"
                  >
                    <Key className="w-4 h-4" />
                    توليد الرمز البرمجي والترخيص 🔑
                  </button>
                </div>
              </form>

              {generatedLicense && (
                <div className="bg-slate-950 border border-dashed border-sky-500/30 rounded-2xl p-4.5 space-y-2.5">
                  <span className="text-[10px] text-sky-400 font-black block">الترخيص الصادر بنجاح والمشفر عشوائياً:</span>
                  <div className="flex items-center justify-between bg-slate-900 p-2.5 rounded-xl border border-slate-850">
                    <span className="font-mono text-xs text-emerald-400 font-bold tracking-wider select-all">{generatedLicense}</span>
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(generatedLicense);
                        alert('تم نسخ مفتاح الترخيص الرقمي للموزع!');
                      }}
                      className="text-[10px] text-slate-400 hover:text-white flex items-center gap-1 cursor-pointer font-bold"
                    >
                      <Copy className="w-3 h-3" />
                      نسخ المفتاح
                    </button>
                  </div>
                  <span className="text-[9px] text-slate-500 block leading-relaxed">
                    * هذا المفتاح يفوض المنفذ الخارجي لاستخدام خادم GET /api/books لتحديث الكميات وإتمام فواتير سوق الكتاب التكنولوجي.
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Right Panel: License Logs & Tech books catalog */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Active Digital Licenses log */}
            <div className="bg-[#0c1220] border border-slate-800 rounded-3xl p-5 shadow-xl space-y-4">
              <h3 className="text-xs font-black text-slate-400 font-mono uppercase tracking-wider">
                Active Tech API Licenses
              </h3>

              {licenseLogs.length === 0 ? (
                <div className="text-center py-6 text-slate-500 text-xs italic">
                  لا توجد تراخيص خارجية نشطة حالياً. قم بتوليد مفتاح ترخيص رقمي بالأعلى لعرضه هنا!
                </div>
              ) : (
                <div className="space-y-2 max-h-56 overflow-y-auto scrollbar-thin">
                  {licenseLogs.map((log) => (
                    <div key={log.id} className="p-3 bg-slate-950/60 border border-slate-900 rounded-xl flex justify-between items-center text-[11px]">
                      <div>
                        <span className="font-bold text-slate-300 block">{log.licensee}</span>
                        <span className="font-mono text-slate-500 text-[10px] block mt-0.5">{log.date}</span>
                      </div>
                      <span className="font-mono text-emerald-400 font-semibold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 text-[10px]">
                        {log.key.substring(0, 11)}...
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Digital Books specs */}
            <div className="bg-[#0c1220] border border-slate-800 rounded-3xl p-5 shadow-xl space-y-4">
              <h3 className="text-xs font-black text-slate-400 font-mono uppercase tracking-wider">
                Digital E-Books Architecture 💻
              </h3>

              <div className="space-y-3 text-xs text-slate-300 leading-relaxed">
                <div className="bg-slate-950/40 p-3 rounded-xl border border-slate-900 space-y-1">
                  <span className="font-black text-slate-100 block">مشفرة برمز حماية DRM:</span>
                  <span>جميع النسخ الإلكترونية التي يشتريها القارئ من سوق الكتاب مشفرة ومقترنة بحسابه فقط لمنع التسريب غير القانوني للمصنفات والديوان الأدبي.</span>
                </div>

                <div className="bg-slate-950/40 p-3 rounded-xl border border-slate-900 space-y-1">
                  <span className="font-black text-slate-100 block">دعم التصفح الصوتي التفاعلي:</span>
                  <span>أدوات استماع مدمجة مع ديوان الشعر عروضياً لتلاوة القصائد بأصوات الملقين العرب بدعم متناغم مع ساعات نوم البدن لزيادة الاسترخاء.</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* SUBTAB CONTENT 3: LITERARY PROJECTS AND MILESTONES */}
      {activeSubTab === 'projects' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-right" dir="rtl">
          
          {/* Main active projects milestones column */}
          <div className="lg:col-span-8 space-y-6">
            
            <div className="flex justify-between items-center">
              <h3 className="font-serif font-black text-slate-100 text-sm border-r-2 border-amber-500 pr-2">
                سجل المشاريع الأدبية واللوجستية النشطة بسوق الكتاب
              </h3>
              <span className="text-[10px] bg-slate-900 text-slate-400 px-3 py-1 rounded-full font-mono font-bold">
                {projects.filter(p => p.status === 'completed').length} منجز / {projects.length} مشاريع
              </span>
            </div>

            {projects.length === 0 ? (
              <div className="text-center py-12 bg-slate-950/60 border border-slate-800 rounded-3xl">
                <Briefcase className="w-9 h-9 text-slate-600 mx-auto mb-2" />
                <p className="text-xs text-slate-400">لا توجد مشاريع مضافة حالياً. أنشئ مشروعاً جديداً عبر الاستمارة الجانبية!</p>
              </div>
            ) : (
              <div className="space-y-6">
                {projects.map((proj) => (
                  <div key={proj.id} className="bg-[#0c1220] border border-slate-800 rounded-3xl p-5 md:p-6 shadow-xl space-y-4">
                    
                    {/* Project Title Block */}
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3 border-b border-slate-850 pb-3">
                      <div>
                        <h4 className="font-serif font-black text-slate-100 text-xs sm:text-sm">{proj.title}</h4>
                        <span className="text-[10px] text-slate-400 block mt-1">
                          السوق المستهدف: <span className="text-slate-300 font-bold">{proj.targetMarket}</span> | الميزانية المخصصة: <span className="text-amber-400 font-bold font-mono">{proj.budget.toLocaleString()} SAR</span>
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold ${
                          proj.status === 'completed' ? 'bg-emerald-500/15 text-emerald-400' :
                          proj.status === 'in-progress' ? 'bg-sky-500/15 text-sky-400' : 'bg-amber-500/15 text-amber-400'
                        }`}>
                          {proj.status === 'completed' ? 'مكتمل' :
                           proj.status === 'in-progress' ? 'قيد التنفيذ' : 'تحت التخطيط'}
                        </span>

                        <button
                          onClick={() => handleDeleteProject(proj.id)}
                          className="p-1.5 text-slate-600 hover:text-rose-500 rounded transition cursor-pointer"
                          title="حذف المشروع نهائياً"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Progress Indicator */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-[11px] font-bold">
                        <span className="text-slate-400">معدل إنجاز المعالم للمشروع:</span>
                        <span className="text-amber-400 font-mono font-black">{proj.progress}%</span>
                      </div>
                      <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden relative border border-slate-900">
                        <div 
                          className="h-full bg-gradient-to-r from-amber-500 to-amber-600 rounded-full transition-all duration-500" 
                          style={{ width: `${proj.progress}%` }}
                        />
                      </div>
                    </div>

                    {/* Milestones list interactive checkboxes */}
                    <div className="space-y-2 pt-2">
                      <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">خطوات المعالم الرئيسية (انقر لتحديث الإنجاز):</span>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {proj.milestones.map((m) => (
                          <div 
                            key={m.id}
                            onClick={() => handleToggleMilestone(proj.id, m.id)}
                            className={`p-2.5 rounded-xl border text-[11px] font-semibold transition cursor-pointer flex items-center gap-2.5 ${
                              m.completed 
                                ? 'bg-emerald-500/5 border-emerald-500/15 text-emerald-400 opacity-80' 
                                : 'bg-slate-950 border-slate-900 text-slate-300 hover:border-slate-800'
                            }`}
                          >
                            <div className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                              m.completed ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400' : 'border-slate-700'
                            }`}>
                              {m.completed && <CheckCircle className="w-3 h-3 text-emerald-400 fill-emerald-400/20" />}
                            </div>
                            <span className={`truncate ${m.completed ? 'line-through text-slate-500' : ''}`}>
                              {m.text}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right Panel: Add new literary project form */}
          <div className="lg:col-span-4 space-y-6">
            
            <div className="bg-[#0c1220] border border-slate-800 rounded-3xl p-5 shadow-xl space-y-4">
              <h3 className="text-xs font-black text-slate-400 font-mono uppercase tracking-wider">
                Create New Literary Project 🗺️
              </h3>

              <form onSubmit={handleCreateProject} className="space-y-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">اسم المشروع الأدبي:</label>
                  <input
                    type="text"
                    required
                    value={newProjTitle}
                    onChange={(e) => setNewProjTitle(e.target.value)}
                    placeholder="مثال: ترجمة وطباعة ديوان الفرزدق"
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-amber-500 focus:bg-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">الأسواق المترادفة والموزعين:</label>
                  <input
                    type="text"
                    value={newProjMarket}
                    onChange={(e) => setNewProjMarket(e.target.value)}
                    placeholder="الخليج العربي، تركيا، العراق"
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-amber-500 focus:bg-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">الميزانية الكلية المقدرة (SAR):</label>
                  <input
                    type="number"
                    min="1000"
                    required
                    value={newProjBudget}
                    onChange={(e) => setNewProjBudget(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-amber-500 focus:bg-slate-900 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">خطوات المعالم الرئيسية (كل سطر معلم):</label>
                  <textarea
                    rows={4}
                    value={newProjMilestoneTexts}
                    onChange={(e) => setNewProjMilestoneTexts(e.target.value)}
                    placeholder="أدخل معلم تتبع في كل سطر..."
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-amber-500 focus:bg-slate-900 leading-relaxed"
                  />
                </div>

                <div className="pt-1">
                  <button
                    type="submit"
                    className="w-full py-2.5 bg-amber-600 hover:bg-amber-700 text-white text-xs font-black rounded-xl shadow-md transition cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <Plus className="w-4 h-4" />
                    تدشين المشروع بالجدول الأدبي 🚀
                  </button>
                </div>
              </form>
            </div>

            {/* Project manager statistics tips */}
            <div className="bg-[#0c1220] border border-slate-800 rounded-3xl p-5 shadow-xl space-y-3">
              <span className="text-[10px] text-amber-400 font-black tracking-widest block">✦ معايير الإشراف والإدارة الأدبية ✦</span>
              <p className="text-[11px] text-slate-400 leading-relaxed font-medium">
                تنظيم المطبوعات الرقمية والأبيات الشعرية المقيدة بالديوان عبر معالم واضحة يحفز فريق العمل ويجعل الأصول البرمجية للشركة واضحة وجاهزة للعرض والبيع في أي مرحلة.
              </p>
            </div>

          </div>
        </div>
      )}

      {/* SUBTAB CONTENT 4: TECHNICAL DOCUMENTATION */}
      {activeSubTab === 'docs' && (
        <div className="bg-[#0c1220] border border-slate-800 rounded-3xl p-5 md:p-6 shadow-xl text-right space-y-6" dir="rtl">
          
          <div className="border-b border-slate-850 pb-2">
            <h3 className="font-serif font-black text-slate-100 text-sm flex items-center gap-1.5 text-amber-400">
              <Code className="w-4 h-4 text-amber-400" />
              الدليل التقني والتشغيلي للمنصة (AdeebTech SaaS Stack Documentation)
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-slate-300">
            
            {/* System architecture */}
            <div className="space-y-4 bg-slate-950/40 p-5 rounded-2xl border border-slate-900">
              <span className="text-sm font-serif font-black text-slate-100 flex items-center gap-1.5 border-b border-slate-900 pb-1.5 text-indigo-400">
                <Layers className="w-4 h-4" />
                هيكل وبيانات النظام
              </span>
              
              <div className="space-y-2.5">
                <p>
                  <strong>واجهة الويب (Frontend Hub):</strong> مبنية على بيئة <code>React 18+</code> ومجمعة بمحرك <code>Vite</code> السريع للحصول على تصفح خفيف ومقاييس سرعة استجابة فائقة.
                </p>
                <p>
                  <strong>التنسيق والواجهات (Styling UI):</strong> تعتمد بالكامل على <code>Tailwind CSS</code> مع استخدام تباين ألوان عالي وتأثيرات انتقالية ناعمة مصممة بمكتبة <code>Motion</code>.
                </p>
                <p>
                  <strong>حفظ البيانات واستمراريتها (State & Storage):</strong> واجهة مبرمجة لحفظ كل قصيدة أو سجل نوم أو معامل في <code>LocalStorage</code> مدمجة ومستقرة، وقابلة للربط فورياً مع خوادم قواعد البيانات العادية مثل PostgreSQL أو Cloud SQL عبر Drizzle ORM.
                </p>
              </div>
            </div>

            {/* Monetization strategies */}
            <div className="space-y-4 bg-slate-950/40 p-5 rounded-2xl border border-slate-900">
              <span className="text-sm font-serif font-black text-slate-100 flex items-center gap-1.5 border-b border-slate-900 pb-1.5 text-amber-400">
                <TrendingUp className="w-4 h-4" />
                خطط تسييل الأرباح وعوائد الاستثمار (SaaS Monetization)
              </span>
              
              <div className="space-y-2">
                <div className="bg-slate-900 p-2.5 rounded-xl border border-slate-850">
                  <span className="font-bold text-slate-200 block">1. رسوم الترخيص والنشر (Publisher API Fee):</span>
                  <span className="text-[11px] text-slate-400">تحصيل اشتراك شهري من دور النشر مقابل تزويدهم بخطوط ترخيص ومفاتيح الربط البرمجي لقصائد الديوان.</span>
                </div>

                <div className="bg-slate-900 p-2.5 rounded-xl border border-slate-850">
                  <span className="font-bold text-slate-200 block">2. متجر بيع تراخيص الكتب الرقمية (Commission Model):</span>
                  <span className="text-[11px] text-slate-400">أخذ عمولة تبلغ 12% من كل عملية بيع لأي كتاب إلكتروني مشفر عبر سوق الكتاب التكنولوجي المتاح على المنصة.</span>
                </div>
              </div>
            </div>

          </div>

          <div className="bg-slate-950/80 p-4.5 rounded-2xl border border-slate-900 space-y-2 text-xs">
            <span className="font-serif font-black text-slate-100 flex items-center gap-1 text-emerald-400">
              <Terminal className="w-4 h-4" />
              كيفية تثبيت وتشغيل المنصة تجارياً:
            </span>
            <div className="bg-slate-900 p-3 rounded-xl border border-slate-850 text-left font-mono text-[10px] text-amber-400 overflow-x-auto">
              <p># 1. تثبيت الحزم التابعة للمنصة</p>
              <p>npm install</p>
              <p className="mt-1.5"># 2. بدء تشغيل الخادم المحلي للاختبار</p>
              <p>npm run dev</p>
              <p className="mt-1.5"># 3. بناء الحزمة الإنتاجية لرفعها على خوادم الويب</p>
              <p>npm run build</p>
            </div>
          </div>

        </div>
      )}

      <CopyrightBadge lang={lang} />

    </div>
  );
}
