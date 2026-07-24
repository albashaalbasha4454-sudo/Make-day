import React, { useState, useEffect } from 'react';
import { Poem, SleepLog, SleepScheduleGoal, Task, Note, BookProduct, BookOrder } from './types';
import PoemDiwan from './components/PoemDiwan';
import SleepManager from './components/SleepManager';
import DayPlanner from './components/DayPlanner';
import SooqFourPillars from './components/SooqFourPillars';
import DataBackupAndImport from './components/DataBackupAndImport';
import AdvancedSearch from './components/AdvancedSearch';
import OperationsManager from './components/OperationsManager';
import PublishingManager from './components/PublishingManager';
import OverviewDashboard from './components/OverviewDashboard';
import SaaSInvestmentPortal from './components/SaaSInvestmentPortal';
import ContentTagManager from './components/ContentTagManager';
import { BookOpen, Moon, Calendar, HardDrive, Sparkles, RefreshCw, ShoppingBag, Search, Briefcase, TrendingUp, Globe, Compass, Tag } from 'lucide-react';
import { motion } from 'motion/react';

// Seeding standard classical data for premium user experience on first load
const SEED_POEMS: Poem[] = [
  {
    id: 'seed-poem-1',
    title: 'على قدر أهل العزم تأتي العزائمُ',
    description: 'من عيون الشعر العربي لأبي الطيب المتنبي يمدح فيها سيف الدولة البطل الحربي التاريخي.',
    category: 'فخر',
    poet: 'أبو الطيب المتنبي',
    meter: 'الطويل',
    rhyme: 'م',
    alignmentStyle: 'centered',
    fontFamily: 'Amiri',
    fontSize: 'xl',
    borderColor: 'border-amber-700/30',
    verses: [
      { id: 'v1', sadr: 'على قَدْرِ أهْلِ العَزْم تأتي العَزائِمُ', ajuz: 'وتأتي علَى قَدْرِ الكِرامِ المَكارِمُ', order: 1 },
      { id: 'v2', sadr: 'وتَعْظُمُ في عَينِ الصّغيرِ صغارُها', ajuz: 'وتَصْغُرُ في عَينِ العَظيمِ العَظائِمُ', order: 2 },
      { id: 'v3', sadr: 'يُكلّفُ سيفُ الدّوْلَةِ الجيشَ هَمّهُ', ajuz: 'وقَدْ عَجِزَتْ عنهُ الجُيوشُ الخَضارِمُ', order: 3 },
      { id: 'v4', sadr: 'هَلِ الحَدَثُ الحَمْراءُ تَعْرِفُ لَوْنَها', ajuz: 'وتَعْلَمُ أيُّ السَّاقِيَيْنِ الغَمائِمُ', order: 4 }
    ],
    createdAt: new Date().toISOString()
  }
];

const SEED_SLEEP_LOGS: SleepLog[] = [
  {
    id: 'seed-sleep-1',
    date: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString().split('T')[0], // yesterday
    sleepTime: '22:30',
    wakeTime: '06:00',
    duration: 7.5,
    quality: 5,
    factors: ['reading', 'dark_room', 'exercise'],
    notes: 'استيقظت بنشاط وتأمل قل نظيره، وكتبت مطلع قصيدتي الجديدة.'
  },
  {
    id: 'seed-sleep-2',
    date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 2 days ago
    sleepTime: '23:15',
    wakeTime: '06:45',
    duration: 7.5,
    quality: 4,
    factors: ['caffeine', 'reading'],
    notes: 'أثر الكافيين المتأخر على سرعة استغراقي بالنوم، لكن الساعات كافية.'
  }
];

const DEFAULT_SLEEP_GOAL: SleepScheduleGoal = {
  bedtimeGoal: '22:30',
  wakeGoal: '06:00',
  remCyclesGoal: 5
};

const SEED_TASKS: Task[] = [
  {
    id: 'seed-task-1',
    title: 'تنظيم ديوان قصائد هذا الأسبوع وتنسيقها وتصدير النص',
    description: 'قراءة وتنظيم الهيكل التعبيري وصياغة صدر وعجز الأبيات المضافة حديثاً.',
    priority: 'high',
    status: 'todo',
    category: 'poems',
    dueDate: new Date().toISOString().split('T')[0],
    dueTime: '17:00'
  },
  {
    id: 'seed-task-2',
    title: 'تهيئة بيئة النوم وتجربة حاسبة دورات النوم (الـ REM)',
    description: 'إغلاق الشاشة قبل 14 دقيقة من موعد النوم المستهدف لاختبار مؤشر الاسترخاء.',
    priority: 'medium',
    status: 'completed',
    category: 'personal',
    dueDate: new Date().toISOString().split('T')[0],
    dueTime: '22:15'
  }
];

const SEED_NOTES: Note[] = [
  {
    id: 'seed-note-1',
    title: 'موازنة دورات المنام والخط الرشيق للقصيدة',
    content: 'يقول الشاعر الجاهلي أن صفاء النوم يفسح منابع البديهة. عندما حسبت مواقيت نومي بـ 5 دورات كاملة (7.5 ساعة) لاحظت ثبات دندنة الأوزان من بحور الشعر صباح اليوم التالي. ينبغي الاستمرار برياضة المشي وصياغة الأبيات عصراً.',
    category: 'تأملات',
    color: 'bg-amber-50 border-amber-305',
    updatedAt: new Date().toISOString()
  }
];

const SEED_PRODUCTS: BookProduct[] = [
  {
    id: 'seed-prod-1',
    title: 'ديوان أبي الطيب المتنبي (شرح العكبري)',
    author: 'أبو الطيب المتنبي (تحقيق نخبة الأدباء)',
    price: 120.0,
    category: 'دواوين الشعر',
    stock: 15,
    description: 'ديوان شاعر العربية الأكبر شامل الشروح والموازنة وقصائد السيفيات والخمريات والفخر البليغ.',
    coverColor: 'bg-emerald-750 text-emerald-100 border-emerald-800',
    createdAt: new Date().toISOString()
  },
  {
    id: 'seed-prod-2',
    title: 'رسالة الغفران مع شرح مبسط',
    author: 'أبو العلاء المعري',
    price: 85.5,
    category: 'فلسفة وأدب',
    stock: 8,
    description: 'أعظم ملحمة خيالية فلسفية في الأدب العربي، تحكي رحلة خيالية لشاعر في الآخرة ومجالسة الكهنة الفصحاء.',
    coverColor: 'bg-amber-750 text-amber-100 border-amber-800',
    createdAt: new Date().toISOString()
  },
  {
    id: 'seed-prod-3',
    title: 'كتاب الأغاني (مختصر تراثي ملون)',
    author: 'أبو الفرج الأصفهاني',
    price: 210.0,
    category: 'تاريخ وتراث',
    stock: 2,
    description: 'صفوة حكايات العرب وأخبار قاصي الشام قديماً ومجالس الرواة ومصطلحات الدندنة وشعر الغناء.',
    coverColor: 'bg-indigo-750 text-indigo-100 border-indigo-800',
    createdAt: new Date().toISOString()
  },
  {
    id: 'seed-prod-4',
    title: 'مقدمة ابن خلدون (طبعة محققة منقحة)',
    author: 'عبد الرحمن بن خلدون',
    price: 145.0,
    category: 'تاريخ وتراث',
    stock: 12,
    description: 'تأسيس فلسفة العمران البشري وعلم الاجتماع وقوانين قيام الدول وسقوط الهمج ومراتب النظم.',
    coverColor: 'bg-slate-750 text-slate-100 border-slate-900',
    createdAt: new Date().toISOString()
  }
];

const SEED_ORDERS: BookOrder[] = [
  {
    id: 'seed-ord-1',
    customerName: 'سليمان الرومي',
    customerPhone: '+966501234567',
    items: [
      { productId: 'seed-prod-1', quantity: 1, priceAtOrder: 120.0, titleSnapshot: 'ديوان أبي الطيب المتنبي (شرح العكبري)' },
      { productId: 'seed-prod-4', quantity: 1, priceAtOrder: 145.0, titleSnapshot: 'مقدمة ابن خلدون (طبعة محققة منقحة)' }
    ],
    totalAmount: 265.0,
    status: 'completed',
    orderDate: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString().split('T')[0], // yesterday
    notes: 'توصيل لباب المنزل بحي الملز بالرياض.'
  },
  {
    id: 'seed-ord-2',
    customerName: 'الخنساء البغدادي',
    customerPhone: '+964770112233',
    items: [
      { productId: 'seed-prod-2', quantity: 1, priceAtOrder: 85.5, titleSnapshot: 'رسالة الغفران مع شرح مبسط' }
    ],
    totalAmount: 85.5,
    status: 'pending',
    orderDate: new Date().toISOString().split('T')[0], // today
    notes: 'الرجاء الكتابة على المغلف "هدية خاصة لنادي الأدب العربي وعشاق القوافي".'
  }
];

const appTranslations = {
  ar: {
    title: "سُوقُ الْكِتَابِ وَالدِّيوَانُ الأَدَبِيُّ",
    subtitle: "مِنَصَّةٌ ثَقَافِيَّةٌ رَقْمِيَّةٌ لِتَسْوِيقِ الْكُتُبِ، نَظْمِ الشِّعْرِ الْعَرُوضِيِّ، تَنْسِيقِ جَوْدَةِ النَّوْمِ، وَإِدَارَةِ السَّكِينَةِ",
    calendar: "التاريخ الحالي",
    overview: "الرئيسية",
    diwan: "ديوان القصائد",
    sleep: "تنسيق المنام",
    planner: "المفكرة وتنظيم اليوم",
    sooq: "سوق الكتاب",
    operations: "العمليات والأصول",
    publishing: "التقارير والنشر",
    saas_portal: "بوابة الاستثمار والمشاريع 📈",
    backup: "الملفات والاحتياط",
    search: "البحث المتقدم",
  },
  tr: {
    title: "Edebî Kitap Pazarı ve Dîvân",
    subtitle: "Kitap Yayıncılığı, Aruz Şiiri Yazımı, Uyku Düzeni Yönetimi ve Dijital Sükûnet Portalı",
    calendar: "Mevcut Tarih",
    overview: "Genel Bakış",
    diwan: "Divan Şiirleri",
    sleep: "Menam Düzeni",
    planner: "Ajanda & Planlayıcı",
    sooq: "Kitap Pazarı",
    operations: "Operasyon & Standartlar",
    publishing: "Raporlar ve Yayın",
    saas_portal: "Yatırım & Projeler 📈",
    backup: "Yedekle & Aktar",
    search: "Gelişmiş Arama",
  }
};

const LITERARY_QUOTES = [
  { text: "إِذَا نَامَ غِرٌّ فِي الْقَصَائِدِ فَاسْتَفِقْ، فَإِنَّ طَرِيقَ الشِّعْرِ لِلْفِكْرِ يَقْظَانُ.", author: "حكمة الديوان" },
  { text: "يَا نَائِمَ اللَّيْلِ كَيْفَ النَّوْمُ بَيْنَهُمَا؟ قَدْ سُهِّدَتْ أَعْيُنٌ تَرْعَى سَنَا الْقَلَمِ.", author: "حكمة الأثر" },
  { text: "الْمَنَامُ رِسَالَةُ الرُّوحِ، وَالدِّيوَانُ تَرْجَمَتُهَا الْبَلِيغَةُ.", author: "حكمة السلف" },
  { text: "عَلَى قَدْرِ أَهْلِ الْعَزْمِ تَأْتِي الْعَزَائِمُ، وَعَلَى قَدْرِ صَفَاءِ الْفِكْرِ تَعْذُو الْقَصَائِدُ.", author: "أبو الطيب المتنبي" },
  { text: "خَيَالٌ تَجَلَّى فِي الْمَنَامِ فَأَيْقَظَا، هُمُومَ فُؤَادٍ كَانَ بِالْحُبِّ مَوْعِظَا.", author: "ابن الفارض" },
  { text: "نَظْمُ بَيْتٍ مِنَ الشِّعْرِ حِكْمَةٌ، وَحِسَابُ سَاعَاتِ السَّكِينَةِ نِعْمَةٌ.", author: "فيلسوف المعرة" },
  { text: "النَّوْمُ سُلْطَانٌ وَلَكِنَّ الْبَيَانَ لَهُ مَقَامٌ يَفُوقُ السَّلَاطِينَ.", author: "الأصمعي" },
  { text: "أَرَقٌ عَلَى أَرَقٍ وَمِثْلِي يَأْرَقُ، وَجَوًى يَزِيدُ وَعَبْرَةٌ تَتَرَقْرَقُ.", author: "أبو الطيب المتنبي" },
  { text: "سَكَنَ اللَّيْلُ وَأَغْوَى جَفْنَنَا، طَيْفُ حُلْمٍ مِنْ تَبَارِيحِ الْغِنَا.", author: "صاحب الديوان" },
  { text: "مَنْ لَمْ يُرَتِّبْ مَنَامَهُ ضَاعَ يَوْمُهُ، وَمَنْ لَمْ يُقَيِّدْ قَصِيدَهُ ضَاعَ فِكْرُهُ.", author: "وصية حكيم" },
  { text: "رَعَاهُ اللَّهُ مِنْ لَيْلٍ كَأَنَّ نُجُومَهُ، قَصَائِدُ نَظْمٍ لَا تَمَلُّ وَتَسْهَدُ.", author: "ابن الرومي" },
  { text: "إِذَا صَفَتْ أَوْقَاتُ النَّوْمِ سَهُلَتْ أَوْزَانُ النَّظْمِ.", author: "الخليل بن أحمد" },
  { text: "الْأَحْلَامُ تَنْسِجُ مَا عَجِزَتْ عَنْهُ الْيَقَظَةُ، وَالدِّيوَانُ يُخَلِّدُ الْأَثَرَ.", author: "حكمة قديمة" },
  { text: "فِي سُكُونِ الْمَنَامِ تَلْتَقِي نُفُوسُ الْأُدَبَاءِ بِمَلَائِكَةِ الْإِلْهَامِ.", author: "جبران خليل جبران" },
  { text: "الْفِكْرُ حُرٌّ وَالْمَنَامُ بَوَّابَتُهُ، وَالْقَلَمُ حَارِسٌ لَا يَنَامُ.", author: "مصطفى صادق الرافعي" },
  { text: "أَقَلُّ النَّوْمِ لِلْأَدِيبِ تَبَصُّرٌ، وَأَفْضَلُهُ لِلْبَدَنِ سَكِينَةٌ وَعَافِيَةٌ.", author: "ابن سينا" },
  { text: "أَبْيَاتُ الشِّعْرِ أَرْوَاحٌ سَافَرَت| فِي الْمَنَامِ ثُمَّ اسْتَقَرَّتْ عَلَى الْوَرَقِ.", author: "صوفي عارف" },
  { text: "رَتِّبْ مَنَامَكَ كَمَا تُرَتِّبُ أَفْكارَ دِيوَانِكَ، تَكُنْ صَنِيعَةَ أَيَّامِكَ مَهْدِيَّةً.", author: "أبو العتاهية" },
  { text: "فِي كُلِّ غَفْوَةٍ سَرِيرَةٌ لَا تَزُولُ، وَفِي كُلِّ بَيْتٍ بَلَاغَةٌ لَا تَحُولُ.", author: "البحتري" },
  { text: "الْقَصِيدَةُ مَنَامٌ طَوِيلٌ نَحْلُمُهُ وَنَحْنُ فِي أَتَمِّ الْيَقَظَةِ.", author: "جرير" }
];

export default function App() {
  const [activeTab, setActiveTab] = useState<'overview' | 'diwan' | 'sleep' | 'planner' | 'sooq' | 'operations' | 'publishing' | 'saas_portal' | 'backup' | 'search' | 'tags'>('overview');
  const [lang, setLang] = useState<'ar' | 'tr'>('ar');

  const [currentQuote, setCurrentQuote] = useState(() => {
    const randomIndex = Math.floor(Math.random() * LITERARY_QUOTES.length);
    return LITERARY_QUOTES[randomIndex];
  });

  const rotateQuote = () => {
    let nextIndex;
    do {
      nextIndex = Math.floor(Math.random() * LITERARY_QUOTES.length);
    } while (LITERARY_QUOTES[nextIndex].text === currentQuote.text && LITERARY_QUOTES.length > 1);
    setCurrentQuote(LITERARY_QUOTES[nextIndex]);
  };

  const getFormattedDate = (l: 'ar' | 'tr') => {
    const options: Intl.DateTimeFormatOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return new Date().toLocaleDateString(l === 'ar' ? 'ar-EG' : 'tr-TR', options);
  };

  // Jump/Navigate state handles for search links
  const [initialDiwanPoemId, setInitialDiwanPoemId] = useState<string | null>(null);
  const [initialPlannerSubTab, setInitialPlannerSubTab] = useState<'tasks' | 'notes' | 'day-hours' | undefined>(undefined);
  const [highlightedPlannerId, setHighlightedPlannerId] = useState<string | null>(null);

  const handleSearchNavigate = (tab: 'diwan' | 'sleep' | 'planner' | 'sooq' | 'backup', subTab?: string, id?: string) => {
    if (tab === 'diwan' && id) {
      setInitialDiwanPoemId(id);
    } else if (tab === 'planner' && id) {
      setInitialPlannerSubTab(subTab as 'tasks' | 'notes' | 'day-hours');
      setHighlightedPlannerId(id);
      
      setTimeout(() => {
        setHighlightedPlannerId(null);
      }, 5000);
    }
    setActiveTab(tab);
  };

  // Core Application Data states
  const [poems, setPoems] = useState<Poem[]>([]);
  const [sleepLogs, setSleepLogs] = useState<SleepLog[]>([]);
  const [sleepGoal, setSleepGoal] = useState<SleepScheduleGoal>(DEFAULT_SLEEP_GOAL);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [notes, setNotes] = useState<Note[]>([]);
  const [products, setProducts] = useState<BookProduct[]>([]);
  const [orders, setOrders] = useState<BookOrder[]>([]);

  // Load state from localStorage on init
  useEffect(() => {
    const savedPoems = localStorage.getItem('diwan_and_sleep_poems');
    const savedSleepLogs = localStorage.getItem('diwan_and_sleep_logs');
    const savedSleepGoal = localStorage.getItem('diwan_and_sleep_goal');
    const savedTasks = localStorage.getItem('diwan_and_sleep_tasks');
    const savedNotes = localStorage.getItem('diwan_and_sleep_notes');
    const savedProducts = localStorage.getItem('diwan_and_sleep_products');
    const savedOrders = localStorage.getItem('diwan_and_sleep_orders');

    if (savedPoems) {
      try { setPoems(JSON.parse(savedPoems)); } catch (e) { setPoems(SEED_POEMS); }
    } else {
      setPoems(SEED_POEMS);
    }

    if (savedSleepLogs) {
      try { setSleepLogs(JSON.parse(savedSleepLogs)); } catch (e) { setSleepLogs(SEED_SLEEP_LOGS); }
    } else {
      setSleepLogs(SEED_SLEEP_LOGS);
    }

    if (savedSleepGoal) {
      try { setSleepGoal(JSON.parse(savedSleepGoal)); } catch (e) { setSleepGoal(DEFAULT_SLEEP_GOAL); }
    } else {
      setSleepGoal(DEFAULT_SLEEP_GOAL);
    }

    if (savedTasks) {
      try { setTasks(JSON.parse(savedTasks)); } catch (e) { setTasks(SEED_TASKS); }
    } else {
      setTasks(SEED_TASKS);
    }

    if (savedNotes) {
      try { setNotes(JSON.parse(savedNotes)); } catch (e) { setNotes(SEED_NOTES); }
    } else {
      setNotes(SEED_NOTES);
    }

    if (savedProducts) {
      try { setProducts(JSON.parse(savedProducts)); } catch (e) { setProducts(SEED_PRODUCTS); }
    } else {
      setProducts(SEED_PRODUCTS);
    }

    if (savedOrders) {
      try { setOrders(JSON.parse(savedOrders)); } catch (e) { setOrders(SEED_ORDERS); }
    } else {
      setOrders(SEED_ORDERS);
    }
  }, []);

  // Save changes to localStorage
  useEffect(() => {
    if (poems.length > 0) {
      localStorage.setItem('diwan_and_sleep_poems', JSON.stringify(poems));
    }
  }, [poems]);

  useEffect(() => {
    if (sleepLogs.length > 0) {
      localStorage.setItem('diwan_and_sleep_logs', JSON.stringify(sleepLogs));
    }
  }, [sleepLogs]);

  useEffect(() => {
    localStorage.setItem('diwan_and_sleep_goal', JSON.stringify(sleepGoal));
  }, [sleepGoal]);

  useEffect(() => {
    if (tasks.length > 0) {
      localStorage.setItem('diwan_and_sleep_tasks', JSON.stringify(tasks));
    }
  }, [tasks]);

  useEffect(() => {
    if (notes.length > 0) {
      localStorage.setItem('diwan_and_sleep_notes', JSON.stringify(notes));
    }
  }, [notes]);

  useEffect(() => {
    if (products.length > 0) {
      localStorage.setItem('diwan_and_sleep_products', JSON.stringify(products));
    }
  }, [products]);

  useEffect(() => {
    if (orders.length > 0) {
      localStorage.setItem('diwan_and_sleep_orders', JSON.stringify(orders));
    }
  }, [orders]);

  const handleResetData = () => {
    if (confirm('تنبيه: هل ترغب حقاً في استعادة بذور البيانات النموذجية والتراجع عن جميع التغييرات الحالية؟ سيتم تفريغ التخزين المحلي كليّاً.')) {
      localStorage.clear();
      setPoems(SEED_POEMS);
      setSleepLogs(SEED_SLEEP_LOGS);
      setSleepGoal(DEFAULT_SLEEP_GOAL);
      setTasks(SEED_TASKS);
      setNotes(SEED_NOTES);
      setProducts(SEED_PRODUCTS);
      setOrders(SEED_ORDERS);
      window.location.reload();
    }
  };

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 flex flex-col justify-between" dir="rtl">
      
      {/* Dynamic Upper Crown Accent Border */}
      <div className="h-1.5 w-full bg-gradient-to-r from-cyan-600 via-sky-400 to-amber-500" />

      {/* Primary Header Section */}
      <header className="bg-[#0e1726]/85 backdrop-blur-md border-b border-slate-800 sticky top-0 z-30 shadow-[0_4px_30px_rgba(0,0,0,0.4)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            
            {/* Elegant Arabian Logo and Title line */}
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-cyan-500/20 to-sky-500/20 border border-sky-500/40 flex items-center justify-center text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.25)] font-serif text-2xl font-black">
                ۞
              </div>
              <div>
                <h1 className="font-serif text-xl sm:text-2xl text-transparent bg-clip-text bg-gradient-to-r from-slate-50 via-slate-100 to-slate-200 font-bold tracking-tight">
                  {appTranslations[lang].title}
                </h1>
                <p className="text-[10px] text-cyan-400 font-medium">
                  {appTranslations[lang].subtitle}
                </p>
              </div>
            </div>

            {/* Premium Center Arabic Tabs Switcher */}
            <nav className="hidden xl:flex gap-1 p-1 bg-slate-950/60 border border-slate-800/80 rounded-xl max-w-full overflow-x-auto scrollbar-none" id="nav-tabs-desktop">
              <button
                onClick={() => setActiveTab('overview')}
                className={`flex items-center gap-1 px-3 py-2 rounded-lg text-[11px] font-bold transition-all cursor-pointer whitespace-nowrap ${
                  activeTab === 'overview' 
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/35 shadow-[0_0_15px_rgba(245,158,11,0.15)]' 
                    : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
                }`}
              >
                <Compass className="w-3.5 h-3.5 text-amber-400" />
                {appTranslations[lang].overview}
              </button>

              <button
                onClick={() => setActiveTab('diwan')}
                className={`flex items-center gap-1 px-3 py-2 rounded-lg text-[11px] font-bold transition-all cursor-pointer whitespace-nowrap ${
                  activeTab === 'diwan' 
                    ? 'bg-sky-500/20 text-sky-300 border border-sky-500/35 shadow-[0_0_15px_rgba(14,165,233,0.15)]' 
                    : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5 text-sky-400" />
                {appTranslations[lang].diwan}
              </button>

              <button
                onClick={() => setActiveTab('sleep')}
                className={`flex items-center gap-1 px-3 py-2 rounded-lg text-[11px] font-bold transition-all cursor-pointer whitespace-nowrap ${
                  activeTab === 'sleep' 
                    ? 'bg-sky-500/20 text-sky-300 border border-sky-500/35 shadow-[0_0_15px_rgba(14,165,233,0.15)]' 
                    : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
                }`}
              >
                <Moon className="w-3.5 h-3.5 text-purple-400" />
                {appTranslations[lang].sleep}
              </button>

              <button
                onClick={() => setActiveTab('planner')}
                className={`flex items-center gap-1 px-3 py-2 rounded-lg text-[11px] font-bold transition-all cursor-pointer whitespace-nowrap ${
                  activeTab === 'planner' 
                    ? 'bg-sky-500/20 text-sky-300 border border-sky-500/35 shadow-[0_0_15px_rgba(14,165,233,0.15)]' 
                    : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
                }`}
              >
                <Calendar className="w-3.5 h-3.5 text-emerald-400" />
                {appTranslations[lang].planner}
              </button>

              <button
                onClick={() => setActiveTab('sooq')}
                className={`flex items-center gap-1 px-3 py-2 rounded-lg text-[11px] font-bold transition-all cursor-pointer whitespace-nowrap ${
                  activeTab === 'sooq' 
                    ? 'bg-sky-500/20 text-sky-300 border border-sky-500/35 shadow-[0_0_15px_rgba(14,165,233,0.15)]' 
                    : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
                }`}
              >
                <ShoppingBag className="w-3.5 h-3.5 text-pink-400" />
                {appTranslations[lang].sooq}
              </button>

              <button
                onClick={() => setActiveTab('operations')}
                className={`flex items-center gap-1 px-3 py-2 rounded-lg text-[11px] font-bold transition-all cursor-pointer whitespace-nowrap ${
                  activeTab === 'operations' 
                    ? 'bg-sky-500/20 text-sky-300 border border-sky-500/35 shadow-[0_0_15px_rgba(14,165,233,0.15)]' 
                    : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
                }`}
              >
                <Briefcase className="w-3.5 h-3.5 text-cyan-400" />
                {appTranslations[lang].operations}
              </button>

              <button
                onClick={() => setActiveTab('publishing')}
                className={`flex items-center gap-1 px-3 py-2 rounded-lg text-[11px] font-bold transition-all cursor-pointer whitespace-nowrap ${
                  activeTab === 'publishing' 
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/35 shadow-[0_0_15px_rgba(245,158,11,0.15)]' 
                    : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
                }`}
              >
                <TrendingUp className="w-3.5 h-3.5 text-amber-400" />
                {appTranslations[lang].publishing}
              </button>

              <button
                onClick={() => setActiveTab('saas_portal')}
                className={`flex items-center gap-1 px-3 py-2 rounded-lg text-[11px] font-bold transition-all cursor-pointer whitespace-nowrap ${
                  activeTab === 'saas_portal' 
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/35 shadow-[0_0_15px_rgba(245,158,11,0.15)]' 
                    : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
                }`}
              >
                <TrendingUp className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
                {appTranslations[lang].saas_portal}
              </button>

              <button
                onClick={() => setActiveTab('backup')}
                className={`flex items-center gap-1 px-3 py-2 rounded-lg text-[11px] font-bold transition-all cursor-pointer whitespace-nowrap ${
                  activeTab === 'backup' 
                    ? 'bg-sky-500/20 text-sky-300 border border-sky-500/35 shadow-[0_0_15px_rgba(14,165,233,0.15)]' 
                    : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
                }`}
              >
                <HardDrive className="w-3.5 h-3.5 text-sky-400" />
                {appTranslations[lang].backup}
              </button>

              <button
                onClick={() => setActiveTab('search')}
                className={`flex items-center gap-1 px-3 py-2 rounded-lg text-[11px] font-bold transition-all cursor-pointer whitespace-nowrap ${
                  activeTab === 'search' 
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/35 shadow-[0_0_15px_rgba(245,158,11,0.15)]' 
                    : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
                }`}
              >
                <Search className="w-3.5 h-3.5 text-amber-400" />
                {appTranslations[lang].search}
              </button>
            </nav>

            {/* Quick Actions / Language toggle / Reset system state */}
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setLang(l => l === 'ar' ? 'tr' : 'ar')}
                title={lang === 'ar' ? 'Dil seçeneğini Türkçe yap' : 'العربية إلى تحويل'}
                className="p-2 border border-slate-800 hover:border-cyan-500/50 bg-[#111827] text-slate-400 hover:text-cyan-400 rounded-xl transition shadow-md flex items-center gap-1 cursor-pointer"
              >
                <Globe className="w-4 h-4 text-cyan-400" />
                <span className="text-[10px] font-bold font-mono">{lang.toUpperCase()}</span>
              </button>

              <button
                onClick={handleResetData}
                title="استعادة البثور الافتراضية للديوان"
                className="p-2 border border-slate-800 hover:border-sky-500/50 bg-[#111827] text-slate-400 hover:text-sky-400 rounded-xl transition shadow-md"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
              
              <div className="hidden sm:flex flex-col items-end text-right">
                <span className="text-[9px] text-slate-500 font-mono">{appTranslations[lang].calendar}</span>
                <span className="text-xs font-serif text-sky-400 font-bold">{getFormattedDate(lang)}</span>
              </div>
            </div>

          </div>
        </div>
      </header>

      {/* Mobile Sticky Tab Navigation bar */}
      <nav className="md:hidden flex overflow-x-auto gap-1 p-1.5 bg-[#0e1726]/90 backdrop-blur-md border-b border-slate-800 sticky top-20 z-20 shadow-lg scrollbar-none" id="nav-tabs-mobile">
        <button
          onClick={() => setActiveTab('overview')}
          className={`flex-shrink-0 flex flex-col items-center justify-center px-3 py-1.5 rounded-lg text-[10px] font-bold transition min-w-[75px] ${
            activeTab === 'overview' ? 'text-amber-400 bg-amber-950/40 border border-amber-500/20' : 'text-slate-400 hover:bg-slate-900'
          }`}
        >
          <Compass className="w-4 h-4 mb-1 text-amber-500" />
          {appTranslations[lang].overview}
        </button>

        <button
          onClick={() => setActiveTab('diwan')}
          className={`flex-shrink-0 flex flex-col items-center justify-center px-3 py-1.5 rounded-lg text-[10px] font-bold transition min-w-[75px] ${
            activeTab === 'diwan' ? 'text-sky-400 bg-sky-950/40 border border-sky-500/20' : 'text-slate-400 hover:bg-slate-900'
          }`}
        >
          <BookOpen className="w-4 h-4 mb-1 text-sky-500" />
          {appTranslations[lang].diwan.split(' ')[0]}
        </button>

        <button
          onClick={() => setActiveTab('sleep')}
          className={`flex-shrink-0 flex flex-col items-center justify-center px-3 py-1.5 rounded-lg text-[10px] font-bold transition min-w-[75px] ${
            activeTab === 'sleep' ? 'text-sky-400 bg-sky-950/40 border border-sky-500/20' : 'text-slate-400 hover:bg-slate-900'
          }`}
        >
          <Moon className="w-4 h-4 mb-1 text-sky-500" />
          {appTranslations[lang].sleep.split(' ')[0]}
        </button>

        <button
          onClick={() => setActiveTab('planner')}
          className={`flex-shrink-0 flex flex-col items-center justify-center px-3 py-1.5 rounded-lg text-[10px] font-bold transition min-w-[75px] ${
            activeTab === 'planner' ? 'text-sky-400 bg-sky-950/40 border border-sky-500/20' : 'text-slate-400 hover:bg-slate-900'
          }`}
        >
          <Calendar className="w-4 h-4 mb-1 text-sky-500" />
          {appTranslations[lang].planner.split(' ')[0]}
        </button>

        <button
          onClick={() => setActiveTab('sooq')}
          className={`flex-shrink-0 flex flex-col items-center justify-center px-3 py-1.5 rounded-lg text-[10px] font-bold transition min-w-[75px] ${
            activeTab === 'sooq' ? 'text-sky-400 bg-sky-950/40 border border-sky-500/20' : 'text-slate-400 hover:bg-slate-900'
          }`}
        >
          <ShoppingBag className="w-4 h-4 mb-1 text-sky-500" />
          {appTranslations[lang].sooq.split(' ')[0]}
        </button>

        <button
          onClick={() => setActiveTab('operations')}
          className={`flex-shrink-0 flex flex-col items-center justify-center px-3 py-1.5 rounded-lg text-[10px] font-bold transition min-w-[75px] ${
            activeTab === 'operations' ? 'text-sky-400 bg-[#0ea5e9]/10 border border-[#0ea5e9]/20' : 'text-slate-400 hover:bg-slate-900'
          }`}
        >
          <Briefcase className="w-4 h-4 mb-1 text-cyan-400" />
          {lang === 'ar' ? 'العمليات' : 'Operasyon'}
        </button>

        <button
          onClick={() => setActiveTab('publishing')}
          className={`flex-shrink-0 flex flex-col items-center justify-center px-3 py-1.5 rounded-lg text-[10px] font-bold transition min-w-[75px] ${
            activeTab === 'publishing' ? 'text-amber-400 bg-amber-950/40 border border-amber-500/20' : 'text-slate-400 hover:bg-slate-900'
          }`}
        >
          <TrendingUp className="w-4 h-4 mb-1 text-amber-500" />
          {lang === 'ar' ? 'التقارير' : 'Raporlar'}
        </button>

        <button
          onClick={() => setActiveTab('saas_portal')}
          className={`flex-shrink-0 flex flex-col items-center justify-center px-3 py-1.5 rounded-lg text-[10px] font-bold transition min-w-[75px] ${
            activeTab === 'saas_portal' ? 'text-amber-400 bg-amber-950/40 border border-amber-500/20' : 'text-slate-400 hover:bg-slate-900'
          }`}
        >
          <TrendingUp className="w-4 h-4 mb-1 text-amber-500 animate-pulse" />
          {lang === 'ar' ? 'الاستثمار' : 'Yatırım'}
        </button>

        <button
          onClick={() => setActiveTab('backup')}
          className={`flex-shrink-0 flex flex-col items-center justify-center px-3 py-1.5 rounded-lg text-[10px] font-bold transition min-w-[75px] ${
            activeTab === 'backup' ? 'text-sky-400 bg-sky-950/40 border border-sky-500/20' : 'text-slate-400 hover:bg-slate-900'
          }`}
        >
          <HardDrive className="w-4 h-4 mb-1 text-sky-500" />
          {appTranslations[lang].backup.split(' ')[0]}
        </button>

        <button
          onClick={() => setActiveTab('tags')}
          className={`flex-shrink-0 flex flex-col items-center justify-center px-3 py-1.5 rounded-lg text-[10px] font-bold transition min-w-[75px] ${
            activeTab === 'tags' ? 'text-sky-400 bg-sky-950/40 border border-sky-500/20' : 'text-slate-400 hover:bg-slate-900'
          }`}
        >
          <Tag className="w-4 h-4 mb-1 text-sky-400" />
          {lang === 'ar' ? 'التصنيف والوسوم' : 'Etiketler'}
        </button>

        <button
          onClick={() => setActiveTab('search')}
          className={`flex-shrink-0 flex flex-col items-center justify-center px-3 py-1.5 rounded-lg text-[10px] font-bold transition min-w-[75px] ${
            activeTab === 'search' ? 'text-amber-400 bg-amber-950/40 border border-amber-500/20' : 'text-slate-400 hover:bg-slate-900'
          }`}
        >
          <Search className="w-4 h-4 mb-1 text-amber-600" />
          {appTranslations[lang].search.split(' ')[0]}
        </button>
      </nav>

      {/* Elegant Dynamic Quote Banner (الهمسة الأدبية) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 w-full shrink-0">
        <div className="bg-[#0e1726]/45 border border-slate-800/85 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-2xl pointer-events-none" />
          
          <div className="flex items-center gap-3.5 text-right w-full sm:w-auto">
            <div className="p-2.5 bg-amber-500/10 border border-amber-500/20 text-amber-400 rounded-xl shrink-0">
              <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
            </div>
            <div>
              <span className="text-[9px] sm:text-[10px] text-amber-400 font-bold tracking-widest block mb-1">
                {lang === 'ar' ? '✦ الَهَمْسَةُ الأَدَبِيَّةُ لِلْيَوْمِ ✦' : '✦ GÜNÜN EDEBÎ SÖZÜ ✦'}
              </span>
              <p className="font-serif text-xs sm:text-sm text-slate-200 font-medium leading-relaxed italic">
                "{currentQuote.text}"
              </p>
              <span className="text-[10px] text-slate-500 font-semibold block mt-1 font-serif">
                — {currentQuote.author}
              </span>
            </div>
          </div>

          <button 
            onClick={rotateQuote}
            className="flex-shrink-0 px-3.5 py-2 bg-slate-950 hover:bg-slate-900 border border-slate-800 hover:border-amber-500/30 text-slate-300 hover:text-amber-400 text-[11px] font-bold rounded-xl transition-all flex items-center gap-1.5 cursor-pointer shadow-md"
            title={lang === 'ar' ? 'تحديث الهمسة الأدبية' : 'Sözü Güncelle'}
          >
            <RefreshCw className="w-3.5 h-3.5 text-amber-500 shrink-0" />
            <span>{lang === 'ar' ? 'نفحة جديدة ✨' : 'Yeni Nefes ✨'}</span>
          </button>
        </div>
      </div>

      {/* Main Core Layout Body content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 z-10" id="main-content-area">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          className="h-full"
        >
          {activeTab === 'overview' && (
            <OverviewDashboard
              poems={poems}
              sleepLogs={sleepLogs}
              tasks={tasks}
              notes={notes}
              products={products}
              orders={orders}
              lang={lang}
              setActiveTab={setActiveTab}
            />
          )}

          {activeTab === 'diwan' && (
            <PoemDiwan
              poems={poems}
              setPoems={setPoems}
              initialPoemId={initialDiwanPoemId}
              setInitialPoemId={setInitialDiwanPoemId}
              lang={lang}
            />
          )}

          {activeTab === 'sleep' && (
            <SleepManager
              sleepLogs={sleepLogs}
              setSleepLogs={setSleepLogs}
              sleepGoal={sleepGoal}
              setSleepGoal={setSleepGoal}
              lang={lang}
            />
          )}

          {activeTab === 'planner' && (
            <DayPlanner
              tasks={tasks}
              setTasks={setTasks}
              notes={notes}
              setNotes={setNotes}
              initialSubTab={initialPlannerSubTab}
              highlightedId={highlightedPlannerId}
              setHighlightedId={setHighlightedPlannerId}
              lang={lang}
            />
          )}

          {activeTab === 'sooq' && (
            <SooqFourPillars
              products={products}
              setProducts={setProducts}
              orders={orders}
              setOrders={setOrders}
              lang={lang}
            />
          )}

          {activeTab === 'backup' && (
            <DataBackupAndImport
              poems={poems}
              setPoems={setPoems}
              sleepLogs={sleepLogs}
              setSleepLogs={setSleepLogs}
              sleepGoal={sleepGoal}
              setSleepGoal={setSleepGoal}
              tasks={tasks}
              setTasks={setTasks}
              notes={notes}
              setNotes={setNotes}
              products={products}
              setProducts={setProducts}
              orders={orders}
              setOrders={setOrders}
            />
          )}

          {activeTab === 'operations' && (
            <OperationsManager
              lang={lang}
            />
          )}

          {activeTab === 'publishing' && (
            <PublishingManager
              poems={poems}
              sleepLogs={sleepLogs}
              tasks={tasks}
              notes={notes}
              products={products}
              setProducts={setProducts}
              orders={orders}
              setOrders={setOrders}
              lang={lang}
            />
          )}

          {activeTab === 'search' && (
            <AdvancedSearch
              poems={poems}
              tasks={tasks}
              notes={notes}
              onNavigate={handleSearchNavigate}
            />
          )}

          {activeTab === 'tags' && (
            <ContentTagManager
              poems={poems}
              setPoems={setPoems}
              notes={notes}
              setNotes={setNotes}
              tasks={tasks}
              setTasks={setTasks}
              lang={lang}
            />
          )}

          {activeTab === 'saas_portal' && (
            <SaaSInvestmentPortal lang={lang} />
          )}
        </motion.div>
      </main>

      {/* Traditional Ornate Footer block */}
      <footer className="bg-[#0b101c] border-t border-slate-900 py-8 mt-12 shrink-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="arabesque-divider mb-4">
            <span className="arabesque-flower">⚜  ۞  ⚜</span>
          </div>
          <p className="font-serif text-sm text-slate-300 leading-relaxed font-bold">
            "نَظْمُ الْيَوْمِ يُنِيرُ الْفِكْرَ، وَتَنْسِيقُ الْمَنَامِ يُجَلِّي الْبَيَانَ"
          </p>
          <p className="text-[10px] text-slate-500 mt-2 font-mono">
            الديوان والمنام © {new Date().getFullYear()} - منصة تدوين القصائد وإدارة الملفات واليوميات المتكاملة
          </p>
        </div>
      </footer>

    </div>
  );
}
