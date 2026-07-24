import React, { useState, useEffect } from 'react';
import { PhysicalOperation, MaterialResource, BrandAsset } from '../types';
import { 
  Plus, 
  Trash2, 
  Layers, 
  Tag, 
  Sliders, 
  Check, 
  AlertCircle, 
  Sparkles, 
  Calendar, 
  FolderPlus, 
  Eye, 
  Copy, 
  Briefcase, 
  Bookmark, 
  Palette, 
  Type, 
  HelpCircle,
  Globe
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface OperationsManagerProps {
  lang: 'ar' | 'tr';
}

// Seed data in case local storage is empty
const SEED_OPERATIONS: PhysicalOperation[] = [
  {
    id: 'op-1',
    title: 'تجهيز جناح الدار في معرض الشارقة الدولي للكتاب',
    status: 'urgent',
    date: '2026-08-10',
    description: 'شحن الصناديق الفاخرة، ترتيب أرفف الدواوين، وضبط الهوية البصرية الموحدة للجناح والملصقات الترويجية.',
    assignedResources: ['res-1', 'res-3']
  },
  {
    id: 'op-2',
    title: 'تجليد وتذهيب الدفعة الثالثة من ديوان المتنبي الكوفي',
    status: 'in_progress',
    date: '2026-07-28',
    description: 'تطبيق التجليد الجلدي الفاخر المضغوط حرارياً بنقشات كوفية دقيقة مع طلاء الأطراف بماء الذهب.',
    assignedResources: ['res-2']
  },
  {
    id: 'op-3',
    title: 'توزيع شحنات المطبوعات للمحافظات التركية الجنوبية',
    status: 'planned',
    date: '2026-08-05',
    description: 'تنسيق الطرود وتأكيد العناوين للمكتبات الصديقة في غازي عنتاب وأنطاكيا ومطابقة الشحنات المطبوعة باللغتين.',
    assignedResources: ['res-1']
  }
];

const SEED_RESOURCES: MaterialResource[] = [
  {
    id: 'res-1',
    name: 'ورق كريمي إندونيسي فاخر مستورد (80 جرام)',
    category: 'أوراق طباعة',
    dimensions: 'A5 (14.8x21 سم)',
    quantity: 120,
    unit: 'حزمة'
  },
  {
    id: 'res-2',
    name: 'جلد طبيعي مغربي بنقش كوفي ملكي دافئ',
    category: 'جلود تجليد وبطانة',
    dimensions: '50x70 سم',
    quantity: 45,
    unit: 'قطعة'
  },
  {
    id: 'res-3',
    name: 'صندوق كرتوني فاخر مبطن بالقطيفة لتعبئة الدواوين',
    category: 'علب وتعبئة',
    dimensions: '16x25x6 سم',
    quantity: 80,
    unit: 'علبة'
  }
];

const SEED_ASSETS: BrandAsset[] = [
  {
    id: 'ast-1',
    name: 'اللون الكحلي الداكن الفاخر (Deep Cosmic Night)',
    value: '#090d16',
    category: 'colors',
    description: 'خلفية التطبيقات والمطبوعات الرقمية الرسمية لإعطاء هيبة وراحة تامة للعين.'
  },
  {
    id: 'ast-2',
    name: 'الذهب الملكي الدافئ (Imperial Gold)',
    value: '#f59e0b',
    category: 'colors',
    description: 'لون التطريز والنقوش الذهبية البارزة على جلود التجليد والخطوط الكوفية الرئيسية.'
  },
  {
    id: 'ast-3',
    name: 'خط تدوين الدواوين والقصائد (Amiri Font)',
    value: 'Amiri, Amiri Quran, serif',
    category: 'typography',
    description: 'الخط التراثي الفخم المتناسق مع بحور الشعر وتفعيلات الخليل وحركات الإعراب الشائعة.'
  },
  {
    id: 'ast-4',
    name: 'شعار المنصة الرسمي الزخرفي (۞)',
    value: '۞ (Unicode Star Ornament)',
    category: 'logos',
    description: 'الرمز الهندسي الإسلامي العريق لوسم الأبيات والأغلفة والهوامش والملاحق التدوينية.'
  },
  {
    id: 'ast-5',
    name: 'ضمان سلامة الوزن الصوتي واللغوي',
    value: 'مراجعة القصيدة على تفعيلات بحور الشعر الستة عشر وعزل اللحن تماماً',
    category: 'guidelines',
    description: 'قاعدة فنية مرجعية تمنع نشر أي قصيدة غير مراجعة العروض والقافية.'
  }
];

// Translation dictionary
const dict = {
  ar: {
    title: 'نظام إدارة العمليات والأصول القياسية',
    subTitle: 'لوحة التحكم التفاعلية للطباعة المادية، الجرد، والأصول الثابتة للهوية القياسية للديوان',
    tabOperations: 'تتبع العمليات والمجهودات 📦',
    tabResources: 'مستودع الموارد والقياسات 📐',
    tabAssets: 'مكتبة الهوية والأصول الثابتة 🎨',
    
    // Operations text
    addOp: 'تسجيل عملية مادية جديدة',
    opTitle: 'عنوان العملية / المهمة',
    opDesc: 'تفاصيل ووصف المجهود المادي المطلوب',
    opStatus: 'حالة العملية المادية',
    opDate: 'تاريخ الاستحقاق المستهدف',
    assignedRes: 'الموارد المادية المخصصة',
    saveOp: 'إدراج العملية',
    cancel: 'إلغاء',
    planned: 'مخطط لها',
    inProgress: 'قيد التنفيذ',
    completed: 'مكتملة بنجاح ✅',
    urgent: 'طارئة وعاجلة 🚨',
    noOps: 'لا توجد عمليات مسجلة حالياً.',
    
    // Resources text
    addRes: 'إضافة مورد / خامة مادية',
    resName: 'اسم المادة / المورد المادي',
    resCat: 'تصنيف الخامة (أوراق، جلود، صمغ...)',
    resDim: 'أبعاد ومقاسات المادة (مثال: A5 أو 50x70 سم)',
    resQty: 'الكمية المتوفرة بالجرد',
    resUnit: 'الوحدة (حزمة، قطعة، علبة)',
    saveRes: 'حفظ المورد',
    noRes: 'المستودع فارغ كليّاً.',
    classification: 'تصنيف الخامة والمقاسات',
    dimensions: 'أبعاد ومقاسات المواد المعتمدة',

    // Assets text
    addAsset: 'حفظ أصل / معيار هوية جديد',
    assetName: 'اسم الأصل أو المعيار',
    assetVal: 'القيمة الفنية (مثال: كود اللون، اسم الخط، الشعار)',
    assetCat: 'تصنيف الأصل',
    assetDesc: 'وصف المعيار وأهميته للهوية البصرية',
    saveAsset: 'تسجيل الأصل',
    colorCategory: 'الألوان المرجعية 🎨',
    typoCategory: 'الخطوط والطباعة 🔠',
    logoCategory: 'الشعارات والرموز ⚜',
    guideCategory: 'المعايير والروح اللغوية 📜',
    copySuccess: 'تم نسخ الأصل بنجاح إلى الحافظة! ✨',
    copyLabel: 'نسخ القيمة',
    deleteConfirm: 'هل أنت متأكد من حذف هذا العنصر نهائياً؟',

    // Turkish equivalent
    turkish: 'التركية',
    arabic: 'العربية'
  },
  tr: {
    title: 'Operasyon Yönetimi ve Marka Standartları',
    subTitle: 'Fiziksel baskı, envanter takibi ve divan kurumsal kimlik varlıklarının entegre kontrol paneli',
    tabOperations: 'Operasyon ve Süreç Takibi 📦',
    tabResources: 'Malzeme Deposu ve Boyutlar 📐',
    tabAssets: 'Kimlik ve Sabit Marka Varlıkları 🎨',
    
    // Operations text
    addOp: 'Yeni Fiziksel Operasyon Ekle',
    opTitle: 'Operasyon / Görev Başlığı',
    opDesc: 'Fiziksel çalışma veya lojistik detayları',
    opStatus: 'Operasyon Durumu',
    opDate: 'Hedeflenen Bitiş Tarihi',
    assignedRes: 'Atanan Fiziksel Malzemeler',
    saveOp: 'Operasyonu Kaydet',
    cancel: 'İptal',
    planned: 'Planlandı',
    inProgress: 'Devam Ediyor',
    completed: 'Tamamlandı ✅',
    urgent: 'Acil ve Kritik 🚨',
    noOps: 'Kayıtlı operasyon bulunmuyor.',
    
    // Resources text
    addRes: 'Yeni Malzeme / Hammadde Ekle',
    resName: 'Malzeme Adı',
    resCat: 'Malzeme Sınıfı (Kağıt, deri, kutu...)',
    resDim: 'Boyutlar ve Ölçüler (Örn: A5 veya 50x70 cm)',
    resQty: 'Envanter Miktarı',
    resUnit: 'Birim (Top, adet, kutu)',
    saveRes: 'Malzemeyi Kaydet',
    noRes: 'Malzeme deposu tamamen boş.',
    classification: 'Malzeme Sınıflandırması',
    dimensions: 'Kabul Edilen Ölçü ve Boyutlar',

    // Assets text
    addAsset: 'Yeni Varlık / Standart Ekle',
    assetName: 'Standart / Varlık Adı',
    assetVal: 'Sanatsal Değer (Örn: Renk kodu, yazı tipi, logo)',
    assetCat: 'Varlık Sınıfı',
    assetDesc: 'Görsel kimlik için önemi ve açıklaması',
    saveAsset: 'Varlığı Kaydet',
    colorCategory: 'Referans Renkler 🎨',
    typoCategory: 'Yazı Tipleri ve Baskı 🔠',
    logoCategory: 'Logolar ve Amblemler ⚜',
    guideCategory: 'Dil ve Anlatım Standartları 📜',
    copySuccess: 'Varlık değeri başarıyla panoya kopyalandı! ✨',
    copyLabel: 'Değeri Kopyala',
    deleteConfirm: 'Bu öğeyi kalıcı olarak silmek istediğinizden emin misiniz?',

    turkish: 'Türkçe',
    arabic: 'Arapça'
  }
};

export default function OperationsManager({ lang }: OperationsManagerProps) {
  const t = dict[lang];

  // Primary sub tabs inside this Manager
  const [activeSubTab, setActiveSubTab] = useState<'operations' | 'resources' | 'assets'>('operations');

  // Operations state
  const [operations, setOperations] = useState<PhysicalOperation[]>(() => {
    const saved = localStorage.getItem('diwan_and_sleep_operations');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return SEED_OPERATIONS;
  });

  // Resources state
  const [resources, setResources] = useState<MaterialResource[]>(() => {
    const saved = localStorage.getItem('diwan_and_sleep_resources');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return SEED_RESOURCES;
  });

  // Assets state
  const [assets, setAssets] = useState<BrandAsset[]>(() => {
    const saved = localStorage.getItem('diwan_and_sleep_assets');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return SEED_ASSETS;
  });

  // Form states - Operations
  const [isAddingOp, setIsAddingOp] = useState(false);
  const [opTitle, setOpTitle] = useState('');
  const [opDesc, setOpDesc] = useState('');
  const [opStatus, setOpStatus] = useState<PhysicalOperation['status']>('planned');
  const [opDate, setOpDate] = useState('');
  const [opSelectedRes, setOpSelectedRes] = useState<string[]>([]);

  // Form states - Resources
  const [isAddingRes, setIsAddingRes] = useState(false);
  const [resName, setResName] = useState('');
  const [resCat, setResCat] = useState('');
  const [resDim, setResDim] = useState('');
  const [resQty, setResQty] = useState('');
  const [resUnit, setResUnit] = useState('');

  // Form states - Assets
  const [isAddingAsset, setIsAddingAsset] = useState(false);
  const [assetName, setAssetName] = useState('');
  const [assetVal, setAssetVal] = useState('');
  const [assetCat, setAssetCat] = useState<'colors' | 'typography' | 'logos' | 'guidelines'>('colors');
  const [assetDesc, setAssetDesc] = useState('');

  // Notification Banner
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem('diwan_and_sleep_operations', JSON.stringify(operations));
  }, [operations]);

  useEffect(() => {
    localStorage.setItem('diwan_and_sleep_resources', JSON.stringify(resources));
  }, [resources]);

  useEffect(() => {
    localStorage.setItem('diwan_and_sleep_assets', JSON.stringify(assets));
  }, [assets]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // Submissions handlers
  const handleAddOperation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!opTitle.trim() || !opDate) return;

    const newOp: PhysicalOperation = {
      id: `op-${Date.now()}`,
      title: opTitle.trim(),
      description: opDesc.trim(),
      status: opStatus,
      date: opDate,
      assignedResources: opSelectedRes
    };

    setOperations(prev => [newOp, ...prev]);
    // reset
    setOpTitle('');
    setOpDesc('');
    setOpStatus('planned');
    setOpDate('');
    setOpSelectedRes([]);
    setIsAddingOp(false);
    showToast(lang === 'ar' ? 'تم تسجيل وتوثيق العملية المادية بنجاح!' : 'Fiziksel operasyon başarıyla kaydedildi!');
  };

  const handleAddResource = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resName.trim() || !resQty) return;

    const newRes: MaterialResource = {
      id: `res-${Date.now()}`,
      name: resName.trim(),
      category: resCat.trim() || (lang === 'ar' ? 'مواد عامة' : 'Genel Malzeme'),
      dimensions: resDim.trim() || '-',
      quantity: parseFloat(resQty) || 0,
      unit: resUnit.trim() || (lang === 'ar' ? 'وحدة' : 'Adet')
    };

    setResources(prev => [...prev, newRes]);
    setResName('');
    setResCat('');
    setResDim('');
    setResQty('');
    setResUnit('');
    setIsAddingRes(false);
    showToast(lang === 'ar' ? 'تمت إضافة الخامة وضبط أبعاد الجرد بنجاح!' : 'Malzeme başarıyla envantere eklendi!');
  };

  const handleAddAsset = (e: React.FormEvent) => {
    e.preventDefault();
    if (!assetName.trim() || !assetVal.trim()) return;

    const newAsset: BrandAsset = {
      id: `ast-${Date.now()}`,
      name: assetName.trim(),
      value: assetVal.trim(),
      category: assetCat,
      description: assetDesc.trim()
    };

    setAssets(prev => [...prev, newAsset]);
    setAssetName('');
    setAssetVal('');
    setAssetDesc('');
    setIsAddingAsset(false);
    showToast(lang === 'ar' ? 'تم تثبيت الأصل ضمن معايير الهوية القياسية!' : 'Marka standardı başarıyla kaydedildi!');
  };

  // Deletion helpers
  const deleteOp = (id: string) => {
    if (confirm(t.deleteConfirm)) {
      setOperations(prev => prev.filter(o => o.id !== id));
    }
  };

  const deleteRes = (id: string) => {
    if (confirm(t.deleteConfirm)) {
      setResources(prev => prev.filter(r => r.id !== id));
    }
  };

  const deleteAsset = (id: string) => {
    if (confirm(t.deleteConfirm)) {
      setAssets(prev => prev.filter(a => a.id !== id));
    }
  };

  // Copy helper
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    showToast(t.copySuccess);
  };

  const getStatusColor = (status: PhysicalOperation['status']) => {
    switch(status) {
      case 'urgent': return 'bg-rose-500/10 text-rose-400 border border-rose-500/30';
      case 'in_progress': return 'bg-amber-500/10 text-amber-400 border border-amber-500/30';
      case 'completed': return 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30';
      default: return 'bg-slate-500/10 text-slate-400 border border-slate-500/30';
    }
  };

  const [showOpGuide, setShowOpGuide] = useState(false);

  return (
    <div className="space-y-6" id="operations-module-root">
      
      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-50 bg-[#0e1726] border border-emerald-500/30 text-emerald-300 text-xs font-bold px-5 py-3 rounded-xl shadow-[0_0_20px_rgba(16,185,129,0.2)] flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-emerald-400 animate-spin" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Module Title Header Card */}
      <div className="bg-[#0e1726]/80 border border-slate-800 rounded-3xl p-6 sm:p-8 relative overflow-hidden shadow-xl">
        <div className="absolute top-0 left-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl" />
        
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <span className="text-[10px] bg-cyan-500/10 text-cyan-400 px-2.5 py-1 rounded-full font-bold uppercase tracking-widest border border-cyan-500/20 font-mono">
              {lang === 'ar' ? 'وحدة العمليات والأصول البصرية' : 'OPERASYON VE GÖRSEL VARLIKLAR'}
            </span>
            <h2 className="text-xl sm:text-2xl font-serif font-black text-slate-100 mt-2.5">
              {t.title}
            </h2>
            <p className="text-xs text-slate-450 mt-1 max-w-3xl leading-relaxed">
              {t.subTitle}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowOpGuide(!showOpGuide)}
              className="px-3.5 py-2 bg-cyan-950/60 hover:bg-cyan-900 border border-cyan-800 text-cyan-300 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shrink-0"
            >
              <HelpCircle className="w-4 h-4 text-cyan-400" />
              <span>{showOpGuide ? (lang === 'ar' ? 'إغلاق الشروحات' : 'Kılavuzu Kapat') : (lang === 'ar' ? 'شروحات المطبعة واللوجستيات 💡' : 'Operasyon Kılavuzu 💡')}</span>
            </button>

            <div className="flex items-center gap-1 bg-slate-950/70 p-1 border border-slate-800 rounded-xl shrink-0">
              <span className="text-[10px] text-slate-500 px-2 font-bold font-mono">
                <Globe className="w-3 h-3 inline-block mr-1" /> Lang:
              </span>
              <div className="px-2 py-1 text-[11px] font-bold text-sky-400 bg-sky-950/40 rounded border border-sky-900">
                {lang === 'ar' ? 'العربية' : 'Türkçe'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Explanatory Guide Card */}
      {showOpGuide && (
        <div className="bg-cyan-950/30 border border-cyan-800/60 rounded-2xl p-5 text-slate-200 space-y-3 shadow-md text-xs">
          <div className="flex items-center justify-between font-bold border-b border-cyan-800/40 pb-2">
            <span className="text-cyan-300 font-serif text-sm flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              تسهيلات وخطوات العمليات اللوجستية والهوية البصرية:
            </span>
            <span className="text-[10px] bg-cyan-900/80 px-2 py-0.5 rounded text-cyan-300 font-mono">Operations Guide</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="bg-slate-900/60 p-3 rounded-xl border border-cyan-900/40 space-y-1">
              <span className="font-bold text-cyan-400 block font-serif">1. متابعة عمليات الطباعة والمعارض</span>
              <p className="text-slate-300 leading-normal text-[11px]">
                سجل المهام المادية العاجلة كتحضير أجنحة المعارض الدولية أو تجليد الدواوين، وربط كل عملية بالموارد المخصصة لها.
              </p>
            </div>
            <div className="bg-slate-900/60 p-3 rounded-xl border border-cyan-900/40 space-y-1">
              <span className="font-bold text-amber-400 block font-serif">2. جرد أبعاد الخامات والجلود والورق</span>
              <p className="text-slate-300 leading-normal text-[11px]">
                أضف الخامات المتوفرة في المستودعات مع مقاساتها الدقيقة (مثل ورق 80g أو كرتون التغليف 50x70cm) لمنع النقص.
              </p>
            </div>
            <div className="bg-slate-900/60 p-3 rounded-xl border border-cyan-900/40 space-y-1">
              <span className="font-bold text-emerald-400 block font-serif">3. الهوية البصرية الموحدة وقواعد النشر</span>
              <p className="text-slate-300 leading-normal text-[11px]">
                احفظ أكواد الألوان المعتمدة (HEX) وأسماء الخطوط العربية وشعارات الدار لضمان المظهر الملكي الموحد لكل إصدار.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Sub Tabs Bar */}
      <div className="flex flex-wrap gap-2 border-b border-slate-800 pb-2">
        <button
          onClick={() => setActiveSubTab('operations')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2 cursor-pointer ${
            activeSubTab === 'operations' 
              ? 'bg-sky-600 text-white shadow-md' 
              : 'bg-slate-900/60 text-slate-400 hover:text-slate-200 hover:bg-slate-900'
          }`}
        >
          <Briefcase className="w-4 h-4" />
          {t.tabOperations}
        </button>

        <button
          onClick={() => setActiveSubTab('resources')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2 cursor-pointer ${
            activeSubTab === 'resources' 
              ? 'bg-sky-600 text-white shadow-md' 
              : 'bg-slate-900/60 text-slate-400 hover:text-slate-200 hover:bg-slate-900'
          }`}
        >
          <Layers className="w-4 h-4" />
          {t.tabResources}
        </button>

        <button
          onClick={() => setActiveSubTab('assets')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2 cursor-pointer ${
            activeSubTab === 'assets' 
              ? 'bg-sky-600 text-white shadow-md' 
              : 'bg-slate-900/60 text-slate-400 hover:text-slate-200 hover:bg-slate-900'
          }`}
        >
          <Palette className="w-4 h-4" />
          {t.tabAssets}
        </button>
      </div>

      {/* Sub Tab View 1: Physical Operations Tracker */}
      {activeSubTab === 'operations' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h3 className="text-sm font-black text-slate-200 font-serif">⚙️ {lang === 'ar' ? 'مسار تتبع العمليات والتحضيرات اللوجستية' : 'Fiziksel İşler ve Hazırlık Süreçleri'}</h3>
              <p className="text-[11px] text-slate-450 mt-0.5">{lang === 'ar' ? 'إدارة المجهودات الحية مثل تعبئة الدواوين، الشحن، وتحضيرات معارض الأدب والكتاب' : 'Fuarlar, kitap basımı ve acil dağıtım işlerinin takvimi ve aşamaları'}</p>
            </div>
            <button
              onClick={() => setIsAddingOp(!isAddingOp)}
              className="px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow"
            >
              {isAddingOp ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
              {isAddingOp ? (lang === 'ar' ? 'إغلاق اللوحة' : 'Formu Kapat') : t.addOp}
            </button>
          </div>

          {/* Add Operation Form */}
          <AnimatePresence>
            {isAddingOp && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <form onSubmit={handleAddOperation} className="bg-[#0e1726] border border-slate-800 rounded-2xl p-5 space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-400 mb-1">{t.opTitle} *</label>
                      <input
                        type="text"
                        required
                        value={opTitle}
                        onChange={(e) => setOpTitle(e.target.value)}
                        placeholder={lang === 'ar' ? 'مثال: صياغة وتغليف طرود معرض جدة' : 'Örn: İzmir Kitap Fuarı stand hazırlığı'}
                        className="w-full px-3.5 py-2 text-xs font-bold bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:border-sky-500 text-slate-200"
                        style={{ direction: 'rtl' }}
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-400 mb-1">{t.opDate} *</label>
                      <input
                        type="date"
                        required
                        value={opDate}
                        onChange={(e) => setOpDate(e.target.value)}
                        className="w-full px-3.5 py-2 text-xs font-mono font-bold bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:border-sky-500 text-slate-200"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="md:col-span-2">
                      <label className="block text-[11px] font-bold text-slate-400 mb-1">{t.opDesc}</label>
                      <textarea
                        rows={2}
                        value={opDesc}
                        onChange={(e) => setOpDesc(e.target.value)}
                        placeholder={lang === 'ar' ? 'سرد تفاصيل المجهود والخطوات...' : 'Operasyonel adımları ve kargo detaylarını yazın...'}
                        className="w-full px-3.5 py-2 text-xs bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:border-sky-500 text-slate-200 leading-relaxed"
                        style={{ direction: 'rtl' }}
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-400 mb-1">{t.opStatus}</label>
                      <select
                        value={opStatus}
                        onChange={(e) => setOpStatus(e.target.value as any)}
                        className="w-full px-3.5 py-2 text-xs bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:border-sky-500 text-slate-200 font-bold"
                      >
                        <option value="planned">{t.planned}</option>
                        <option value="in_progress">{t.inProgress}</option>
                        <option value="completed">{t.completed}</option>
                        <option value="urgent">{t.urgent}</option>
                      </select>
                    </div>
                  </div>

                  {/* Assign resources checkboxes */}
                  <div>
                    <label className="block text-[11px] font-bold text-slate-400 mb-1.5">{t.assignedRes}</label>
                    <div className="flex flex-wrap gap-2.5">
                      {resources.map(res => {
                        const isSelected = opSelectedRes.includes(res.id);
                        return (
                          <button
                            type="button"
                            key={res.id}
                            onClick={() => {
                              if (isSelected) {
                                setOpSelectedRes(prev => prev.filter(id => id !== res.id));
                              } else {
                                setOpSelectedRes(prev => [...prev, res.id]);
                              }
                            }}
                            className={`px-3 py-1.5 rounded-lg text-[10.5px] font-bold transition border cursor-pointer flex items-center gap-1.5 ${
                              isSelected 
                                ? 'bg-sky-500/20 text-sky-400 border-sky-500/40' 
                                : 'bg-slate-950 border-slate-800 text-slate-450 hover:bg-slate-900'
                            }`}
                          >
                            <span>{res.name}</span>
                            <span className="text-[9px] text-slate-500 font-mono">({res.dimensions})</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex justify-end gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={() => setIsAddingOp(false)}
                      className="px-4 py-2 border border-slate-800 hover:bg-slate-800 text-slate-400 rounded-xl text-xs font-bold transition"
                    >
                      {t.cancel}
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition shadow"
                    >
                      {t.saveOp}
                    </button>
                  </div>
                </form>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Operations Kanban/Timeline Cards */}
          {operations.length === 0 ? (
            <div className="py-12 text-center text-slate-500 text-xs font-serif leading-relaxed bg-[#0e1726]/40 border border-dashed border-slate-800 rounded-2xl">
              {t.noOps}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {operations.map(op => (
                <div key={op.id} className="bg-[#0e1726] border border-slate-800/80 rounded-2xl p-5 shadow-xs flex flex-col justify-between relative overflow-hidden">
                  
                  {/* Glowing vertical bar on priority/status */}
                  <div className={`absolute top-0 right-0 bottom-0 w-1 ${
                    op.status === 'urgent' ? 'bg-rose-500' :
                    op.status === 'in_progress' ? 'bg-amber-500' :
                    op.status === 'completed' ? 'bg-emerald-500' : 'bg-slate-500'
                  }`} />

                  <div className="space-y-3">
                    <div className="flex justify-between items-start gap-2 pr-1">
                      <span className={`px-2 py-0.5 rounded-full text-[9.5px] font-black ${getStatusColor(op.status)}`}>
                        {op.status === 'urgent' ? t.urgent :
                         op.status === 'in_progress' ? t.inProgress :
                         op.status === 'completed' ? t.completed : t.planned}
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono flex items-center gap-1 shrink-0">
                        <Calendar className="w-3 h-3 text-sky-400" />
                        {op.date}
                      </span>
                    </div>

                    <h4 className="text-xs font-black text-slate-100 font-serif leading-snug">
                      {op.title}
                    </h4>

                    <p className="text-[11px] text-slate-400 leading-relaxed text-justify">
                      {op.description}
                    </p>

                    {/* Resources attached */}
                    {op.assignedResources && op.assignedResources.length > 0 && (
                      <div className="space-y-1.5 pt-2 border-t border-slate-800/50">
                        <span className="text-[10px] text-slate-500 font-bold block">{t.assignedRes}:</span>
                        <div className="flex flex-wrap gap-1">
                          {op.assignedResources.map(resId => {
                            const resObj = resources.find(r => r.id === resId);
                            if (!resObj) return null;
                            return (
                              <span key={resId} className="bg-slate-950 text-sky-300 px-2 py-0.5 rounded text-[9.5px] font-bold border border-slate-800" title={resObj.name}>
                                {resObj.name.substring(0, 20)}...
                              </span>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex justify-between items-center pt-4 mt-4 border-t border-slate-800/40">
                    <div className="text-[9px] text-slate-500 font-mono">
                      ID: {op.id.substring(0, 8)}
                    </div>
                    
                    <div className="flex gap-1.5">
                      {/* Advance status option to mark completed */}
                      {op.status !== 'completed' && (
                        <button
                          onClick={() => {
                            setOperations(prev => prev.map(o => o.id === op.id ? {...o, status: 'completed'} : o));
                            showToast(lang === 'ar' ? 'تم تحديث حالة العملية للمكتملة!' : 'Operasyon başarıyla tamamlandı olarak güncellendi!');
                          }}
                          className="px-2 py-1 bg-emerald-600/10 hover:bg-emerald-600/20 text-emerald-400 rounded-lg text-[10px] font-bold transition flex items-center gap-1 border border-emerald-500/20 cursor-pointer"
                        >
                          <Check className="w-3 h-3" />
                          {lang === 'ar' ? 'إكمال' : 'Tamamla'}
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => deleteOp(op.id)}
                        className="p-1.5 hover:bg-rose-500/10 text-rose-400 hover:text-rose-350 rounded-lg transition border border-transparent hover:border-rose-500/20 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Sub Tab View 2: Materials Envanter & Dimension Classifications */}
      {activeSubTab === 'resources' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h3 className="text-sm font-black text-slate-200 font-serif">📐 {t.classification}</h3>
              <p className="text-[11px] text-slate-450 mt-0.5">{lang === 'ar' ? 'إدارة مقاسات وتصنيفات جلود التجليد وأوراق الطباعة الفاخرة لضبط المطبوعات المادية' : 'Baskı kağıdı, ciltlik maroken deri ve kaplama kutularının boyut ve kalitelerini yönetin'}</p>
            </div>
            <button
              onClick={() => setIsAddingRes(!isAddingRes)}
              className="px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow"
            >
              {isAddingRes ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
              {isAddingRes ? (lang === 'ar' ? 'إغلاق اللوحة' : 'Formu Kapat') : t.addRes}
            </button>
          </div>

          {/* Add Resource Form */}
          <AnimatePresence>
            {isAddingRes && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <form onSubmit={handleAddResource} className="bg-[#0e1726] border border-slate-800 rounded-2xl p-5 space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="md:col-span-2">
                      <label className="block text-[11px] font-bold text-slate-400 mb-1">{t.resName} *</label>
                      <input
                        type="text"
                        required
                        value={resName}
                        onChange={(e) => setResName(e.target.value)}
                        placeholder={lang === 'ar' ? 'مثال: جلد غزال طبيعي مدبوغ ومذهّب' : 'Örn: Doğal ceylan derisi - altın varaklı'}
                        className="w-full px-3.5 py-2 text-xs font-bold bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:border-sky-500 text-slate-200"
                        style={{ direction: 'rtl' }}
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-400 mb-1">{t.resCat} *</label>
                      <input
                        type="text"
                        required
                        value={resCat}
                        onChange={(e) => setResCat(e.target.value)}
                        placeholder={lang === 'ar' ? 'مثال: جلود وتجليد أو أوراق' : 'Örn: Deri, kağıt vb.'}
                        className="w-full px-3.5 py-2 text-xs font-bold bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:border-sky-500 text-slate-200"
                        style={{ direction: 'rtl' }}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-400 mb-1">{t.resDim} *</label>
                      <input
                        type="text"
                        required
                        value={resDim}
                        onChange={(e) => setResDim(e.target.value)}
                        placeholder="مثال: A5 أو 17x24 سم"
                        className="w-full px-3.5 py-2 text-xs font-bold bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:border-sky-500 text-slate-200"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-400 mb-1">{t.resQty} *</label>
                      <input
                        type="number"
                        min="0"
                        step="0.5"
                        required
                        value={resQty}
                        onChange={(e) => setResQty(e.target.value)}
                        placeholder="مثال: 50"
                        className="w-full px-3.5 py-2 text-xs font-mono font-bold bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:border-sky-500 text-slate-200"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-400 mb-1">{t.resUnit} *</label>
                      <input
                        type="text"
                        required
                        value={resUnit}
                        onChange={(e) => setResUnit(e.target.value)}
                        placeholder="حزمة، قطعة، علبة..."
                        className="w-full px-3.5 py-2 text-xs font-bold bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:border-sky-500 text-slate-200"
                        style={{ direction: 'rtl' }}
                      />
                    </div>
                  </div>

                  <div className="flex justify-end gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={() => setIsAddingRes(false)}
                      className="px-4 py-2 border border-slate-800 hover:bg-slate-800 text-slate-400 rounded-xl text-xs font-bold transition"
                    >
                      {t.cancel}
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition shadow"
                    >
                      {t.saveRes}
                    </button>
                  </div>
                </form>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Materials Envanter List */}
          {resources.length === 0 ? (
            <div className="py-12 text-center text-slate-500 text-xs font-serif leading-relaxed bg-[#0e1726]/40 border border-dashed border-slate-800 rounded-2xl">
              {t.noRes}
            </div>
          ) : (
            <div className="bg-[#0e1726] border border-slate-800 rounded-2xl p-5 shadow-xs">
              <h4 className="text-xs font-black text-slate-300 font-serif mb-4 flex items-center gap-1.5">
                <Sliders className="w-4.5 h-4.5 text-cyan-400" />
                {t.dimensions}
              </h4>
              
              <div className="overflow-x-auto">
                <table className="w-full text-right text-xs">
                  <thead>
                    <tr className="border-b border-slate-800 text-slate-400 text-[11px] font-bold">
                      <th className="pb-3 text-right">{lang === 'ar' ? 'اسم الخامة الفنية والمادية' : 'Malzeme Adı'}</th>
                      <th className="pb-3 text-right">{lang === 'ar' ? 'الرصيد المتاح' : 'Kalan Stok'}</th>
                      <th className="pb-3 text-right">{lang === 'ar' ? 'تصنيف المادة' : 'Kategori'}</th>
                      <th className="pb-3 text-right">{lang === 'ar' ? 'المقاسات والأبعاد' : 'Boyutlar'}</th>
                      <th className="pb-3 text-left">{lang === 'ar' ? 'إجراء' : 'İşlem'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60 font-semibold text-slate-300">
                    {resources.map(res => (
                      <tr key={res.id} className="hover:bg-slate-900/30 transition-colors">
                        <td className="py-3.5 font-bold text-slate-100">{res.name}</td>
                        <td className="py-3.5">
                          <span className={`px-2 py-1 rounded-md font-mono text-[12.5px] font-bold ${
                            res.quantity < 10 
                              ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' 
                              : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                          }`}>
                            {res.quantity} {res.unit}
                          </span>
                        </td>
                        <td className="py-3.5">
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-slate-900 border border-slate-800 text-slate-400 rounded-full text-[10px] font-bold font-serif">
                            <Tag className="w-3 h-3 text-cyan-400" />
                            {res.category}
                          </span>
                        </td>
                        <td className="py-3.5 font-mono text-cyan-400 text-xs font-bold">{res.dimensions}</td>
                        <td className="py-3.5 text-left">
                          <div className="flex justify-end gap-1">
                            {/* Stock increment buttons */}
                            <button
                              onClick={() => {
                                setResources(prev => prev.map(r => r.id === res.id ? {...r, quantity: r.quantity + 5} : r));
                              }}
                              className="px-2 py-0.5 bg-sky-600/10 hover:bg-sky-600/20 text-sky-400 rounded border border-sky-500/25 text-[10px] cursor-pointer"
                              title="+5"
                            >
                              +5
                            </button>
                            <button
                              onClick={() => {
                                setResources(prev => prev.map(r => r.id === res.id ? {...r, quantity: Math.max(0, r.quantity - 5)} : r));
                              }}
                              className="px-2 py-0.5 bg-slate-800 hover:bg-slate-750 text-slate-400 rounded border border-slate-700 text-[10px] cursor-pointer"
                              title="-5"
                            >
                              -5
                            </button>
                            <button
                              onClick={() => deleteRes(res.id)}
                              className="p-1 text-rose-400 hover:bg-rose-500/15 rounded cursor-pointer transition"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Sub Tab View 3: Brand Assets & Standards Guidelines */}
      {activeSubTab === 'assets' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h3 className="text-sm font-black text-slate-200 font-serif">🎨 {t.tabAssets}</h3>
              <p className="text-[11px] text-slate-450 mt-0.5">{lang === 'ar' ? 'صون الهوية الفنية والروح الأدبية للمطبوعات وتخزين الرموز والخطوط المعتمدة' : 'Görsel ve edebi kimliği korumak için renk kodları, amblemler ve referans yazı tipleri'}</p>
            </div>
            <button
              onClick={() => setIsAddingAsset(!isAddingAsset)}
              className="px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow"
            >
              {isAddingAsset ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
              {isAddingAsset ? (lang === 'ar' ? 'إغلاق اللوحة' : 'Formu Kapat') : t.addAsset}
            </button>
          </div>

          {/* Add Asset Form */}
          <AnimatePresence>
            {isAddingAsset && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <form onSubmit={handleAddAsset} className="bg-[#0e1726] border border-slate-800 rounded-2xl p-5 space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="md:col-span-2">
                      <label className="block text-[11px] font-bold text-slate-400 mb-1">{t.assetName} *</label>
                      <input
                        type="text"
                        required
                        value={assetName}
                        onChange={(e) => setAssetName(e.target.value)}
                        placeholder={lang === 'ar' ? 'مثال: الكود اللوني للنصوص الشرحية' : 'Örn: Açıklama metinleri renk kodu'}
                        className="w-full px-3.5 py-2 text-xs font-bold bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:border-sky-500 text-slate-200"
                        style={{ direction: 'rtl' }}
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-400 mb-1">{t.assetCat} *</label>
                      <select
                        value={assetCat}
                        onChange={(e) => setOpStatus(e.target.value as any)}
                        className="w-full px-3.5 py-2 text-xs bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:border-sky-500 text-slate-200 font-bold"
                      >
                        <option value="colors">{t.colorCategory}</option>
                        <option value="typography">{t.typoCategory}</option>
                        <option value="logos">{t.logoCategory}</option>
                        <option value="guidelines">{t.guideCategory}</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="md:col-span-2">
                      <label className="block text-[11px] font-bold text-slate-400 mb-1">{t.assetVal} *</label>
                      <input
                        type="text"
                        required
                        value={assetVal}
                        onChange={(e) => setAssetVal(e.target.value)}
                        placeholder={lang === 'ar' ? 'مثال: #94a3b8 أو Amiri Font' : 'Örn: #94a3b8 veya Amiri'}
                        className="w-full px-3.5 py-2 text-xs font-mono font-bold bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:border-sky-500 text-slate-200"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-400 mb-1">{t.assetDesc}</label>
                      <input
                        type="text"
                        value={assetDesc}
                        onChange={(e) => setAssetDesc(e.target.value)}
                        placeholder={lang === 'ar' ? 'أهمية هذا الأصل ودور استخدامه' : 'Kullanım açıklaması'}
                        className="w-full px-3.5 py-2 text-xs bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:border-sky-500 text-slate-200 font-bold"
                        style={{ direction: 'rtl' }}
                      />
                    </div>
                  </div>

                  <div className="flex justify-end gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={() => setIsAddingAsset(false)}
                      className="px-4 py-2 border border-slate-800 hover:bg-slate-800 text-slate-400 rounded-xl text-xs font-bold transition"
                    >
                      {t.cancel}
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition shadow"
                    >
                      {t.saveAsset}
                    </button>
                  </div>
                </form>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Grid distribution of Standards by Category */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* 1. Colors */}
            <div className="bg-[#0e1726] border border-slate-800 rounded-2xl p-5 space-y-4">
              <h4 className="text-xs font-black text-slate-200 font-serif pb-2 border-b border-slate-850 flex items-center gap-1.5 text-amber-500">
                <Palette className="w-4 h-4" />
                {t.colorCategory}
              </h4>
              
              <div className="space-y-3">
                {assets.filter(a => a.category === 'colors').map(ast => (
                  <div key={ast.id} className="flex justify-between items-center bg-slate-950 p-3 rounded-xl border border-slate-850">
                    <div className="flex items-center gap-3">
                      {/* Color circle preview */}
                      <div 
                        className="w-8 h-8 rounded-full border border-slate-700 shadow-inner shrink-0" 
                        style={{ backgroundColor: ast.value.startsWith('#') ? ast.value : '#fff' }}
                      />
                      <div>
                        <span className="text-xs font-black block text-slate-200">{ast.name}</span>
                        <span className="text-[10px] text-slate-500 font-mono block">{ast.value}</span>
                        {ast.description && <span className="text-[10px] text-slate-400 font-medium leading-relaxed block mt-0.5">{ast.description}</span>}
                      </div>
                    </div>

                    <div className="flex gap-1 shrink-0">
                      <button
                        onClick={() => copyToClipboard(ast.value)}
                        className="p-1.5 hover:bg-slate-900 text-slate-400 hover:text-sky-400 rounded border border-transparent hover:border-slate-800 cursor-pointer"
                        title={t.copyLabel}
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => deleteAsset(ast.id)}
                        className="p-1.5 hover:bg-rose-500/10 text-rose-450 rounded border border-transparent hover:border-rose-500/10 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 2. Typography */}
            <div className="bg-[#0e1726] border border-slate-800 rounded-2xl p-5 space-y-4">
              <h4 className="text-xs font-black text-slate-200 font-serif pb-2 border-b border-slate-850 flex items-center gap-1.5 text-cyan-400">
                <Type className="w-4 h-4" />
                {t.typoCategory}
              </h4>
              
              <div className="space-y-3">
                {assets.filter(a => a.category === 'typography').map(ast => (
                  <div key={ast.id} className="flex justify-between items-center bg-slate-950 p-3 rounded-xl border border-slate-850">
                    <div>
                      <span className="text-xs font-black block text-slate-200">{ast.name}</span>
                      <span className="text-[10.5px] text-cyan-400 font-mono block mt-1">{ast.value}</span>
                      {ast.description && <span className="text-[10px] text-slate-400 font-medium leading-relaxed block mt-1">{ast.description}</span>}
                    </div>

                    <div className="flex gap-1 shrink-0">
                      <button
                        onClick={() => copyToClipboard(ast.value)}
                        className="p-1.5 hover:bg-slate-900 text-slate-400 hover:text-sky-400 rounded border border-transparent hover:border-slate-800 cursor-pointer"
                        title={t.copyLabel}
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => deleteAsset(ast.id)}
                        className="p-1.5 hover:bg-rose-500/10 text-rose-450 rounded border border-transparent hover:border-rose-500/10 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. Logos & Emblems */}
            <div className="bg-[#0e1726] border border-slate-800 rounded-2xl p-5 space-y-4">
              <h4 className="text-xs font-black text-slate-200 font-serif pb-2 border-b border-slate-850 flex items-center gap-1.5 text-pink-400">
                <Bookmark className="w-4 h-4" />
                {t.logoCategory}
              </h4>
              
              <div className="space-y-3">
                {assets.filter(a => a.category === 'logos').map(ast => (
                  <div key={ast.id} className="flex justify-between items-center bg-slate-950 p-3 rounded-xl border border-slate-850">
                    <div>
                      <span className="text-xs font-black block text-slate-200">{ast.name}</span>
                      <span className="text-[14px] text-pink-400 font-bold block mt-1 font-serif">{ast.value}</span>
                      {ast.description && <span className="text-[10px] text-slate-400 font-medium leading-relaxed block mt-1">{ast.description}</span>}
                    </div>

                    <div className="flex gap-1 shrink-0">
                      <button
                        onClick={() => copyToClipboard(ast.value)}
                        className="p-1.5 hover:bg-slate-900 text-slate-400 hover:text-sky-400 rounded border border-transparent hover:border-slate-800 cursor-pointer"
                        title={t.copyLabel}
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => deleteAsset(ast.id)}
                        className="p-1.5 hover:bg-rose-500/10 text-rose-450 rounded border border-transparent hover:border-rose-500/10 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 4. Guidelines & Rules */}
            <div className="bg-[#0e1726] border border-slate-800 rounded-2xl p-5 space-y-4">
              <h4 className="text-xs font-black text-slate-200 font-serif pb-2 border-b border-slate-850 flex items-center gap-1.5 text-emerald-400">
                <HelpCircle className="w-4 h-4" />
                {t.guideCategory}
              </h4>
              
              <div className="space-y-3">
                {assets.filter(a => a.category === 'guidelines').map(ast => (
                  <div key={ast.id} className="flex justify-between items-start bg-slate-950 p-3 rounded-xl border border-slate-850">
                    <div className="space-y-1 pr-1">
                      <span className="text-xs font-black block text-slate-200">{ast.name}</span>
                      <span className="text-[11px] text-emerald-400 font-serif font-bold leading-relaxed block">{ast.value}</span>
                      {ast.description && <span className="text-[10px] text-slate-400 font-medium block mt-1">{ast.description}</span>}
                    </div>

                    <div className="flex gap-1 shrink-0">
                      <button
                        onClick={() => copyToClipboard(ast.value)}
                        className="p-1.5 hover:bg-slate-900 text-slate-400 hover:text-sky-400 rounded border border-transparent hover:border-slate-800 cursor-pointer"
                        title={t.copyLabel}
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => deleteAsset(ast.id)}
                        className="p-1.5 hover:bg-rose-500/10 text-rose-450 rounded border border-transparent hover:border-rose-500/10 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
