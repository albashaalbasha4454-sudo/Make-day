import React, { useState } from 'react';
import { Poem, SleepLog, Task, Note, BookProduct, BookOrder } from '../types';
import CopyrightBadge from './CopyrightBadge';
import { 
  BookOpen, 
  Moon, 
  Calendar, 
  ShoppingBag, 
  TrendingUp, 
  Sparkles, 
  CheckCircle, 
  AlertTriangle, 
  ArrowRight, 
  Clock, 
  Heart, 
  Compass, 
  Bookmark, 
  ChevronRight,
  Package,
  Activity
} from 'lucide-react';
import { motion } from 'motion/react';

interface OverviewDashboardProps {
  poems: Poem[];
  sleepLogs: SleepLog[];
  tasks: Task[];
  notes: Note[];
  products: BookProduct[];
  orders: BookOrder[];
  lang: 'ar' | 'tr';
  setActiveTab: (tab: any) => void;
}

const dict = {
  ar: {
    welcome: "أهلاً بك في الدِّيوان والمَنَام 👑",
    subtitle: "لوحة التحكم الشاملة والملخص التنفيذي لعملياتك الفنية، الإبداعية، والصحية اليومية.",
    overview: "نظرة عامة",
    quickActions: "أفعال سريعة ومختصرات",
    poemOfTheDay: "إلهام اليوم وقصيدة الصباح 📜",
    noPoemsYet: "لم تقم بإيداع أي قصيدة بالديوان بعد. انطلق وانظم بيتك الأول الآن!",
    writeFirstPoem: "انظم قصيدتك الأولى ✨",
    sleepHealth: "الحالة الصحية وجودة المنام 🌌",
    sleepScore: "معدل جودة النوم لآخر 5 أيام",
    noSleepLogs: "لا توجد سجلات نوم مسجلة بعد. حافظ على صحتك النفسية ودوّن منامك!",
    logSleep: "سجل ساعات نومك الآن 🌙",
    tasksPriority: "مفكرة اليوم وأولويات العمل 🎯",
    noTasksToday: "مفكرتك فارغة اليوم! خطط ليومك وأضف مهمة جديدة لتحقيق أحلامك.",
    addTask: "أضف مهمة للمفكرة ➕",
    marketInventory: "حركة مبيعات سوق الكتاب والمخزن 📦",
    revenue: "إجمالي الإيرادات",
    ordersCount: "عدد الطلبات المكتملة",
    lowStockWarning: "تنبيه المخزون والعمليات اللوجستية ⚠️",
    stockOut: "نفدت الكمية!",
    lowStock: "مخزون منخفض جداً",
    allGood: "جميع المواد والأوراق وجلود التجليد بالمستودعات متوفرة وضمن النطاق الآمن ✅",
    gotoSooq: "الذهاب لسوق الكتاب 🛒",
    bahrLabel: "البحر الشعري",
    rhymeLabel: "القافية والروي",
    versesCount: "عدد الأبيات",
    remCycles: "دورات الـ REM المقدرة",
    hoursSleep: "ساعات النوم",
    completedTasks: "المهام المنجزة",
    activeVerses: "بيت شعري",
    totalSales: "ريال مبيعات",
    lastNight: "الليلة الماضية",
    mentalClarity: "مؤشر الوضوح الذهني",
    inspirationTip: "نصيحة الصباح العروضية والوجدانية 💡",
    tips: [
      "الكتابة بعد الاستيقاظ مباشرة بدقائق تمنحك اتصالاً نادراً مع عقلك الباطن وصورك الرمزية.",
      "توازن الطول البصري لشطري البيت يحفظ للقصيدة رونقها الكلاسيكي حتى قبل قرائتها عروضياً.",
      "تجنب تناول الكافيين بعد العصر يزيد من استقرار مرحلة النوم العميق ودورات الـ REM بنسبة 35%.",
      "أرشفة الفواتير والمطبوعات أولاً بأول يضمن بقاء هامش أرباحك في سوق الكتاب فوق الـ 50% دائماً."
    ],
    // Quick Actions
    actWrite: "نظم شعر عروضي",
    actSleep: "تدوين جودة النوم",
    actPlan: "إضافة مهمة جديدة",
    actSell: "تسجيل بيع كتاب",
    actReport: "توليد تقرير إداري"
  },
  tr: {
    welcome: "Dîvân ve Menâm'a Hoş Geldiniz 👑",
    subtitle: "Sanatsal, edebi, operasyonel ve zihinsel sağlık süreçlerinizin entegre kontrol paneli.",
    overview: "Genel Bakış",
    quickActions: "Hızlı İşlemler & Kısayollar",
    poemOfTheDay: "Günün Şiiri ve İlham Kartı 📜",
    noPoemsYet: "Henüz divana eklenmiş bir şiiriniz yok. Hemen ilk beytinizi yazarak başlayın!",
    writeFirstPoem: "İlk Şiirini Yaz ✨",
    sleepHealth: "Menam Düzeni ve Uyku Kalitesi 🌌",
    sleepScore: "Son 5 Günlük Ortalama Kalite",
    noSleepLogs: "Kayıtlı uyku verisi bulunmuyor. Zihinsel sağlığınızı korumak için uykunuzu takip edin!",
    logSleep: "Uyku Verisi Kaydet 🌙",
    tasksPriority: "Bugünün Ajandası ve Öncelikler 🎯",
    noTasksToday: "Bugün için planlanan görev yok! Gününüzü planlamak için yeni bir görev ekleyin.",
    addTask: "Yeni Görev Ekle ➕",
    marketInventory: "Kitap Pazarı Satış ve Envanter Durumu 📦",
    revenue: "Toplam Satış Hasılatı",
    ordersCount: "Kabul Edilen Siparişler",
    lowStockWarning: "Envanter ve Operasyon Uyarıları ⚠️",
    stockOut: "Tükendi!",
    lowStock: "Kritik Seviye",
    allGood: "Depodaki kağıt, maroken cilt derisi ve tüm matbaa malzemeleri güvenli seviyede ✅",
    gotoSooq: "Kitap Pazarına Git 🛒",
    bahrLabel: "Vezin / Kalıp",
    rhymeLabel: "Uyak Harfi",
    versesCount: "Beyit Sayısı",
    remCycles: "Tahmini REM Döngüsü",
    hoursSleep: "Saat Uyku",
    completedTasks: "Tamamlanan Görevler",
    activeVerses: "Eklenen Beyit",
    totalSales: "SAR Hasılat",
    lastNight: "Son Gece",
    mentalClarity: "Zihinsel Netlik Endeksi",
    inspirationTip: "Sabah Edebi ve Ritmsel Tavsiyesi 💡",
    tips: [
      "Uykudan hemen sonraki ilk dakikalarda yazmak, bilinçaltınızdaki metaforlarla doğrudan bağ kurmanızı sağlar.",
      "Mısraların görsel uzunluk dengesi, şiirin aruz vezni okunmadan önce bile estetik görünmesini sağlar.",
      "İkindi saatinden sonra kafeini kesmek, derin uyku ve REM evresi kararlılığını %35 oranında artırır.",
      "Kitap satış faturalarını düzenli arşivlemek, matbaa baskı maliyeti marjlarınızı kontrol altında tutar."
    ],
    // Quick Actions
    actWrite: "Aruzla Şiir Yaz",
    actSleep: "Uyku Günlüğü Tut",
    actPlan: "Yeni Görev Planla",
    actSell: "Kitap Satışı Gir",
    actReport: "Yönetim Raporu Al"
  }
};

export default function OverviewDashboard({
  poems,
  sleepLogs,
  tasks,
  notes,
  products,
  orders,
  lang,
  setActiveTab
}: OverviewDashboardProps) {
  const t = dict[lang];

  // 1. Calculations
  const totalPoems = poems.length;
  const totalVerses = poems.reduce((sum, p) => sum + (p.verses?.length || 0), 0);
  
  // Last 5 sleep logs stats
  const last5Sleep = sleepLogs.slice(0, 5);
  const avgSleepDuration = last5Sleep.length > 0
    ? (last5Sleep.reduce((sum, l) => sum + l.duration, 0) / last5Sleep.length).toFixed(1)
    : '0.0';
  const avgSleepQuality = last5Sleep.length > 0
    ? (last5Sleep.reduce((sum, l) => sum + l.quality, 0) / last5Sleep.length).toFixed(1)
    : '0.0';

  // Tasks statistics
  const completedTasksCount = tasks.filter(tk => tk.status === 'completed').length;
  const totalTasksCount = tasks.length;
  const taskCompletionRatio = totalTasksCount > 0 
    ? Math.round((completedTasksCount / totalTasksCount) * 100) 
    : 0;

  // Sooq Sales calculation
  const validOrders = orders.filter(o => o.status !== 'cancelled');
  const totalRevenue = validOrders.reduce((sum, o) => sum + o.totalAmount, 0);
  const completedOrdersCount = validOrders.filter(o => o.status === 'completed').length;

  // Selected Poem of the Day (Latest one added, or default classical example if none exist)
  const latestPoem = poems.length > 0 ? poems[0] : null;

  // Materials / Inventory Alert check
  // Let's simulate resource check from localstorage or hardcoded standards
  const lowStockResources: { name: string; qty: number; unit: string }[] = [];
  products.forEach(p => {
    if (p.stock <= 2) {
      lowStockResources.push({ name: p.title, qty: p.stock, unit: lang === 'ar' ? 'نسخة' : 'Adet' });
    }
  });

  // Get random daily tip
  const getDailyTip = () => {
    const dayIndex = new Date().getDate() % t.tips.length;
    return t.tips[dayIndex];
  };

  const [showGuide, setShowGuide] = useState(true);

  return (
    <div className="space-y-6" id="overview-dashboard-root">
      
      {/* Welcome Banner Card */}
      <div className="bg-gradient-to-r from-[#0d1b2a] via-[#0f172a] to-[#1e1b4b] border border-slate-800 rounded-3xl p-6 sm:p-8 relative overflow-hidden shadow-2xl">
        <div className="absolute -right-16 -top-16 w-48 h-48 bg-amber-500/10 rounded-full blur-3xl" />
        <div className="absolute -left-16 -bottom-16 w-48 h-48 bg-cyan-500/10 rounded-full blur-3xl" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <span className="text-[10px] bg-cyan-500/15 text-cyan-400 px-3 py-1 rounded-full font-bold uppercase tracking-widest border border-cyan-500/20 font-mono">
              {lang === 'ar' ? 'لوحة التحكم المركزية' : 'KONTROL PANELİ'}
            </span>
            <h2 className="text-xl sm:text-3xl font-serif font-black text-slate-100 tracking-tight">
              {t.welcome}
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 max-w-3xl leading-relaxed">
              {t.subtitle}
            </p>
          </div>

          <button
            onClick={() => setShowGuide(!showGuide)}
            className="self-start md:self-center px-4 py-2 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-amber-300 rounded-xl text-xs font-bold transition flex items-center gap-2 cursor-pointer shrink-0"
          >
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>{showGuide ? (lang === 'ar' ? 'إخفاء دليل الاستخدام' : 'Kılavuzu Gizle') : (lang === 'ar' ? 'دليل الاستخدام والشروحات 💡' : 'Kullanım Kılavuzu 💡')}</span>
          </button>
        </div>
      </div>

      {/* Interactive Explanation & Tutorial Banner (دليل وتسهيلات الاستخدام) */}
      {showGuide && (
        <div className="bg-[#0f172a]/90 border border-amber-500/30 rounded-2xl p-5 sm:p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-amber-500/10 text-amber-400 rounded-lg">
                <Compass className="w-5 h-5 text-amber-400" />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-bold text-slate-100 font-serif">
                  {lang === 'ar' ? 'دليل الشروحات والتسهيلات وسرعة الوصول' : 'Hızlı Kullanım ve Sayfa Rehberi'}
                </h3>
                <p className="text-xs text-slate-400">
                  {lang === 'ar' ? 'شرح مُبسط لكل قسم في المنصة مع أمثلة عملية لتسهيل تجربة المستخدم' : 'Platform bölümlerinin detaylı açıklamaları ve pratik örnekleri'}
                </p>
              </div>
            </div>
            <span className="text-[10px] bg-slate-800 text-slate-300 px-2.5 py-1 rounded-full font-mono">
              UX/UI Guide
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            <div onClick={() => setActiveTab('diwan')} className="p-3.5 bg-slate-900/80 border border-slate-800 hover:border-sky-500/50 rounded-xl cursor-pointer transition space-y-1">
              <div className="flex items-center justify-between text-xs font-bold text-sky-400">
                <span className="flex items-center gap-1.5"><BookOpen className="w-3.5 h-3.5" /> 1. ديوان الشعر العربي</span>
                <span className="text-[10px] text-slate-500">انقر للانتقال ←</span>
              </div>
              <p className="text-[11px] text-slate-400 leading-normal">
                {lang === 'ar' ? 'نظم وقراءة واستكشاف القصائد بحسب البحور الشعرية، القوافي، والوسوم، مع مدقق عروضي وشكل جمالي.' : 'Vezin ve kafiye seçenekleriyle şiir yazın, düzenleyin ve arşivleyin.'}
              </p>
              <span className="text-[10px] text-amber-400 font-mono block pt-1">مثال: بحر الطويل، بحر الكامل، تجديد الأبيات</span>
            </div>

            <div onClick={() => setActiveTab('planner')} className="p-3.5 bg-slate-900/80 border border-slate-800 hover:border-emerald-500/50 rounded-xl cursor-pointer transition space-y-1">
              <div className="flex items-center justify-between text-xs font-bold text-emerald-400">
                <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" /> 2. المخطط اليومي والخواطر</span>
                <span className="text-[10px] text-slate-500">انقر للانتقال ←</span>
              </div>
              <p className="text-[11px] text-slate-400 leading-normal">
                {lang === 'ar' ? 'إدارة المهام والأولويات (مهم/عاجل)، جدول الأوقات اليومية، ومفكرة الخواطر الملونة بالوسوم.' : 'Günlük görevlerinizi öncelik sırasına göre yönetin ve fikirlerinizi not edin.'}
              </p>
              <span className="text-[10px] text-emerald-400 font-mono block pt-1">مثال: مهمة عاجلة، تقنية بومودورو، وسم #أفكار</span>
            </div>

            <div onClick={() => setActiveTab('sleep')} className="p-3.5 bg-slate-900/80 border border-slate-900 hover:border-indigo-500/50 rounded-xl cursor-pointer transition space-y-1">
              <div className="flex items-center justify-between text-xs font-bold text-indigo-400">
                <span className="flex items-center gap-1.5"><Moon className="w-3.5 h-3.5" /> 3. سجل النوم والأحلام</span>
                <span className="text-[10px] text-slate-500">انقر للانتقال ←</span>
              </div>
              <p className="text-[11px] text-slate-400 leading-normal">
                {lang === 'ar' ? 'متابعة ساعات النوم الجودة، تحليل دورات الـ REM، وتدوين الأحلام لاستكشاف الإلهام الوجداني.' : 'Uyku saatlerinizi, REM döngülerinizi ve rüyalarınızı kayıt altına alın.'}
              </p>
              <span className="text-[10px] text-indigo-400 font-mono block pt-1">مثال: نوم عميق 7.5 ساعات، جودة 4.5/5★</span>
            </div>

            <div onClick={() => setActiveTab('sooq')} className="p-3.5 bg-slate-900/80 border border-slate-800 hover:border-amber-500/50 rounded-xl cursor-pointer transition space-y-1">
              <div className="flex items-center justify-between text-xs font-bold text-amber-400">
                <span className="flex items-center gap-1.5"><ShoppingBag className="w-3.5 h-3.5" /> 4. سوق وتوزيع الكتب</span>
                <span className="text-[10px] text-slate-500">انقر للانتقال ←</span>
              </div>
              <p className="text-[11px] text-slate-400 leading-normal">
                {lang === 'ar' ? 'عرض وشراء الدواوين والمجموعات الشعرية، متابعة المبيعات والمخزون، وحساب أرباح المؤلف.' : 'Edebi eserleri, şiir kitaplarını ve matbaa basımlarını sergileyin.'}
              </p>
              <span className="text-[10px] text-amber-400 font-mono block pt-1">مثال: غلاف فاخر، كتاب إلكتروني، حاسبة الأرباح</span>
            </div>

            <div onClick={() => setActiveTab('publishing')} className="p-3.5 bg-slate-900/80 border border-slate-800 hover:border-rose-500/50 rounded-xl cursor-pointer transition space-y-1">
              <div className="flex items-center justify-between text-xs font-bold text-rose-400">
                <span className="flex items-center gap-1.5"><TrendingUp className="w-3.5 h-3.5" /> 5. التقارير وإحصائيات الإنجاز</span>
                <span className="text-[10px] text-slate-500">انقر للانتقال ←</span>
              </div>
              <p className="text-[11px] text-slate-400 leading-normal">
                {lang === 'ar' ? 'رسومات بيانية تفاعلية (Recharts) لتقييم الإنجاز الأسبوعي، جودة النوم، ومراحل مراجعة المخطوطات.' : 'Recharts grafikleriyle haftalık performansınızı ve yayın süreçlerini izleyin.'}
              </p>
              <span className="text-[10px] text-rose-400 font-mono block pt-1">مثال: رسم بياني تفاعلي للمهام والنوم</span>
            </div>

            <div onClick={() => setActiveTab('tags')} className="p-3.5 bg-slate-900/80 border border-slate-800 hover:border-cyan-500/50 rounded-xl cursor-pointer transition space-y-1">
              <div className="flex items-center justify-between text-xs font-bold text-cyan-400">
                <span className="flex items-center gap-1.5"><Bookmark className="w-3.5 h-3.5" /> 6. إدارة الوسوم والتصنيف</span>
                <span className="text-[10px] text-slate-500">انقر للانتقال ←</span>
              </div>
              <p className="text-[11px] text-slate-400 leading-normal">
                {lang === 'ar' ? 'مركز إدارة الوسوم الموحدة للربط بين القصائد والخواطر والمهام مع إمكانية التطبيق المجمع.' : 'Tüm içerik türleri arasında etiket yönetimi ve filtreleme.'}
              </p>
              <span className="text-[10px] text-cyan-400 font-mono block pt-1">مثال: #المتنبي، #حكمة، #أولويات_العمل</span>
            </div>
          </div>
        </div>
      )}

      {/* Dynamic Key Performance Indicators Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        
        {/* KPI 1: Poetry */}
        <div 
          onClick={() => setActiveTab('diwan')}
          className="bg-[#0e1726]/40 hover:bg-[#0e1726]/75 border border-slate-800 hover:border-sky-500/40 rounded-2xl p-4 sm:p-5 transition-all cursor-pointer shadow-lg group relative overflow-hidden"
        >
          <div className="absolute right-0 bottom-0 translate-x-3 translate-y-3 opacity-5 group-hover:opacity-10 transition">
            <BookOpen className="w-24 h-24 text-sky-400" />
          </div>
          <div className="flex justify-between items-start">
            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">{lang === 'ar' ? 'القصائد المودعة' : 'Kayıtlı Şiirler'}</span>
            <BookOpen className="w-4 h-4 text-sky-400" />
          </div>
          <div className="mt-3 flex items-baseline gap-1.5">
            <span className="text-2xl sm:text-3xl font-black font-serif text-slate-100">{totalPoems}</span>
            <span className="text-xs text-slate-500 font-medium">{lang === 'ar' ? 'قصيدة' : 'Eser'}</span>
          </div>
          <span className="text-[10px] text-sky-400 font-bold mt-1 block">
            {totalVerses} {t.activeVerses}
          </span>
        </div>

        {/* KPI 2: Sleep quality */}
        <div 
          onClick={() => setActiveTab('sleep')}
          className="bg-[#0e1726]/40 hover:bg-[#0e1726]/75 border border-slate-800 hover:border-purple-500/40 rounded-2xl p-4 sm:p-5 transition-all cursor-pointer shadow-lg group relative overflow-hidden"
        >
          <div className="absolute right-0 bottom-0 translate-x-3 translate-y-3 opacity-5 group-hover:opacity-10 transition">
            <Moon className="w-24 h-24 text-purple-400" />
          </div>
          <div className="flex justify-between items-start">
            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">{lang === 'ar' ? 'جودة المنام' : 'Menam Dengesi'}</span>
            <Moon className="w-4 h-4 text-purple-400" />
          </div>
          <div className="mt-3 flex items-baseline gap-1.5">
            <span className="text-2xl sm:text-3xl font-black font-serif text-slate-100">{avgSleepQuality}</span>
            <span className="text-xs text-slate-500 font-medium">/ 5.0★</span>
          </div>
          <span className="text-[10px] text-purple-400 font-bold mt-1 block">
            {avgSleepDuration} {t.hoursSleep} ({lang === 'ar' ? 'معدل' : 'Ort.'})
          </span>
        </div>

        {/* KPI 3: Tasks completion */}
        <div 
          onClick={() => setActiveTab('planner')}
          className="bg-[#0e1726]/40 hover:bg-[#0e1726]/75 border border-slate-800 hover:border-emerald-500/40 rounded-2xl p-4 sm:p-5 transition-all cursor-pointer shadow-lg group relative overflow-hidden"
        >
          <div className="absolute right-0 bottom-0 translate-x-3 translate-y-3 opacity-5 group-hover:opacity-10 transition">
            <Calendar className="w-24 h-24 text-emerald-400" />
          </div>
          <div className="flex justify-between items-start">
            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">{lang === 'ar' ? 'كفاءة المهام' : 'Görev Başarısı'}</span>
            <Calendar className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="mt-3 flex items-baseline gap-1.5">
            <span className="text-2xl sm:text-3xl font-black font-serif text-slate-100">{taskCompletionRatio}%</span>
          </div>
          <span className="text-[10px] text-emerald-400 font-bold mt-1 block">
            {completedTasksCount} / {totalTasksCount} {t.completedTasks}
          </span>
        </div>

        {/* KPI 4: Financial Sooq sales */}
        <div 
          onClick={() => setActiveTab('sooq')}
          className="bg-[#0e1726]/40 hover:bg-[#0e1726]/75 border border-slate-800 hover:border-pink-500/40 rounded-2xl p-4 sm:p-5 transition-all cursor-pointer shadow-lg group relative overflow-hidden"
        >
          <div className="absolute right-0 bottom-0 translate-x-3 translate-y-3 opacity-5 group-hover:opacity-10 transition">
            <ShoppingBag className="w-24 h-24 text-pink-400" />
          </div>
          <div className="flex justify-between items-start">
            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">{lang === 'ar' ? 'سوق الكتاب' : 'Pazar Hasılatı'}</span>
            <ShoppingBag className="w-4 h-4 text-pink-400" />
          </div>
          <div className="mt-3 flex items-baseline gap-1">
            <span className="text-xl sm:text-2xl font-black font-serif text-slate-100">{totalRevenue.toFixed(0)}</span>
            <span className="text-[10px] text-slate-400 font-bold">SAR</span>
          </div>
          <span className="text-[10px] text-pink-400 font-bold mt-1 block">
            {completedOrdersCount} {t.ordersCount}
          </span>
        </div>

      </div>

      {/* Main Bento Grid layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left column (8 spans on lg screen) - Poetry & Sleep */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Bento Block 1: Poem of the Day / Classical Inspiration */}
          <div className="bg-[#0c1220] border border-slate-800 rounded-3xl p-6 relative overflow-hidden shadow-xl">
            <div className="absolute top-2 right-2 text-slate-800 text-3xl font-serif select-none">۞</div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-sm font-black text-slate-200 font-serif flex items-center gap-1.5 text-amber-400">
                <BookOpen className="w-4 h-4" />
                {t.poemOfTheDay}
              </h3>
              {latestPoem && (
                <span className="text-[10px] font-mono font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2 py-0.5 rounded-full">
                  {latestPoem.category}
                </span>
              )}
            </div>

            {latestPoem ? (
              <div className="space-y-4">
                <div className="bg-slate-950/60 border border-slate-900 rounded-2xl p-5 text-center">
                  <h4 className="text-sm font-serif font-black text-slate-100 mb-4">
                    « {latestPoem.title} »
                  </h4>
                  
                  {/* Classical dual-hemistich display */}
                  <div className="space-y-2.5 max-w-xl mx-auto font-serif text-xs sm:text-sm leading-relaxed text-slate-300">
                    {latestPoem.verses.slice(0, 3).map((v, idx) => (
                      <div key={v.id} className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-8 items-center border-b border-slate-900/40 pb-2">
                        <div className="text-right md:text-left pr-4">{v.sadr}</div>
                        <div className="text-left md:text-right pl-4 text-cyan-400/90 font-medium md:border-r md:border-slate-800">{v.ajuz}</div>
                      </div>
                    ))}
                    {latestPoem.verses.length > 3 && (
                      <div className="text-slate-500 text-[10px] pt-1">
                        + {latestPoem.verses.length - 3} {lang === 'ar' ? 'أبيات أخرى منسقة في الديوان' : 'beyit daha divanda kayıtlı'}
                      </div>
                    )}
                  </div>
                </div>

                {/* Meter & Rhyme details */}
                <div className="flex flex-wrap gap-4 text-[10.5px] font-semibold text-slate-400 pt-1">
                  {latestPoem.meter && (
                    <div className="flex items-center gap-1">
                      <span className="text-slate-500">{t.bahrLabel}:</span>
                      <span className="text-slate-200 bg-slate-900 px-2 py-1 rounded-lg">{latestPoem.meter}</span>
                    </div>
                  )}
                  {latestPoem.rhyme && (
                    <div className="flex items-center gap-1">
                      <span className="text-slate-500">{t.rhymeLabel}:</span>
                      <span className="text-slate-200 bg-slate-900 px-2 py-1 rounded-lg">{latestPoem.rhyme}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-1">
                    <span className="text-slate-500">{t.versesCount}:</span>
                    <span className="text-slate-200 bg-slate-900 px-2 py-1 rounded-lg">{latestPoem.verses.length}</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-8 space-y-4">
                <p className="text-xs text-slate-400">{t.noPoemsYet}</p>
                <button
                  onClick={() => setActiveTab('diwan')}
                  className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs rounded-xl transition cursor-pointer"
                >
                  {t.writeFirstPoem}
                </button>
              </div>
            )}
          </div>

          {/* Bento Block 2: Sleep Quality & Mental State Monitor */}
          <div className="bg-[#0c1220] border border-slate-800 rounded-3xl p-6 relative overflow-hidden shadow-xl">
            <h3 className="text-sm font-black text-slate-200 font-serif flex items-center gap-1.5 text-purple-400 mb-4">
              <Moon className="w-4 h-4" />
              {t.sleepHealth}
            </h3>

            {sleepLogs.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Last Night Log overview */}
                <div className="bg-slate-950/60 border border-slate-900 rounded-2xl p-4 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] text-slate-500 font-bold uppercase">{t.lastNight} ({sleepLogs[0].date})</span>
                    <span className="text-xs font-bold text-amber-400 flex items-center gap-1">
                      {'★'.repeat(Math.round(sleepLogs[0].quality))}
                      <span className="text-slate-500 text-[10px]">({sleepLogs[0].quality}/5)</span>
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-[10px] text-slate-400 block">{lang === 'ar' ? 'مدة النوم الفعلية' : 'Uykuda Geçen Süre'}</span>
                      <span className="text-lg font-serif font-black text-slate-100">{sleepLogs[0].duration} <span className="text-xs text-slate-500">{lang === 'ar' ? 'ساعات' : 'Saat'}</span></span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 block">{t.remCycles}</span>
                      <span className="text-lg font-serif font-black text-purple-400">{Math.round((sleepLogs[0].duration * 60) / 90)} <span className="text-xs text-slate-500">{lang === 'ar' ? 'دورة' : 'Evre'}</span></span>
                    </div>
                  </div>

                  {sleepLogs[0].factors.length > 0 && (
                    <div className="flex flex-wrap gap-1 pt-1.5">
                      {sleepLogs[0].factors.map((f, i) => (
                        <span key={i} className="text-[9.5px] bg-purple-500/10 text-purple-300 border border-purple-500/20 px-2 py-0.5 rounded-full font-bold">
                          {f}
                        </span>
                      ))}
                    </div>
                  )}

                  {sleepLogs[0].notes && (
                    <p className="text-[11px] text-slate-400 italic bg-[#0e1726]/40 p-2 rounded-xl border border-slate-900 line-clamp-2">
                      &ldquo;{sleepLogs[0].notes}&rdquo;
                    </p>
                  )}
                </div>

                {/* Sleep Score Metric Slider display */}
                <div className="space-y-4 flex flex-col justify-between">
                  <div className="space-y-2">
                    <span className="text-[11px] font-bold text-slate-400 block">{t.sleepScore}</span>
                    <div className="h-2 bg-slate-900 rounded-full overflow-hidden relative border border-slate-800">
                      <div 
                        className="h-full bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full" 
                        style={{ width: `${(parseFloat(avgSleepQuality) / 5) * 100}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-[10px] font-bold text-slate-500">
                      <span>0.0★</span>
                      <span className="text-purple-400">{avgSleepQuality} ★ / 5.0</span>
                      <span>5.0★</span>
                    </div>
                  </div>

                  <div className="bg-slate-950/40 p-3.5 rounded-xl border border-slate-900/60 space-y-1.5">
                    <h5 className="text-[10.5px] font-bold text-indigo-400 flex items-center gap-1">
                      <Activity className="w-3.5 h-3.5 text-indigo-400" />
                      {t.inspirationTip}
                    </h5>
                    <p className="text-[11px] text-slate-400 leading-relaxed font-medium">
                      {getDailyTip()}
                    </p>
                  </div>
                </div>

              </div>
            ) : (
              <div className="text-center py-8 space-y-4">
                <p className="text-xs text-slate-400">{t.noSleepLogs}</p>
                <button
                  onClick={() => setActiveTab('sleep')}
                  className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs rounded-xl transition cursor-pointer"
                >
                  {t.logSleep}
                </button>
              </div>
            )}
          </div>

        </div>

        {/* Right column (4 spans on lg screen) - Tasks Priority & Market warnings */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Bento Block 3: Quick Shortcuts Actions Panel */}
          <div className="bg-[#0c1220] border border-slate-800 rounded-3xl p-5 shadow-xl space-y-3">
            <h3 className="text-xs font-black text-slate-400 font-mono uppercase tracking-wider">
              {t.quickActions}
            </h3>

            <div className="grid grid-cols-1 gap-2">
              <button
                onClick={() => setActiveTab('diwan')}
                className="w-full text-right flex items-center justify-between p-3 rounded-xl bg-slate-900/60 hover:bg-sky-500/10 border border-slate-850 hover:border-sky-500/30 text-slate-300 hover:text-sky-300 text-xs font-bold transition group cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-sky-500 group-hover:animate-ping" />
                  {t.actWrite}
                </span>
                <ChevronRight className="w-4 h-4 text-slate-500 group-hover:translate-x-1 transition" />
              </button>

              <button
                onClick={() => setActiveTab('sleep')}
                className="w-full text-right flex items-center justify-between p-3 rounded-xl bg-slate-900/60 hover:bg-purple-500/10 border border-slate-850 hover:border-purple-500/30 text-slate-300 hover:text-purple-300 text-xs font-bold transition group cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-purple-500 group-hover:animate-ping" />
                  {t.actSleep}
                </span>
                <ChevronRight className="w-4 h-4 text-slate-500 group-hover:translate-x-1 transition" />
              </button>

              <button
                onClick={() => setActiveTab('planner')}
                className="w-full text-right flex items-center justify-between p-3 rounded-xl bg-slate-900/60 hover:bg-emerald-500/10 border border-slate-850 hover:border-emerald-500/30 text-slate-300 hover:text-emerald-300 text-xs font-bold transition group cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 group-hover:animate-ping" />
                  {t.actPlan}
                </span>
                <ChevronRight className="w-4 h-4 text-slate-500 group-hover:translate-x-1 transition" />
              </button>

              <button
                onClick={() => setActiveTab('sooq')}
                className="w-full text-right flex items-center justify-between p-3 rounded-xl bg-slate-900/60 hover:bg-pink-500/10 border border-slate-850 hover:border-pink-500/30 text-slate-300 hover:text-pink-300 text-xs font-bold transition group cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-pink-500 group-hover:animate-ping" />
                  {t.actSell}
                </span>
                <ChevronRight className="w-4 h-4 text-slate-500 group-hover:translate-x-1 transition" />
              </button>

              <button
                onClick={() => setActiveTab('publishing')}
                className="w-full text-right flex items-center justify-between p-3 rounded-xl bg-slate-900/60 hover:bg-amber-500/10 border border-slate-850 hover:border-amber-500/30 text-slate-300 hover:text-amber-300 text-xs font-bold transition group cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber-500 group-hover:animate-ping" />
                  {t.actReport}
                </span>
                <ChevronRight className="w-4 h-4 text-slate-500 group-hover:translate-x-1 transition" />
              </button>
            </div>
          </div>

          {/* Bento Block 4: Today's Priorities List */}
          <div className="bg-[#0c1220] border border-slate-800 rounded-3xl p-5 shadow-xl space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-black text-slate-200 font-serif flex items-center gap-1.5 text-emerald-400">
                <Calendar className="w-4 h-4" />
                {t.tasksPriority}
              </h3>
              <span className="text-[10px] font-mono font-bold text-slate-500">
                {tasks.filter(tk => tk.status === 'todo' || tk.status === 'in-progress').length} {lang === 'ar' ? 'معلقة' : 'Bekleyen'}
              </span>
            </div>

            {/* Daily Tasks Progress Bar for Motivation */}
            <div className="bg-slate-950/50 border border-slate-900 rounded-2xl p-4.5 space-y-3 shadow-inner">
              <div className="flex justify-between items-center">
                <span className="text-[11px] font-black text-emerald-400 flex items-center gap-1">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{lang === 'ar' ? 'شريط إنجاز المهام اليومية' : 'Günlük Görev İlerlemesi'}</span>
                </span>
                <span className="text-xs font-mono font-black text-slate-100 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-md">
                  {taskCompletionRatio}%
                </span>
              </div>
              
              <div className="w-full bg-slate-900 h-2.5 rounded-full overflow-hidden relative border border-slate-800">
                <div 
                  className="h-full bg-gradient-to-r from-emerald-500 to-cyan-400 rounded-full transition-all duration-700 ease-out shadow-[0_0_12px_rgba(16,185,129,0.3)]" 
                  style={{ width: `${taskCompletionRatio}%` }}
                />
              </div>

              <div className="flex justify-between items-center text-[10px]">
                <span className="text-slate-400">
                  {completedTasksCount} {lang === 'ar' ? 'مكتملة' : 'Tamamlandı'} / {totalTasksCount} {lang === 'ar' ? 'إجمالي' : 'Toplam'}
                </span>
                <span className="font-serif font-bold text-amber-400">
                  {taskCompletionRatio === 100 && totalTasksCount > 0 ? (
                    lang === 'ar' ? 'عمل مذهل! أنجزت كل المهام بنجاح باهر 👑' : 'Mükemmel! Tüm görevler tamamlandı 👑'
                  ) : taskCompletionRatio >= 70 ? (
                    lang === 'ar' ? 'تقدم رائع! شارف اليوم على الاكتمال بنجاح ✨' : 'Harika ilerleme! Neredeyse bitti ✨'
                  ) : taskCompletionRatio >= 30 ? (
                    lang === 'ar' ? 'بداية مباركة.. خطوة بخطوة تدرك الغايات 🎯' : 'İyi bir başlangıç! Adım adım hedeflere 🎯'
                  ) : totalTasksCount > 0 ? (
                    lang === 'ar' ? 'خطوة أولى نحو النجاح.. بادر بالإنجاز! 🚀' : 'Başarıya giden ilk adım.. Harekete geç! 🚀'
                  ) : (
                    lang === 'ar' ? 'ابدأ التخطيط وأضف مهاماً ليومك! 💡' : 'Planlamaya başla ve görevler ekle! 💡'
                  )}
                </span>
              </div>
            </div>

            {tasks.length > 0 ? (
              <div className="space-y-2 max-h-56 overflow-y-auto scrollbar-thin">
                {tasks.slice(0, 5).map(tk => (
                  <div 
                    key={tk.id}
                    onClick={() => setActiveTab('planner')}
                    className="p-3 bg-slate-950/60 border border-slate-900 rounded-xl hover:border-slate-750 transition flex items-start gap-2.5 cursor-pointer"
                  >
                    <span className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${
                      tk.priority === 'high' ? 'bg-rose-500' : tk.priority === 'medium' ? 'bg-amber-500' : 'bg-slate-500'
                    }`} />
                    <div className="space-y-0.5 min-w-0">
                      <h4 className="text-xs font-bold text-slate-200 truncate leading-tight">
                        {tk.title}
                      </h4>
                      {tk.dueDate && (
                        <span className="text-[9.5px] text-slate-500 font-mono block">
                          {tk.dueDate} {tk.dueTime ? `| ${tk.dueTime}` : ''}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-6 space-y-3">
                <p className="text-[11px] text-slate-400">{t.noTasksToday}</p>
                <button
                  onClick={() => setActiveTab('planner')}
                  className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[10px] rounded-lg transition cursor-pointer"
                >
                  {t.addTask}
                </button>
              </div>
            )}
          </div>

          {/* Bento Block 5: Logistics & Stock Alerts */}
          <div className="bg-[#0c1220] border border-slate-800 rounded-3xl p-5 shadow-xl space-y-4">
            <h3 className="text-sm font-black text-slate-200 font-serif flex items-center gap-1.5 text-pink-400">
              <Package className="w-4 h-4" />
              {t.lowStockWarning}
            </h3>

            {lowStockResources.length > 0 ? (
              <div className="space-y-2">
                {lowStockResources.map((res, i) => (
                  <div key={i} className="p-2.5 bg-rose-500/5 border border-rose-500/20 rounded-xl flex justify-between items-center text-[11px] font-bold text-rose-300">
                    <span className="truncate max-w-[150px]">{res.name}</span>
                    <span className="bg-rose-500/10 border border-rose-500/20 px-2 py-0.5 rounded-md text-[10px]">
                      {res.qty === 0 ? t.stockOut : `${t.lowStock} (${res.qty} ${res.unit})`}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-3 bg-emerald-500/5 border border-emerald-500/15 rounded-xl">
                <p className="text-xs text-emerald-400 leading-relaxed font-semibold">
                  {t.allGood}
                </p>
              </div>
            )}

            <button
              onClick={() => setActiveTab('sooq')}
              className="w-full py-2 bg-slate-950 hover:bg-slate-900 border border-slate-800 text-slate-300 hover:text-slate-100 rounded-xl text-[11px] font-bold transition flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              {t.gotoSooq}
            </button>
          </div>

        </div>

      </div>

      <CopyrightBadge lang={lang} />

    </div>
  );
}
