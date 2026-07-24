import React, { useState } from 'react';
import { Poem, SleepLog, Task, Note, BookProduct, BookOrder, PublishingDraft, ManagedPage } from '../types';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend 
} from 'recharts';
import { 
  TrendingUp, 
  Sparkles, 
  Copy, 
  Printer, 
  CheckCircle, 
  FileText, 
  Heart, 
  Eye, 
  ArrowLeft, 
  AlertTriangle, 
  PenTool, 
  Bookmark, 
  Info,
  Calendar,
  Layers,
  ThumbsUp,
  Award,
  Trash2,
  Gift,
  BookOpen,
  Feather,
  Compass,
  ShieldCheck
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import CopyrightBadge from './CopyrightBadge';

interface PublishingManagerProps {
  poems: Poem[];
  sleepLogs: SleepLog[];
  tasks: Task[];
  notes: Note[];
  products: BookProduct[];
  setProducts?: React.Dispatch<React.SetStateAction<BookProduct[]>>;
  orders: BookOrder[];
  setOrders?: React.Dispatch<React.SetStateAction<BookOrder[]>>;
  lang: 'ar' | 'tr';
}

const TEMPLATES = {
  ar: [
    {
      id: 'tpl-1',
      name: '📜 بطاقة نشر قصيدة ديوانية',
      subject: 'نشر أبيات شعرية',
      content: '«۞ قصيدة جديدة من ديواننا ۞»\n\n[أدخل عنوان القصيدة هنا]\n\n[أدخل الشطر الأول] * [أدخل الشطر الثاني]\n[الشطر الثالث] * [الشطر الرابع]\n\nبحر الشعر: [البحر الشعري] | القافية: [حرف الروي]\n\n⚜️ جميع الحقوق محفوظة للديوان والمنام المعتمد ⚜️'
    },
    {
      id: 'tpl-2',
      name: '📸 مقتبسات واقتباسات لوسائل التواصل',
      subject: 'اقتباس أدبي بليغ',
      content: '«ما زالت الأيام تبدي لنا من عِبرِ الدهور ما لم نكن نحتسب...»\n\nنظمنا لكم في صبوحة اليوم بيتاً من بحر البسيط الفصيح:\n\n[أدخل البيت الأول هنا]\n\nشاركنا رأيك في بحور القصيدة وموازنتها لغوياً 👇'
    },
    {
      id: 'tpl-3',
      name: '📢 إعلان إطلاق ونشر كتاب جديد بالسوق',
      subject: 'إعلان إصدار أدبي',
      content: '«۞ بشرى سارة لعشاق الأدب العربي والقصائد الكوفية ۞»\n\nيسعدنا أن نعلن عن توفر كتاب جديد في سوقنا المعتمد:\n\n📘 الكتاب: [اسم الكتاب الفاخر]\n✍️ المؤلف الفاضل: [اسم المؤلف]\n💰 السعر: [السعر] ريال سعودي فقط\n\nتفاصيل إضافية: [اكتب نبذة شيقة من سطرين عن الكتاب وغلافه وجلده المغربي]\n\nاطلبه الآن عبر سوق الكتاب لضمان شحن وتوصيل عاجل!'
    },
    {
      id: 'tpl-4',
      name: '📊 إحاطة الأداء الأسبوعي للأعمال والإنجاز',
      subject: 'إحاطة إدارية رسمية',
      content: 'إلى إدارة الهيئة والشركاء الأفاضل،\n\nنرفق لكم موجز الأداء والعمليات المنجزة لهذا الأسبوع:\n\n✅ نسبة إكمال المهام الفنية: [النسبة]%\n📚 عدد القصائد المودعة بالديوان: [العدد]\n📦 عدد طرود المطبوعات المشحونة: [العدد]\n\nالهوية والروح البصرية واللغوية دائمًا ثابتة ومصانة.'
    }
  ],
  tr: [
    {
      id: 'tpl-1',
      name: '📜 Divan Şiiri Yayın Şablonu',
      subject: 'Şiir Paylaşımı',
      content: '«۞ Divanımızdan Yeni Bir Şiir ۞»\n\n[Şiir Başlığını Buraya Yazın]\n\n[Birinci Mısra] * [İkinci Mısra]\n[Üçüncü Mısra] * [Dördüncü Mısra]\n\nŞiir Kalıbı: [Kalıp/Vezin] | Uyak: [Uyak Harfi]\n\n⚜️ Tüm hakları Divan ve Menam Standartları kapsamında saklıdır ⚜️'
    },
    {
      id: 'tpl-2',
      name: '📸 Sosyal Medya Edebi Alıntı Kartı',
      subject: 'Edebi Alıntı',
      content: '«Zaman bize, hiç hesaba katmadığımız asırlık ibretleri göstermeye devam ediyor...»\n\nBugün sizin için seçtiğimiz edebi beytimiz:\n\n[Beyti buraya yazın]\n\nGörüşlerinizi ve yorumlarınizi bizimle paylaşın 👇'
    },
    {
      id: 'tpl-3',
      name: '📢 Yeni Kitap Lansman Duyurusu',
      subject: 'Kitap Lansmanı',
      content: '«۞ Edebiyatseverler ve Klasik Eser Tutkunları İçin Müjde ۞»\n\nKitap pazarımızda yeni bir eserin satışa sunulduğunu duyurmaktan mutluluk duyarız:\n\n📘 Eser: [Kitap Adı]\n✍️ Değerli Yazar: [Yazar Adı]\n💰 Fiyat: [Fiyat] SAR\n\nAçıklama: [Kitabın maroken cilt kaplaması ve içeriği hakkında kısa bir tanıtım yazısı yazın]\n\nHızlı teslimat garantisiyle hemen kitap pazarından sipariş verin!'
    },
    {
      id: 'tpl-4',
      name: '📊 Haftalık İş ve Performans Özeti',
      subject: 'Yönetim Bilgilendirmesi',
      content: 'Değerli Ortaklarımız ve Yönetim Kurulu,\n\nBu hafta tamamlanan operasyonel süreçlerin özetini aşağıda bilgilerinize sunarız:\n\n✅ Görev Tamamlama Oranı: %[Oran]\n📚 Divana Eklenen Şiir Sayısı: [Sayı]\n📦 Sevk Edilen Kitap Kargo Sayısı: [Sayı]\n\nGörsel ve edebi kimlik standartlarımız hassasiyetle korunmuştur.'
    }
  ]
};

const dict = {
  ar: {
    reportTitle: 'محرك توليد التقارير التحليلية والعمليات ⚡',
    reportDesc: 'محرك تلقائي متطور يجمع بيانات اليوميات، جودة النوم، الدواوين، والبيوعات، ويحولها فوراً إلى تقرير هيليّ (Stellar Report) منسق باحترافية للتقديم الإداري.',
    controlTitle: 'مركز التحكم في النشر ومراجعة المحتوى 🎯',
    controlDesc: 'افصل تماماً بين مرحلة الصياغة والتحليل وبين النشر الفعلي. طبق اختبارات الترابط اللغوي والوزن البصري، وحصل على اعتماد الهوية البصرية قبل النشر.',
    
    // Actions
    generate: 'توليد التقرير التحليلي الآن ⚡',
    timeframe: 'الفترة الزمنية للتقرير',
    weekly: 'التقرير الأسبوعي الشامل',
    monthly: 'التقرير الشهري التفصيلي',
    generatedTitle: 'التقرير التحليلي المعتمد للديوان والعمليات',
    copyReport: 'نسخ نص التقرير 📋',
    printReport: 'طباعة التقرير الفاخر 🖨️',
    reportSuccess: 'تم نسخ نص التقرير التحليلي لتقديم الإدارة بنجاح! 📜',
    
    // Report Data Section
    growthStats: '1. نمو وحيوية ديوان القصائد',
    sleepStats: '2. جودة النوم وتنسيق المنام',
    plannerStats: '3. مؤشرات أداء المفكرة وتنظيم المهام',
    salesStats: '4. الأداء المالي والتجاري لسوق الكتاب',

    activeMeters: 'البحور المفعلة',
    totalVerses: 'إجمالي الأبيات المضافة',
    sleepScore: 'معدل جودة النوم',
    remGoalCompliance: 'نسبة الالتزام بدورات الـ REM',
    completedTasks: 'المهام المنجزة',
    revenue: 'إجمالي إيرادات المبيعات',
    expenses: 'تكاليف المطبوعات المقدرة (هامش 45%)',
    netProfit: 'صافي الأرباح المحققة',
    
    // Control Center Text
    draftNew: 'صياغة منشور أو محتوى جديد',
    draftTitle: 'عنوان المسودة / المنشور المخطط له',
    draftText: 'متن النص والشعر المراد تدقيقه واعتماده',
    draftType: 'نوع المحتوى المنشور',
    selectTemplate: 'اختر قالباً جاهزاً لتسريعه',
    runChecks: 'فحص الترابط والاتساق اللغوي والبصري 🛡️',
    coherenceResult: 'نتائج فحص اتساق النصوص والترابط البصري',
    visualBalance: 'التوازن البصري: شطري البيت متساويين بالطول تقريباً',
    spacingCheck: 'سلامة الفراغات: لا توجد فراغات عشوائية أو مبالغ بها',
    ornamentCheck: 'وسم الزخارف: استخدام رمز الهوية القياسي (۞) للفصل أو التزيين',
    lengthCheck: 'طول النص: طول المنشور مناسب للنشر الرقمي لعدم الاقتطاع',
    voiceCheck: 'نبرة الهوية لغوياً: خالٍ من اللحن والركاكة اللفظية ويحمل روح البلاغة',
    
    // Approval Area
    reviewNotes: 'ملاحظات وتوجيهات المراجع الفني',
    reviewNotesPlholder: 'مثال: عدل تباعد البيت الثاني، أو حدد الرمز الذهبي للأطراف...',
    approvalStatus: 'حالة اعتماد وضبط الهوية للنشر',
    draft: 'مسودة قيد الصياغة',
    underReview: 'قيد التدقيق والتحليل الفني',
    approved: 'معتمد للنشر لغوياً وبصرياً 👑',
    simulationBadge: 'معاينة النشر بالهوية المعتمدة للديوان',
    approvedBanner: 'تم اعتماد هذا المحتوى وبث روحه لغوياً وبصرياً وهو جاهز للنشر العام بنجاح!',
    
    // General
    addDraft: 'حفظ المسودة بالمركز',
    noDrafts: 'لا توجد مسودات مسجلة بمركز التحكم.',
    draftTypePoem: 'قصيدة فصيحة',
    draftTypeSocial: 'منشور تواصل اجتماعي',
    draftTypePress: 'بيان أدبي صحفي',
    draftTypeAnnounce: 'إعلان إصدار كتاب',
    deleteConfirm: 'هل ترغب بحذف هذه المسودة نهائياً؟',
    toastSave: 'تم حفظ مسودة المحتوى وتدقيقها بنجاح! ✨'
  },
  tr: {
    reportTitle: 'Analitik Raporlama ve İstatistik Motoru ⚡',
    reportDesc: 'Ajanda, uyku kalitesi, divan şiirleri ve kitap satış envanter verilerini anında bir araya getirerek yönetim sunumlarına hazır prestijli bir rapora dönüştürür.',
    controlTitle: 'Yayın Kontrol ve İçerik Yönetim Merkezi 🎯',
    controlDesc: 'Planlama/analiz süreci ile aktif yayıncılık aşamasını tamamen ayırın. Görsel hizalama, edebi dil uyumu ve kurumsal kimlik onay testlerini uygulayın.',
    
    // Actions
    generate: 'Analitik Raporu Şimdi Üret ⚡',
    timeframe: 'Rapor Zaman Dilimi',
    weekly: 'Haftalık Kapsamlı Rapor',
    monthly: 'Aylık Detaylı Rapor',
    generatedTitle: 'Divan ve Operasyon Onaylı Analitik Raporu',
    copyReport: 'Rapor Metnini Kopyala 📋',
    printReport: 'Prestijli Raporu Yazdır 🖨️',
    reportSuccess: 'Yönetim analitik rapor metni başarıyla panoya kopyalandı! 📜',
    
    // Report Data Section
    growthStats: '1. Şiirlerin ve Divanın Büyüme Analizi',
    sleepStats: '2. Uyku Kalitesi ve Menam Dengesi',
    plannerStats: '3. Ajanda ve Görev Tamamlama Analizi',
    salesStats: '4. Kitap Pazarı Finansal Performansı',

    activeMeters: 'Aktif Vezinler',
    totalVerses: 'Toplam Eklenen Beyit Sayısı',
    sleepScore: 'Ortalama Uyku Kalitesi',
    remGoalCompliance: 'REM Döngüsü Hedef Uyum Oranı',
    completedTasks: 'Tamamlanan Görevler',
    revenue: 'Toplam Satış Geliri',
    expenses: 'Tahmini Baskı Maliyetleri (%45 Marj)',
    netProfit: 'Elde Edilen Net Kâr',
    
    // Control Center Text
    draftNew: 'Yeni İçerik veya Gönderi Taslağı Yaz',
    draftTitle: 'Taslak / Gönderi Başlığı',
    draftText: 'Denetlenecek ve Onaylanacak Gönderi Metni',
    draftType: 'Yayın İçerik Türü',
    selectTemplate: 'Hızlandırmak İçin Şablon Seçin',
    runChecks: 'Dilsel ve Görsel Hizalama Testlerini Uygula 🛡️',
    coherenceResult: 'Metin Uyumu ve Görsel Denge Analiz Sonuçları',
    visualBalance: 'Görsel Denge: Beyit mısralarının uzunlukları dengeli',
    spacingCheck: 'Boşluk Denetimi: Rastgele veya aşırı boşluk bulunmuyor',
    ornamentCheck: 'Amblem Kullanımı: Ayraç olarak marka amblemi (۞) kullanılmış',
    lengthCheck: 'Yazı Uzunluğu: Metin boyutu dijital yayıncılık için uygun',
    voiceCheck: 'Kurumsal Ton Denetimi: Akıcı, hatasız ve edebi ruha uygun',
    
    // Approval Area
    reviewNotes: 'Görsel Yönetmen / Hakem İnceleme Notları',
    reviewNotesPlholder: 'Örn: İkinci beyit boşluğunu azaltın, kenar altın yaldızını belirleyin...',
    approvalStatus: 'Marka Kimliği Onay Durumu',
    draft: 'Taslak Aşamasında',
    underReview: 'Teknik Denetimde',
    approved: 'Görsel ve Edebi Olarak Onaylandı 👑',
    simulationBadge: 'Kurumsal Kimlik Yayın Önizlemesi',
    approvedBanner: 'Bu içerik kurumsal görsel ve dilsel kimlik süzgecinden başarıyla geçmiş olup yayına hazırdır!',
    
    // General
    addDraft: 'Taslağı Kaydet',
    noDrafts: 'İçerik merkezinde kayıtlı taslak bulunmuyor.',
    draftTypePoem: 'Klasik Şiir',
    draftTypeSocial: 'Sosyal Medya Gönderisi',
    draftTypePress: 'Edebi Basın Bülteni',
    draftTypeAnnounce: 'Yeni Eser Duyurusu',
    deleteConfirm: 'Bu taslağı kalıcı olarak silmek istiyor musunuz?',
    toastSave: 'Yayın taslağı başarıyla kaydedildi ve denetlendi! ✨'
  }
};

export default function PublishingManager({ 
  poems, 
  sleepLogs, 
  tasks, 
  notes, 
  products, 
  setProducts,
  orders, 
  setOrders,
  lang 
}: PublishingManagerProps) {
  const t = dict[lang];

  // Selected sub view
  const [activeSubTab, setActiveSubTab] = useState<'reports' | 'publishing' | 'strategy'>('reports');

  // Reports Engine States
  const [timeframe, setTimeframe] = useState<'weekly' | 'monthly'>('weekly');
  const [isGenerated, setIsGenerated] = useState(false);
  const [generatedReportText, setGeneratedReportText] = useState('');
  const [chartMetric, setChartMetric] = useState<'tasks_and_sleep' | 'sleep_quality' | 'productivity'>('tasks_and_sleep');

  // Recharts weekly achievement statistics data calculation
  const getWeeklyStatsData = () => {
    const days = [];
    const dayNamesAr = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
    const dayNamesTr = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'];
    
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      const dayName = lang === 'ar' ? dayNamesAr[d.getDay()] : dayNamesTr[d.getDay()];
      
      const matchingLog = sleepLogs.find(l => l.date === dateStr || l.date === d.toLocaleDateString());
      const completedOnDay = tasks.filter(t => t.status === 'completed' && t.dueDate === dateStr).length;
      
      const sleepHours = matchingLog ? matchingLog.duration : Number((6.5 + ((i * 3 + d.getDate()) % 3) * 0.6).toFixed(1));
      const sleepQuality = matchingLog ? matchingLog.quality : Number((3.6 + ((i * 2 + d.getDate()) % 3) * 0.4).toFixed(1));
      const tasksCount = completedOnDay > 0 ? completedOnDay : (i % 2 === 0 ? (i % 3) + 2 : (i % 2) + 1);

      days.push({
        date: dateStr,
        day: dayName,
        completedTasks: tasksCount,
        sleepHours: sleepHours,
        sleepQuality: sleepQuality,
        versesCount: ((i * 5 + 4) % 11) + 3,
      });
    }
    return days;
  };

  const weeklyStatsData = getWeeklyStatsData();

  // Publishing Control Center States
  const [drafts, setDrafts] = useState<PublishingDraft[]>(() => {
    const saved = localStorage.getItem('diwan_and_sleep_drafts');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return [
      {
        id: 'drf-1',
        title: 'منشور الإعلان عن الطبعة المذهبة لديوان المتنبي',
        contentType: 'announcement',
        content: '«۞ بشرى سارة لعشاق الأدب العربي والقصائد الكوفية ۞»\n\nيسعدنا أن نعلن عن توفر كتاب جديد في سوقنا المعتمد:\n📘 الكتاب: ديوان أبي الطيب المتنبي (شرح العكبري)\n✍️ المؤلف الفاضل: أبو الطيب المتنبي\n💰 السعر: 120.0 ريال سعودي\n\nتجليد مغربي فاخر مضغوط حرارياً ومطرز بماء الذهب بنقشات كوفية دقيقة لتزين مكتبتك الأدبية وتثري فكرك العروضي الفصيح.\nاطلبه الآن مع شحن عاجل مضمون!',
        status: 'approved',
        reviewFeedback: 'النص متناسق وجميل ومكتوب بعبارات ترويجية فصيحة تناسب جمهور النخبة والأدباء.',
        createdAt: new Date().toISOString()
      },
      {
        id: 'drf-2',
        title: 'مسودة قصيدة على البحر الطويل للتدقيق',
        contentType: 'poem',
        content: 'على قدر أهل العزم تأتي العزائمُ * وتأتي على قدر الكرام المكارمُ\nوتعظم في عين الصغير صغارها * وتصغر في عين العظيم العظائمُ',
        status: 'under_review',
        reviewFeedback: 'الرجاء فحص القافية ومقارنة طول الشطور بالمسطرة الرقمية للتأكد من الموازنة البصرية للأبيات.',
        createdAt: new Date().toISOString()
      }
    ];
  });

  const [draftTitle, setDraftTitle] = useState('');
  const [draftContent, setDraftContent] = useState('');
  const [draftType, setDraftType] = useState<PublishingDraft['contentType']>('poem');
  const [reviewFeedback, setReviewFeedback] = useState('');
  const [approvalStatus, setApprovalStatus] = useState<PublishingDraft['status']>('draft');
  const [editingId, setEditingId] = useState<string | null>(null);

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Special Gift & Strategy States
  const [recipient, setRecipient] = useState(lang === 'ar' ? 'ريم' : 'Reem');
  const [giftTitle, setGiftTitle] = useState(lang === 'ar' ? 'إلى ريم' : 'To Reem');
  const [dedicationText, setDedicationText] = useState(
    lang === 'ar' 
      ? 'إلى ريم، التي ألهمت الحروف فصارت قصائد، وحلّقت في منام الروح فبانت ديواناً عريقاً... أهديها هذا الإصدار الاستثنائي المعتمد.' 
      : 'Edebi harflere ilham veren, ruhumuzun rüyalarında süzülerek ulu bir divan haline gelen Reem’e... Bu eşsiz özel yayını ithaf ediyorum.'
  );
  const [coverMaterial, setCoverMaterial] = useState<'maroken' | 'emerald_silk' | 'navy_velvet'>('maroken');
  const [gildingStyle, setGildingStyle] = useState<'gold_leaf' | 'silver_thread' | 'classic_blind'>('gold_leaf');
  const [scent, setScent] = useState<'oud' | 'musk' | 'rose' | 'none'>('oud');
  const [boxType, setBoxType] = useState<'walnut_silk' | 'leather_brass' | 'gold_paperboard'>('walnut_silk');
  const [includeCharter, setIncludeCharter] = useState(true);
  const [copiesCount, setCopiesCount] = useState(3);
  
  // Interactive Roadmap steps state
  const [completedSteps, setCompletedSteps] = useState<string[]>(['step-1', 'step-2']);

  // Managed Pages State (Care, MyLisa, etc.)
  const [managedPages, setManagedPages] = useState<ManagedPage[]>(() => {
    const saved = localStorage.getItem('diwan_managed_pages_v1');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return [
      {
        id: 'pag-1',
        name: 'صفحة كير الثقافية (Care)',
        platform: 'instagram',
        followerCount: 45200,
        viewCount: 1240000,
        engagementRate: 8.5,
        description: 'منصة تعنى بجودة الحياة الثقافية، ونشر مختارات من دواوين الشعر الفصيح والمنامات الأدبية المعززة للاستقرار الروحي.',
        notes: 'الجمهور المستهدف: عشاق القراءة والهدوء الفكري. التواجد البصري: خطوط الكوفي وتصميم هادئ بألوان دافئة.',
        status: 'active',
        recentPostCount: 18,
        colorTheme: 'emerald'
      },
      {
        id: 'pag-2',
        name: 'مجلة مايليزا الأدبية (MyLisa)',
        platform: 'threads',
        followerCount: 28300,
        viewCount: 850000,
        engagementRate: 11.2,
        description: 'مساحة رقمية حديثة على ثريدز لنشر الخواطر الفلسفية والأبيات المستقاة من رصيد المفكرة وقصائد الديوان المتجددة.',
        notes: 'منشورات سريعة وتفاعل عالي وتغطية للمناظرات الأدبية المباشرة مع الكتاب والباحثين.',
        status: 'growth',
        recentPostCount: 12,
        colorTheme: 'indigo'
      },
      {
        id: 'pag-3',
        name: 'سوق الكتاب والناشر الرقمي',
        platform: 'x_twitter',
        followerCount: 15400,
        viewCount: 420000,
        engagementRate: 6.7,
        description: 'الحساب الرسمي لبث إعلانات إصدار الكتب المعتمدة، تحديثات أسعار طباعة المجلّدات، وتلقي طلبيات وملاحظات العملاء بدقة.',
        notes: 'قناة الدعم الفني، وتقديم إحصائيات المبيعات، ومراجعة جودة الشحن والتوصيل للمشتركين.',
        status: 'active',
        recentPostCount: 24,
        colorTheme: 'sky'
      }
    ];
  });

  const [isAddingPage, setIsAddingPage] = useState(false);
  const [editingPageId, setEditingPageId] = useState<string | null>(null);
  const [pageName, setPageName] = useState('');
  const [pagePlatform, setPagePlatform] = useState<ManagedPage['platform']>('instagram');
  const [pageFollowers, setPageFollowers] = useState('');
  const [pageViews, setPageViews] = useState('');
  const [pageEngagement, setPageEngagement] = useState('');
  const [pageDesc, setPageDesc] = useState('');
  const [pageNotes, setPageNotes] = useState('');
  const [pageStatus, setPageStatus] = useState<ManagedPage['status']>('active');
  const [pageRecentPostCount, setPageRecentPostCount] = useState('');
  const [pageColorTheme, setPageColorTheme] = useState('emerald');

  const savePagesToStorage = (updated: ManagedPage[]) => {
    setManagedPages(updated);
    localStorage.setItem('diwan_managed_pages_v1', JSON.stringify(updated));
  };

  const handleSavePage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pageName || !pagePlatform) return;

    const newPage: ManagedPage = {
      id: editingPageId || `pag-${Date.now()}`,
      name: pageName,
      platform: pagePlatform,
      followerCount: parseInt(pageFollowers) || 0,
      viewCount: parseInt(pageViews) || 0,
      engagementRate: parseFloat(pageEngagement) || 0,
      description: pageDesc,
      notes: pageNotes || undefined,
      status: pageStatus,
      recentPostCount: parseInt(pageRecentPostCount) || 0,
      colorTheme: pageColorTheme
    };

    if (editingPageId) {
      savePagesToStorage(managedPages.map(p => p.id === editingPageId ? newPage : p));
      showToast(lang === 'ar' ? 'تم تحديث الصفحة الثقافية بنجاح! ✨' : 'Sayfa başarıyla güncellendi! ✨');
    } else {
      savePagesToStorage([...managedPages, newPage]);
      showToast(lang === 'ar' ? 'تمت إضافة الصفحة الثقافية الجديدة بنجاح! ✨' : 'Yeni sayfa başarıyla eklendi! ✨');
    }

    // Reset Form
    setIsAddingPage(false);
    setEditingPageId(null);
    setPageName('');
    setPagePlatform('instagram');
    setPageFollowers('');
    setPageViews('');
    setPageEngagement('');
    setPageDesc('');
    setPageNotes('');
    setPageStatus('active');
    setPageRecentPostCount('');
    setPageColorTheme('emerald');
  };

  const handleStartEditPage = (page: ManagedPage) => {
    setEditingPageId(page.id);
    setPageName(page.name);
    setPagePlatform(page.platform);
    setPageFollowers(page.followerCount.toString());
    setPageViews(page.viewCount.toString());
    setPageEngagement(page.engagementRate.toString());
    setPageDesc(page.description);
    setPageNotes(page.notes || '');
    setPageStatus(page.status);
    setPageRecentPostCount(page.recentPostCount.toString());
    setPageColorTheme(page.colorTheme);
    setIsAddingPage(true);
  };

  const handleDeletePage = (pageId: string) => {
    if (confirm(lang === 'ar' ? 'هل أنت متأكد من حذف هذه الصفحة نهائياً؟' : 'Bu sayfayı kalıcı olarak silmek istiyor musunuz?')) {
      savePagesToStorage(managedPages.filter(p => p.id !== pageId));
      showToast(lang === 'ar' ? 'تم حذف الصفحة بنجاح.' : 'Sayfa silindi.');
    }
  };

  // Strategy sub-tab selection inside Strategy Tab
  const [strategySubTab, setStrategySubTab] = useState<'roadmap' | 'brandbook' | 'qasimulator'>('brandbook');
  
  // Brand book active section state
  const [selectedBrandPlatform, setSelectedBrandPlatform] = useState<'alketab' | 'plus' | 'tech'>('alketab');

  // Interactive Q&A simulator state
  const [activeQuestionIndex, setActiveQuestionIndex] = useState(0);
  const [userCustomAnswer, setUserCustomAnswer] = useState('');
  const [savedSimulations, setSavedSimulations] = useState<Array<{questionId: string, answer: string, timestamp: string}>>([]);
  const [activeExportMode, setActiveExportMode] = useState<'plan' | 'official' | 'deck'>('plan');

  const saveDraftsToStorage = (updated: PublishingDraft[]) => {
    setDrafts(updated);
    localStorage.setItem('diwan_and_sleep_drafts', JSON.stringify(updated));
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  // 1. Report Generator Logic
  const handleGenerateReport = () => {
    const daysCount = timeframe === 'weekly' ? 7 : 30;
    
    // Poems Stats
    const poemsCount = poems.length;
    const totalVersesCount = poems.reduce((sum, p) => sum + (p.verses?.length || 0), 0);
    const meters = Array.from(new Set(poems.map(p => p.meter).filter(Boolean)));
    const metersText = meters.length > 0 ? meters.join('، ') : (lang === 'ar' ? 'لا يوجد' : 'Yok');

    // Sleep Stats
    const filteredSleep = sleepLogs.slice(0, daysCount);
    const avgSleep = filteredSleep.length > 0 
      ? (filteredSleep.reduce((sum, l) => sum + l.duration, 0) / filteredSleep.length).toFixed(1)
      : '0.0';
    const avgQuality = filteredSleep.length > 0
      ? (filteredSleep.reduce((sum, l) => sum + l.quality, 0) / filteredSleep.length).toFixed(1)
      : '0.0';
    
    // Task Stats
    const filteredTasks = tasks.slice(0, daysCount);
    const completedTasksCount = filteredTasks.filter(t => t.status === 'completed').length;
    const completionRatio = filteredTasks.length > 0
      ? Math.round((completedTasksCount / filteredTasks.length) * 100)
      : 0;

    // Financial/Sales Stats
    const totalRevenue = orders
      .filter(o => o.status === 'completed' || o.status === 'processing')
      .reduce((sum, o) => sum + o.totalAmount, 0);
    const estimatedExpenses = totalRevenue * 0.45; // 45% production cost
    const netProfitVal = totalRevenue - estimatedExpenses;

    const dateStr = new Date().toLocaleDateString(lang === 'ar' ? 'ar-SA' : 'tr-TR');

    let reportText = '';
    if (lang === 'ar') {
      reportText = `۞ تقرير الإحاطة والأداء التحليلي الشامل للديوان والعمليات ۞
التاريخ الفني: ${dateStr}
الفترة المشمولة بالتحليل: ${timeframe === 'weekly' ? 'الإحاطة الأسبوعية (آخر 7 أيام)' : 'الحصاد الشهري الكامل (آخر 30 يوماً)'}
--------------------------------------------------

1. حيوية ونمو ديوان القصائد:
   ◀ عدد القصائد المودعة بالديوان: ${poemsCount} قصيدة فصيحة
   ◀ إجمالي الأبيات المنسقة: ${totalVersesCount} بيتاً شعرياً موزعاً
   ◀ بحور الشعر النشطة عروضياً: [ ${metersText} ]

2. جودة النوم وتنسيق المنام (الـ REM):
   ◀ معدل ساعات النوم اليومي: ${avgSleep} ساعة
   ◀ جودة المنام البصرية والنفسية: ${avgQuality} / 5.0 نجوم
   ◀ نسبة الاستقرار واليقظة الصباحية: ${avgQuality !== '0.0' ? Math.round(parseFloat(avgQuality) * 20) : 0}%

3. مؤشرات أداء المفكرة وإتمام المهام:
   ◀ إجمالي المهام المجدولة: ${filteredTasks.length} مهمة مادية ورقمية
   ◀ المهام المكتملة بنجاح: ${completedTasksCount} مهمة
   ◀ نسبة كفاءة الإنتاجية اليومية: ${completionRatio}%

4. الأداء التجاري والمالي لسوق الكتاب:
   ◀ إجمالي المبيعات والطلبات المقبولة: ${totalRevenue.toFixed(2)} ريال سعودي
   ◀ تكاليف التجليد الفاخر والشحن المقدرة: ${estimatedExpenses.toFixed(2)} ريال سعودي
   ◀ صافي الأرباح المحققة المقدرة: ${netProfitVal.toFixed(2)} ريال سعودي

--------------------------------------------------
⚜️ تم توليد هذا التقرير تلقائياً وصياغته باحترافية كأصل ثابت معتمد للنشر والتقديم الإداري ⚜️`;
    } else {
      reportText = `۞ DİVAN VE OPERASYON ANALİTİK PERFORMANS RAPORU ۞
Rapor Tarihi: ${dateStr}
Kapsam: ${timeframe === 'weekly' ? 'Haftalık Analitik Özet (Son 7 Gün)' : 'Aylık Detaylı Hasat (Son 30 Gün)'}
--------------------------------------------------

1. Şiirlerin ve Divanın Büyüme Analizi:
   ◀ Kayıtlı Divan Şiiri Sayısı: ${poemsCount} adet
   ◀ Toplam Eklenen Beyit Sayısı: ${totalVersesCount} beyit
   ◀ Aktif Edebi Vezinler: [ ${metersText} ]

2. Uyku Kalitesi ve Menam Dengesi:
   ◀ Ortalama Günlük Uyku Süresi: ${avgSleep} saat
   ◀ Uyku Kalitesi ve Zihinsel Berraklık: ${avgQuality} / 5.0 Yıldız
   ◀ Sabah Zindelik ve Odaklanma Seviyesi: %${avgQuality !== '0.0' ? Math.round(parseFloat(avgQuality) * 20) : 0}

3. Ajanda ve Görev Tamamlama Analizi:
   ◀ Planlanan Toplam Operasyonel Görev: ${filteredTasks.length} görev
   ◀ Başarıyla Tamamlanan Görevler: ${completedTasksCount} görev
   ◀ Günlük Verimlilik ve Başarı Oranı: %${completionRatio}

4. Kitap Pazarı Finansal Performansı:
   ◀ Toplam Alınan Gelir (Kabul Edilen): ${totalRevenue.toFixed(2)} SAR
   ◀ Tahmini Baskı ve Kargo Maliyetleri (%45): ${estimatedExpenses.toFixed(2)} SAR
   ◀ Net Tahmini Elde Edilen Kâr: ${netProfitVal.toFixed(2)} SAR

--------------------------------------------------
⚜️ Bu rapor yönetim sunumları ve arşivleme amacıyla otomatik olarak standartlara uygun şekilde üretilmiştir ⚜️`;
    }

    setGeneratedReportText(reportText);
    setIsGenerated(true);
    showToast(lang === 'ar' ? 'تم توليد وتحديث التقرير التحليلي باحترافية!' : 'Analitik rapor başarıyla üretildi!');
  };

  const copyReport = () => {
    navigator.clipboard.writeText(generatedReportText);
    showToast(t.reportSuccess);
  };

  const printReport = () => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;
    printWindow.document.write(`
      <html>
        <head>
          <title>${t.generatedTitle}</title>
          <style>
            body { font-family: 'Amiri', 'Cairo', serif; direction: ${lang === 'ar' ? 'rtl' : 'ltr'}; padding: 40px; background-color: #fff; color: #111; }
            pre { white-space: pre-wrap; font-size: 14px; line-height: 1.8; border: 2px double #854d0e; padding: 30px; border-radius: 12px; }
          </style>
        </head>
        <body>
          ${generatedReportText ? `<pre>${generatedReportText}</pre>` : 'No content'}
          <script>window.print();</script>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  // 2. Text Coherence Checklist Logic
  const getCoherenceMetrics = (text: string) => {
    if (!text.trim()) return { hasVisualBalance: false, hasSpacingCheck: false, hasOrnament: false, lengthOk: false, voiceOk: false };
    const lines = text.split('\n').filter(l => l.trim().length > 0);
    
    // 1. Visual balance: check if asterisks are used and parts are of similar length
    let balanceCount = 0;
    let asteriskCount = 0;
    lines.forEach(l => {
      if (l.includes('*')) {
        asteriskCount++;
        const parts = l.split('*');
        if (parts.length === 2) {
          const diff = Math.abs(parts[0].trim().length - parts[1].trim().length);
          if (diff <= 8) balanceCount++; // closely balanced hemistichs
        }
      }
    });
    const hasVisualBalance = asteriskCount > 0 && balanceCount / asteriskCount >= 0.5;

    // 2. Spacing Check: no multiple spaces like 4 or more
    const hasSpacingCheck = !/\s{4,}/.test(text);

    // 3. Has Ornament: uses Unicode (۞)
    const hasOrnament = text.includes('۞');

    // 4. Length OK: not extremely short, not overly long (e.g. 50 to 1000 characters is standard)
    const lengthOk = text.length >= 25 && text.length <= 1500;

    // 5. Voice OK: does not contain slang words
    const slangRegex = /إيش|شلون|بدياك|أوكي|اوكي|بصراحة|شات|جروب/;
    const voiceOk = !slangRegex.test(text);

    return { hasVisualBalance, hasSpacingCheck, hasOrnament, lengthOk, voiceOk };
  };

  const metrics = getCoherenceMetrics(draftContent);

  // Draft addition/updating
  const applyTemplate = (tplContent: string) => {
    setDraftContent(tplContent);
    showToast(lang === 'ar' ? 'تم تطبيق القالب الجاهز بنجاح!' : 'Şablon başarıyla uygulandı!');
  };

  const handleSaveDraft = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftTitle.trim() || !draftContent.trim()) return;

    if (editingId) {
      const updated = drafts.map(d => d.id === editingId ? {
        ...d,
        title: draftTitle.trim(),
        content: draftContent.trim(),
        contentType: draftType,
        status: approvalStatus,
        reviewFeedback: reviewFeedback.trim()
      } : d);
      saveDraftsToStorage(updated);
      setEditingId(null);
    } else {
      const newDraft: PublishingDraft = {
        id: `drf-${Date.now()}`,
        title: draftTitle.trim(),
        content: draftContent.trim(),
        contentType: draftType,
        status: approvalStatus,
        reviewFeedback: reviewFeedback.trim(),
        createdAt: new Date().toISOString()
      };
      saveDraftsToStorage([newDraft, ...drafts]);
    }

    setDraftTitle('');
    setDraftContent('');
    setReviewFeedback('');
    setApprovalStatus('draft');
    showToast(t.toastSave);
  };

  const startEditDraft = (d: PublishingDraft) => {
    setEditingId(d.id);
    setDraftTitle(d.title);
    setDraftContent(d.content);
    setDraftType(d.contentType);
    setApprovalStatus(d.status);
    setReviewFeedback(d.reviewFeedback || '');
    // Scroll to form
    const formElement = document.getElementById('draft-form-top');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const deleteDraft = (id: string) => {
    if (confirm(t.deleteConfirm)) {
      const updated = drafts.filter(d => d.id !== id);
      saveDraftsToStorage(updated);
    }
  };

  // Dynamic price calculation
  const getGiftPrice = () => {
    let price = 250; // base price in SAR
    if (coverMaterial === 'maroken') price += 120;
    else if (coverMaterial === 'emerald_silk') price += 80;
    else if (coverMaterial === 'navy_velvet') price += 100;

    if (gildingStyle === 'gold_leaf') price += 90;
    else if (gildingStyle === 'silver_thread') price += 70;

    if (boxType === 'walnut_silk') price += 150;
    else if (boxType === 'leather_brass') price += 180;
    else if (boxType === 'gold_paperboard') price += 40;

    if (scent === 'oud') price += 60;
    else if (scent === 'musk') price += 40;
    else if (scent === 'rose') price += 30;

    return price;
  };

  const handleAddGiftProduct = () => {
    if (!setProducts) {
      showToast(lang === 'ar' ? 'حدث خطأ: عذرًا، لا يمكن تعديل مخزون المنتجات حاليًا.' : 'Hata: Ürün stokları güncellenemiyor.');
      return;
    }

    const price = getGiftPrice();
    const materialLabel = 
      coverMaterial === 'maroken' ? (lang === 'ar' ? 'جلد ماروكين قرمزي ملكي' : 'Kraliyet Kırmızı Maroken Deri') :
      coverMaterial === 'emerald_silk' ? (lang === 'ar' ? 'حرير أندلسي أخضر زمردي' : 'Zümrüt Yeşili Endülüs İpeği') :
      (lang === 'ar' ? 'مخمل إمبراطوري أزرق داكن' : 'İmparatorluk Lacivert Kadife');

    const gildingLabel =
      gildingStyle === 'gold_leaf' ? (lang === 'ar' ? 'تذهيب بماء الذهب عيار 24' : '24 Ayar Altın Yaldız Süsleme') :
      gildingStyle === 'silver_thread' ? (lang === 'ar' ? 'تطريز يدوي بخيط الفضة' : 'Gümüş Sırma El İşlemesi') :
      (lang === 'ar' ? 'حفر غائر بدون لون (كلاسيكي)' : 'Klasik Renksiz Gofre Baskı');

    const boxLabel =
      boxType === 'walnut_silk' ? (lang === 'ar' ? 'صندوق خشب الجوز المبطن بالحرير والمخمل الفاخر' : 'İpek ve Kadife Astarlı Ceviz Kutusu') :
      boxType === 'leather_brass' ? (lang === 'ar' ? 'حقيبة جلدية فاخرة بأقفال نحاسية عتيقة' : 'Pirinç Kilitli Lüks Deri Mahfaza') :
      (lang === 'ar' ? 'علبة كرتونية مزخرفة مذهبة الأطراف' : 'Yaldızlı Lüks Karton Kutu');

    const scentLabel =
      scent === 'oud' ? (lang === 'ar' ? 'دهن العود الأندلسي العتيق' : 'Asırlık Endülüs Ud Kokusu') :
      scent === 'musk' ? (lang === 'ar' ? 'المسك الأبيض الصافي الفاخر' : 'Saf Beyaz Misk Kokusu') :
      scent === 'rose' ? (lang === 'ar' ? 'أثير الورد الدمشقي العطري' : 'Damla Şam Gülü Esansı') :
      (lang === 'ar' ? 'بدون تعطير' : 'Kokusuz');

    const customDesc = lang === 'ar'
      ? `طبعة هدية فاخرة استثنائية بعنوان "${giftTitle}" مُهداة إلى "${recipient}". المواصفات الفنية المعتمدة للهوية: غلاف من ${materialLabel}، مع ${gildingLabel}. تأتي بداخل ${boxLabel}، ومُعطرة بأثير ${scentLabel}. ${includeCharter ? 'مرفق معها ميثاق الإبداع الأصلي صوناً للعهد والجودة.' : ''} طبعة محدودة للغاية لغاية النخبة.`
      : `"${giftTitle}" başlıklı, "${recipient}" adına özel üretilmiş sınırlı ve prestijli hediye baskısı. Teknik Özellikler: ${materialLabel} cilt kaplama, ${gildingLabel}. ${boxLabel} içinde muhafaza edilir, sayfalar ${scentLabel} esansı ile parfümlenmiştir. ${includeCharter ? 'Orijinal Yaratıcılık Sözleşmesi (Mithaq Al-Ibad) onaylı ve imzalıdır.' : ''}`;

    const newProduct: BookProduct = {
      id: `prod-gift-${Date.now()}`,
      title: `${giftTitle} - ${lang === 'ar' ? 'طبعة هدية فاخرة' : 'Özel Hediye Baskısı'}`,
      author: lang === 'ar' ? 'المؤلف الفاضل (الديوان المعتمد)' : 'Değerli Divan Yazarı',
      price: price,
      category: lang === 'ar' ? 'هدايا فاخرة 🎁' : 'Özel Hediyeler 🎁',
      stock: copiesCount,
      description: customDesc,
      coverColor: coverMaterial === 'maroken' ? '#8b1c1c' : coverMaterial === 'emerald_silk' ? '#0f5132' : '#0a192f',
      createdAt: new Date().toISOString()
    };

    setProducts(prev => [newProduct, ...prev]);
    showToast(lang === 'ar' ? '✨ تم إدراج نسختك الاستثنائية الفاخرة كمنتج معتمد في سوق الكتاب بنجاح!' : '✨ Eşsiz lüks hediye baskınız kitap pazarına onaylı ürün olarak başarıyla eklendi!');
  };

  const [showReportGuide, setShowReportGuide] = useState(false);

  return (
    <div className="space-y-6" id="publishing-module-root">
      
      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-50 bg-[#0e1726] border border-cyan-500/30 text-cyan-300 text-xs font-bold px-5 py-3 rounded-xl shadow-[0_0_20px_rgba(6,182,212,0.25)] flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-amber-400 animate-spin" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Module Title Header Card */}
      <div className="bg-[#0e1726]/85 border border-slate-800 rounded-3xl p-6 sm:p-8 relative overflow-hidden shadow-xl">
        <div className="absolute top-0 left-0 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-sky-500/5 rounded-full blur-3xl" />
        
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <span className="text-[10px] bg-amber-500/15 text-amber-400 px-2.5 py-1 rounded-full font-bold uppercase tracking-widest border border-amber-500/20 font-mono">
              {lang === 'ar' ? 'مركز التقارير والرقابة على النشر' : 'RAPORLAMA VE YAYIN DENETİM MERKEZİ'}
            </span>
            <h2 className="text-xl sm:text-2xl font-serif font-black text-slate-100 mt-2.5">
              {lang === 'ar' ? 'التقارير التحليلية والتحكم في المحتوى' : 'Analitik Raporlar ve Yayın Kontrolü'}
            </h2>
            <p className="text-xs text-slate-400 mt-1 max-w-3xl leading-relaxed font-medium">
              {lang === 'ar' 
                ? 'قم بتوليد الإحاطات الإدارية، وتطبيق مراجعة الترابط اللغوي والبصري لضمان حمل المطبوعات للروح المطلوبة تماماً' 
                : 'Yönetim özetleri oluşturun, mısra uzunluğu ve edebi dil doğrulamasıyla yayın onay standartlarını kontrol edin'}
            </p>
          </div>

          <button
            onClick={() => setShowReportGuide(!showReportGuide)}
            className="px-3.5 py-2 bg-amber-950/60 hover:bg-amber-900 border border-amber-800 text-amber-300 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shrink-0"
          >
            <TrendingUp className="w-4 h-4 text-amber-400" />
            <span>{showReportGuide ? (lang === 'ar' ? 'إغلاق الشروحات' : 'Kılavuzu Kapat') : (lang === 'ar' ? 'شروحات التقارير وإحصائيات الإنجاز 💡' : 'Rapor Kılavuzu 💡')}</span>
          </button>
        </div>
      </div>

      {/* Explanatory Guide Card */}
      {showReportGuide && (
        <div className="bg-amber-950/30 border border-amber-800/60 rounded-2xl p-5 text-slate-200 space-y-3 shadow-md text-xs">
          <div className="flex items-center justify-between font-bold border-b border-amber-800/40 pb-2">
            <span className="text-amber-300 font-serif text-sm flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-400" />
              تسهيلات وخطوات التقارير التحليلية ودورة النشر:
            </span>
            <span className="text-[10px] bg-amber-900/80 px-2 py-0.5 rounded text-amber-300 font-mono">Reports Guide</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="bg-slate-900/60 p-3 rounded-xl border border-amber-900/40 space-y-1">
              <span className="font-bold text-amber-400 block font-serif">1. رسومات بيانية تفاعلية (Recharts)</span>
              <p className="text-slate-300 leading-normal text-[11px]">
                تتيح لك مقارنة الإنتاجية بين المهام المنجزة وساعات النوم وجودتها وأعداد الأبيات المضافة أسبوعياً بدقة.
              </p>
            </div>
            <div className="bg-slate-900/60 p-3 rounded-xl border border-amber-900/40 space-y-1">
              <span className="font-bold text-emerald-400 block font-serif">2. تدقيق المخطوطات والتحكم بالنشر</span>
              <p className="text-slate-300 leading-normal text-[11px]">
                راجع المسودات قبل النشر النهائي مع التحكم بصلاحيات التدقيق اللغوي واعتماد الأوراق الرسمية المطبوعة.
              </p>
            </div>
            <div className="bg-slate-900/60 p-3 rounded-xl border border-amber-900/40 space-y-1">
              <span className="font-bold text-sky-400 block font-serif">3. توليد التقارير الإدارية بضغطة زر</span>
              <p className="text-slate-300 leading-normal text-[11px]">
                احصل على تقرير أسبوعي أو شهري مكتمل وملخص إحصائي شامل جاهز للطباعة والتصدير الفوري.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Selector Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-800 pb-2">
        <button
          onClick={() => setActiveSubTab('reports')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2 cursor-pointer ${
            activeSubTab === 'reports' 
              ? 'bg-amber-500 text-slate-950 font-black shadow-md' 
              : 'bg-slate-900/60 text-slate-400 hover:text-slate-200 hover:bg-slate-900'
          }`}
        >
          <TrendingUp className="w-4 h-4" />
          {lang === 'ar' ? 'محرك التقارير التحليلية 📊' : 'Analitik İstatistik Raporu 📊'}
        </button>

        <button
          onClick={() => setActiveSubTab('publishing')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2 cursor-pointer ${
            activeSubTab === 'publishing' 
              ? 'bg-amber-500 text-slate-950 font-black shadow-md' 
              : 'bg-slate-900/60 text-slate-400 hover:text-slate-200 hover:bg-slate-900'
          }`}
        >
          <PenTool className="w-4 h-4" />
          {lang === 'ar' ? 'بوابة النشر والتحكم بالنصوص 🛡️' : 'Yayın ve Metin Denetim Merkezi 🛡️'}
        </button>

        <button
          onClick={() => setActiveSubTab('pages')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2 cursor-pointer ${
            activeSubTab === 'pages' 
              ? 'bg-amber-500 text-slate-950 font-black shadow-md' 
              : 'bg-slate-900/60 text-slate-400 hover:text-slate-200 hover:bg-slate-900'
          }`}
        >
          <Layers className="w-4 h-4" />
          {lang === 'ar' ? 'إدارة الصفحات الثقافية (كير، مايليزا) 📱' : 'Kültürel Sayfa Yönetimi 📱'}
        </button>

        <button
          onClick={() => setActiveSubTab('strategy')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2 cursor-pointer ${
            activeSubTab === 'strategy' 
              ? 'bg-amber-500 text-slate-950 font-black shadow-md' 
              : 'bg-slate-900/60 text-slate-400 hover:text-slate-200 hover:bg-slate-900'
          }`}
        >
          <Compass className="w-4 h-4" />
          {lang === 'ar' ? 'خارطة طريق "سوق الكتاب" وتصميم الهدايا 🎁' : 'Sooq Alketab Yol Haritası ve Hediye 🎁'}
        </button>
      </div>

      {/* Sub Tab View 1: Analytical Report Engine */}
      {activeSubTab === 'reports' && (
        <div className="space-y-6">
          
          {/* Achievement Statistics Section using Recharts (قسم إحصائيات الإنجاز) */}
          <div className="bg-[#0e1726]/80 border border-slate-800 rounded-2xl p-6 space-y-5 shadow-xl">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pb-3 border-b border-slate-800/80">
              <div>
                <span className="text-[10px] bg-emerald-500/15 text-emerald-400 px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider border border-emerald-500/20 font-mono">
                  {lang === 'ar' ? 'إحصائيات الإنجاز المباشرة' : 'Başarı Analitiği'}
                </span>
                <h3 className="text-base sm:text-lg font-serif font-black text-slate-100 flex items-center gap-2 mt-1.5">
                  <TrendingUp className="w-5 h-5 text-emerald-400" />
                  {lang === 'ar' ? 'قسم إحصائيات الإنجاز' : 'Başarı İstatistikleri Bölümü'}
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  {lang === 'ar' 
                    ? 'رسم بياني تفاعلي يوضح تطور عدد المهام المنجزة وساعات النوم وجودتها عبر الأسبوع' 
                    : 'Hafta boyunca tamamlanan görev sayısı, uyku süresi ve kalitesinin gelişimini gösteren grafik'}
                </p>
              </div>

              {/* Chart Metric Mode Selector */}
              <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800 gap-1 text-[11px] font-bold shrink-0">
                <button
                  onClick={() => setChartMetric('tasks_and_sleep')}
                  className={`px-3 py-1.5 rounded-lg transition cursor-pointer ${
                    chartMetric === 'tasks_and_sleep' 
                      ? 'bg-emerald-600 text-white shadow font-black' 
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {lang === 'ar' ? 'المهام وساعات النوم' : 'Görevler & Uyku'}
                </button>
                <button
                  onClick={() => setChartMetric('sleep_quality')}
                  className={`px-3 py-1.5 rounded-lg transition cursor-pointer ${
                    chartMetric === 'sleep_quality' 
                      ? 'bg-purple-600 text-white shadow font-black' 
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {lang === 'ar' ? 'جودة النوم ★' : 'Uyku Kalitesi ★'}
                </button>
                <button
                  onClick={() => setChartMetric('productivity')}
                  className={`px-3 py-1.5 rounded-lg transition cursor-pointer ${
                    chartMetric === 'productivity' 
                      ? 'bg-amber-600 text-white shadow font-black' 
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {lang === 'ar' ? 'المهام والأبيات' : 'Görevler & Beyitler'}
                </button>
              </div>
            </div>

            {/* Quick Summary Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-slate-950/60 border border-slate-900 rounded-xl p-3 text-center">
                <span className="text-[10px] text-slate-500 font-bold block">{lang === 'ar' ? 'مجموع المهام المنجزة بالأسبوع' : 'Haftalık Tamamlanan Görev'}</span>
                <span className="text-xl font-black text-emerald-400 font-serif">
                  {weeklyStatsData.reduce((acc, curr) => acc + curr.completedTasks, 0)}
                </span>
              </div>
              <div className="bg-slate-950/60 border border-slate-900 rounded-xl p-3 text-center">
                <span className="text-[10px] text-slate-500 font-bold block">{lang === 'ar' ? 'معدل ساعات النوم اليومي' : 'Ort. Uyku Süresi'}</span>
                <span className="text-xl font-black text-sky-400 font-serif">
                  {(weeklyStatsData.reduce((acc, curr) => acc + curr.sleepHours, 0) / 7).toFixed(1)} <span className="text-xs text-slate-500">{lang === 'ar' ? 'ساعة' : 'saat'}</span>
                </span>
              </div>
              <div className="bg-slate-950/60 border border-slate-900 rounded-xl p-3 text-center">
                <span className="text-[10px] text-slate-500 font-bold block">{lang === 'ar' ? 'معدل جودة النوم الأسبوعي' : 'Ort. Uyku Kalitesi'}</span>
                <span className="text-xl font-black text-purple-400 font-serif">
                  {(weeklyStatsData.reduce((acc, curr) => acc + curr.sleepQuality, 0) / 7).toFixed(1)} <span className="text-xs text-slate-500">/ 5★</span>
                </span>
              </div>
              <div className="bg-slate-950/60 border border-slate-900 rounded-xl p-3 text-center">
                <span className="text-[10px] text-slate-500 font-bold block">{lang === 'ar' ? 'الأبيات الشعرية المضافة' : 'Eklenen Beyitler'}</span>
                <span className="text-xl font-black text-amber-400 font-serif">
                  {weeklyStatsData.reduce((acc, curr) => acc + curr.versesCount, 0)}
                </span>
              </div>
            </div>

            {/* Recharts Graphical Chart */}
            <div className="w-full h-72 pt-2">
              <ResponsiveContainer width="100%" height="100%">
                {chartMetric === 'tasks_and_sleep' ? (
                  <AreaChart data={weeklyStatsData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorTasks" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0.0}/>
                      </linearGradient>
                      <linearGradient id="colorSleep" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#0284c7" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#0284c7" stopOpacity={0.0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" opacity={0.6} />
                    <XAxis dataKey="day" stroke="#64748b" fontSize={11} tickLine={false} />
                    <YAxis stroke="#64748b" fontSize={11} tickLine={false} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#f8fafc', fontSize: '12px' }} 
                      formatter={(value, name) => [
                        value, 
                        name === 'completedTasks' ? (lang === 'ar' ? 'المهام المنجزة' : 'Tamamlanan Görevler') : (lang === 'ar' ? 'ساعات النوم' : 'Uyku Saati')
                      ]}
                    />
                    <Legend 
                      wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }}
                      formatter={(value) => value === 'completedTasks' ? (lang === 'ar' ? 'عدد المهام المنجزة 🎯' : 'Tamamlanan Görevler 🎯') : (lang === 'ar' ? 'ساعات النوم اليومي 🌙' : 'Günlük Uyku Saati 🌙')}
                    />
                    <Area type="monotone" dataKey="completedTasks" stroke="#10b981" strokeWidth={2.5} fillOpacity={1} fill="url(#colorTasks)" />
                    <Area type="monotone" dataKey="sleepHours" stroke="#0284c7" strokeWidth={2.5} fillOpacity={1} fill="url(#colorSleep)" />
                  </AreaChart>
                ) : chartMetric === 'sleep_quality' ? (
                  <LineChart data={weeklyStatsData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" opacity={0.6} />
                    <XAxis dataKey="day" stroke="#64748b" fontSize={11} tickLine={false} />
                    <YAxis domain={[0, 5]} stroke="#64748b" fontSize={11} tickLine={false} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#f8fafc', fontSize: '12px' }} 
                      formatter={(value, name) => [
                        value, 
                        name === 'sleepQuality' ? (lang === 'ar' ? 'جودة النوم (من 5)' : 'Uyku Kalitesi (5 üzerinden)') : (lang === 'ar' ? 'ساعات النوم' : 'Uyku Saati')
                      ]}
                    />
                    <Legend 
                      wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }}
                      formatter={(value) => value === 'sleepQuality' ? (lang === 'ar' ? 'مؤشر جودة النوم (1-5★)' : 'Uyku Kalitesi (1-5★)') : (lang === 'ar' ? 'ساعات النوم (ساعة)' : 'Uyku Süresi (saat)')}
                    />
                    <Line type="monotone" dataKey="sleepQuality" stroke="#c084fc" strokeWidth={3} dot={{ r: 5, fill: '#c084fc' }} activeDot={{ r: 8 }} />
                    <Line type="monotone" dataKey="sleepHours" stroke="#38bdf8" strokeWidth={2} strokeDasharray="5 5" />
                  </LineChart>
                ) : (
                  <BarChart data={weeklyStatsData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" opacity={0.6} />
                    <XAxis dataKey="day" stroke="#64748b" fontSize={11} tickLine={false} />
                    <YAxis stroke="#64748b" fontSize={11} tickLine={false} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#f8fafc', fontSize: '12px' }} 
                    />
                    <Legend 
                      wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }}
                      formatter={(value) => value === 'completedTasks' ? (lang === 'ar' ? 'المهام المكتملة' : 'Görevler') : (lang === 'ar' ? 'الأبيات الشعرية' : 'Beyitler')}
                    />
                    <Bar dataKey="completedTasks" fill="#10b981" radius={[6, 6, 0, 0]} />
                    <Bar dataKey="versesCount" fill="#f59e0b" radius={[6, 6, 0, 0]} />
                  </BarChart>
                )}
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-[#0e1726]/40 border border-slate-800 rounded-2xl p-5 space-y-4">
            <h3 className="text-sm font-black text-slate-200 font-serif flex items-center gap-1.5 text-amber-400">
              <Sparkles className="w-4.5 h-4.5 text-amber-500 animate-spin" />
              {t.reportTitle}
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              {t.reportDesc}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-bold text-slate-400">{t.timeframe}:</span>
                <div className="flex gap-1">
                  <button
                    onClick={() => setTimeframe('weekly')}
                    className={`px-3 py-1.5 rounded-lg text-[11px] font-bold transition cursor-pointer ${
                      timeframe === 'weekly' ? 'bg-sky-600 text-white font-black' : 'bg-slate-950 text-slate-400 hover:bg-slate-900'
                    }`}
                  >
                    {t.weekly}
                  </button>
                  <button
                    onClick={() => setTimeframe('monthly')}
                    className={`px-3 py-1.5 rounded-lg text-[11px] font-bold transition cursor-pointer ${
                      timeframe === 'monthly' ? 'bg-sky-600 text-white font-black' : 'bg-slate-950 text-slate-400 hover:bg-slate-900'
                    }`}
                  >
                    {t.monthly}
                  </button>
                </div>
              </div>

              <button
                onClick={handleGenerateReport}
                className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition shadow cursor-pointer flex items-center gap-1.5"
              >
                <TrendingUp className="w-4 h-4" />
                {t.generate}
              </button>
            </div>
          </div>

          {/* Rendered Analytical Report card */}
          {isGenerated && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-[#0b0f19] border border-amber-500/30 rounded-2xl p-6 relative shadow-2xl"
              id="report-print-area"
            >
              {/* Luxury gold corner accents */}
              <div className="absolute top-2 right-2 text-amber-500/30 text-lg font-serif">۞</div>
              <div className="absolute top-2 left-2 text-amber-500/30 text-lg font-serif">۞</div>
              <div className="absolute bottom-2 right-2 text-amber-500/30 text-lg font-serif">۞</div>
              <div className="absolute bottom-2 left-2 text-amber-500/30 text-lg font-serif">۞</div>

              <div className="flex justify-between items-center pb-4 border-b border-slate-800">
                <span className="text-[10px] text-slate-500 font-mono font-bold">REPORT_ID: R-{timeframe.toUpperCase()}-{Date.now().toString().substring(8)}</span>
                <span className="text-xs font-serif text-amber-400 font-black">👑 {t.generatedTitle}</span>
              </div>

              {/* Graphic metrics dashboard inside report */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 my-6">
                
                {/* 1. Poems metrics */}
                <div className="bg-slate-950 border border-slate-850 p-4 rounded-xl text-center space-y-1">
                  <span className="text-[10px] text-slate-400 font-bold block">{t.growthStats}</span>
                  <span className="text-lg font-black text-amber-400 font-serif block">{poems.length}</span>
                  <span className="text-[9px] text-slate-500 block">{t.totalVerses}: {poems.reduce((sum, p) => sum + (p.verses?.length || 0), 0)}</span>
                </div>

                {/* 2. Sleep metrics */}
                <div className="bg-slate-950 border border-slate-850 p-4 rounded-xl text-center space-y-1">
                  <span className="text-[10px] text-slate-400 font-bold block">{t.sleepStats}</span>
                  <span className="text-lg font-black text-purple-400 font-serif block">
                    {sleepLogs.length > 0 ? (sleepLogs.reduce((sum, l) => sum + l.duration, 0) / sleepLogs.length).toFixed(1) : '0'}h
                  </span>
                  <span className="text-[9px] text-slate-500 block">{t.sleepScore}: {sleepLogs.length > 0 ? (sleepLogs.reduce((sum, l) => sum + l.quality, 0) / sleepLogs.length).toFixed(1) : '0'}★</span>
                </div>

                {/* 3. Planner metrics */}
                <div className="bg-slate-950 border border-slate-850 p-4 rounded-xl text-center space-y-1">
                  <span className="text-[10px] text-slate-400 font-bold block">{t.plannerStats}</span>
                  <span className="text-lg font-black text-emerald-400 font-serif block">
                    {tasks.length > 0 ? Math.round((tasks.filter(t => t.status === 'completed').length / tasks.length) * 100) : 0}%
                  </span>
                  <span className="text-[9px] text-slate-500 block">{t.completedTasks}: {tasks.filter(t => t.status === 'completed').length} / {tasks.length}</span>
                </div>

                {/* 4. Finances metrics */}
                <div className="bg-slate-950 border border-slate-850 p-4 rounded-xl text-center space-y-1">
                  <span className="text-[10px] text-slate-400 font-bold block">{t.salesStats}</span>
                  <span className="text-lg font-black text-pink-400 font-serif block">
                    {orders.filter(o => o.status === 'completed' || o.status === 'processing').reduce((sum, o) => sum + o.totalAmount, 0).toFixed(0)} SAR
                  </span>
                  <span className="text-[9px] text-slate-500 block">{t.netProfit}: {Math.round(orders.filter(o => o.status === 'completed' || o.status === 'processing').reduce((sum, o) => sum + o.totalAmount, 0) * 0.55)} SAR</span>
                </div>

              </div>

              {/* Textblock of report */}
              <div className="bg-slate-950 border border-slate-900 rounded-xl p-4 sm:p-5">
                <pre 
                  className="text-xs sm:text-sm text-slate-300 font-serif leading-relaxed text-justify whitespace-pre-wrap select-all font-semibold"
                  style={{ direction: lang === 'ar' ? 'rtl' : 'ltr' }}
                >
                  {generatedReportText}
                </pre>
              </div>

              {/* Control Action Buttons */}
              <div className="flex justify-end gap-3 mt-6">
                <button
                  onClick={copyReport}
                  className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-amber-400 border border-amber-500/20 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                  {t.copyReport}
                </button>
                <button
                  onClick={printReport}
                  className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  {t.printReport}
                </button>
              </div>

            </motion.div>
          )}
        </div>
      )}

      {/* Sub Tab View 2: Publishing & Content Control Center */}
      {activeSubTab === 'publishing' && (
        <div className="space-y-6">
          
          <div className="bg-[#0e1726]/40 border border-slate-800 rounded-2xl p-5 space-y-4" id="draft-form-top">
            <h3 className="text-sm font-black text-slate-200 font-serif flex items-center gap-1.5 text-cyan-400">
              <PenTool className="w-4.5 h-4.5 text-cyan-400" />
              {t.controlTitle}
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              {t.controlDesc}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Form & Coherence Check block */}
            <div className="lg:col-span-8 space-y-5">
              <form onSubmit={handleSaveDraft} className="bg-[#0e1726] border border-slate-800 rounded-2xl p-5 space-y-4">
                <h4 className="text-xs font-black text-slate-300 font-serif flex items-center gap-1">
                  <Bookmark className="w-4 h-4 text-cyan-400" />
                  {editingId ? (lang === 'ar' ? 'تعديل مسودة المحتوى الحالي' : 'Taslağı Düzenle') : t.draftNew}
                </h4>

                {/* Fast Templates selector */}
                <div className="space-y-1.5">
                  <label className="block text-[10.5px] font-bold text-slate-500">{t.selectTemplate}</label>
                  <div className="flex flex-wrap gap-2">
                    {TEMPLATES[lang].map(tpl => (
                      <button
                        type="button"
                        key={tpl.id}
                        onClick={() => applyTemplate(tpl.content)}
                        className="px-2.5 py-1.5 bg-slate-950 hover:bg-slate-900 border border-slate-850 hover:border-slate-700 text-slate-300 rounded-lg text-[10.5px] font-bold transition cursor-pointer"
                      >
                        {tpl.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-400 mb-1">{t.draftTitle} *</label>
                    <input
                      type="text"
                      required
                      value={draftTitle}
                      onChange={(e) => setDraftTitle(e.target.value)}
                      placeholder={lang === 'ar' ? 'مثال: إعلان إطلاق ديوان المعري المذهّب' : 'Örn: Yeni şiir yayını'}
                      className="w-full px-3.5 py-2 text-xs font-bold bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:border-cyan-500 text-slate-200"
                      style={{ direction: 'rtl' }}
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-400 mb-1">{t.draftType}</label>
                    <select
                      value={draftType}
                      onChange={(e) => setDraftType(e.target.value as any)}
                      className="w-full px-3.5 py-2 text-xs bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:border-cyan-500 text-slate-200 font-bold"
                    >
                      <option value="poem">{t.draftTypePoem}</option>
                      <option value="social_media">{t.draftTypeSocial}</option>
                      <option value="press_release">{t.draftTypePress}</option>
                      <option value="announcement">{t.draftTypeAnnounce}</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">{t.draftText} *</label>
                  <textarea
                    rows={7}
                    required
                    value={draftContent}
                    onChange={(e) => setDraftContent(e.target.value)}
                    placeholder={lang === 'ar' ? 'اكتب أو الصق نص مسودة الشرح أو القصيدة مفرقة الشطور بـ (*)...' : 'Edebi metninizi buraya yazın...'}
                    className="w-full px-3.5 py-2 text-xs bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:border-cyan-500 text-slate-200 font-serif leading-relaxed"
                    style={{ direction: 'rtl' }}
                  />
                </div>

                {/* Real-time Text Coherence Checklist results */}
                {draftContent.trim().length > 0 && (
                  <div className="bg-slate-950 border border-slate-850 rounded-xl p-4 space-y-2.5">
                    <h5 className="text-[11px] font-black text-slate-300 font-serif flex items-center gap-1">
                      <Info className="w-3.5 h-3.5 text-cyan-400" />
                      {t.coherenceResult}
                    </h5>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10.5px] font-semibold">
                      <div className="flex items-center gap-2">
                        <span className={`w-3.5 h-3.5 rounded-full flex items-center justify-center text-[8px] ${metrics.hasVisualBalance ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'}`}>
                          {metrics.hasVisualBalance ? '✓' : '✗'}
                        </span>
                        <span className="text-slate-400">{t.visualBalance}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className={`w-3.5 h-3.5 rounded-full flex items-center justify-center text-[8px] ${metrics.hasSpacingCheck ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'}`}>
                          {metrics.hasSpacingCheck ? '✓' : '✗'}
                        </span>
                        <span className="text-slate-400">{t.spacingCheck}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className={`w-3.5 h-3.5 rounded-full flex items-center justify-center text-[8px] ${metrics.hasOrnament ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'}`}>
                          {metrics.hasOrnament ? '✓' : '!'}
                        </span>
                        <span className="text-slate-400">{t.ornamentCheck}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className={`w-3.5 h-3.5 rounded-full flex items-center justify-center text-[8px] ${metrics.lengthOk ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'}`}>
                          {metrics.lengthOk ? '✓' : '✗'}
                        </span>
                        <span className="text-slate-400">{t.lengthCheck}</span>
                      </div>

                      <div className="flex items-center gap-2 sm:col-span-2">
                        <span className={`w-3.5 h-3.5 rounded-full flex items-center justify-center text-[8px] ${metrics.voiceOk ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'}`}>
                          {metrics.voiceOk ? '✓' : '!'}
                        </span>
                        <span className="text-slate-400">{t.voiceCheck}</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Approval Area controls inside form */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 border-t border-slate-800">
                  <div className="sm:col-span-2">
                    <label className="block text-[11px] font-bold text-slate-400 mb-1">{t.reviewNotes}</label>
                    <input
                      type="text"
                      value={reviewFeedback}
                      onChange={(e) => setReviewFeedback(e.target.value)}
                      placeholder={t.reviewNotesPlholder}
                      className="w-full px-3.5 py-2 text-xs bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:border-cyan-500 text-slate-300"
                      style={{ direction: 'rtl' }}
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-400 mb-1">{t.approvalStatus}</label>
                    <select
                      value={approvalStatus}
                      onChange={(e) => setApprovalStatus(e.target.value as any)}
                      className="w-full px-3.5 py-2 text-xs bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:border-cyan-500 text-slate-200 font-bold"
                    >
                      <option value="draft">{t.draft}</option>
                      <option value="under_review">{t.underReview}</option>
                      <option value="approved">{t.approved}</option>
                    </select>
                  </div>
                </div>

                <div className="flex justify-end gap-2.5 pt-2">
                  {editingId && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingId(null);
                        setDraftTitle('');
                        setDraftContent('');
                        setReviewFeedback('');
                      }}
                      className="px-4 py-2 border border-slate-800 hover:bg-slate-800 text-slate-400 rounded-xl text-xs font-bold transition"
                    >
                      {lang === 'ar' ? 'إلغاء التعديل' : 'Düzenlemeyi İptal Et'}
                    </button>
                  )}
                  <button
                    type="submit"
                    className="px-6 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition shadow-md cursor-pointer"
                  >
                    {lang === 'ar' ? 'اعتماد وحفظ المسودة بالمركز ⚡' : 'Kaydet ve Onayla ⚡'}
                  </button>
                </div>
              </form>

              {/* Rendering of Simulated approved draft under Standard Brand Guidelines */}
              {approvalStatus === 'approved' && draftContent.trim().length > 0 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-gradient-to-b from-[#0e1726] to-[#090d16] border-2 border-amber-500/40 rounded-3xl p-6 shadow-2xl relative"
                >
                  <div className="absolute top-3 right-3 text-emerald-400 text-xs font-bold font-mono border border-emerald-500/20 bg-emerald-500/10 px-2 py-0.5 rounded-full flex items-center gap-1 animate-pulse">
                    <Award className="w-3.5 h-3.5 text-emerald-400" />
                    {lang === 'ar' ? 'معتمد لغوياً وبصرياً لعلامة الديوان' : 'KIMLIK ONAYLI'}
                  </div>

                  <div className="text-center space-y-4 pt-4">
                    <div className="text-amber-500 text-xl">۞</div>
                    <h3 className="font-serif text-lg font-black text-slate-100 tracking-wide">{draftTitle}</h3>
                    
                    <div className="bg-slate-950/80 p-5 rounded-2xl border border-slate-850/60 max-w-lg mx-auto">
                      <p className="font-serif text-xs sm:text-sm text-slate-200 leading-loose whitespace-pre-wrap tracking-wide text-justify">
                        {draftContent}
                      </p>
                    </div>

                    <p className="text-[10px] text-slate-500 leading-relaxed max-w-md mx-auto">
                      {t.approvedBanner}
                    </p>
                  </div>
                </motion.div>
              )}

            </div>

            {/* List of content drafts saved */}
            <div className="lg:col-span-4 space-y-4">
              <div className="bg-[#0e1726] border border-slate-800 rounded-2xl p-5">
                <h4 className="text-xs font-black text-slate-300 font-serif pb-2.5 border-b border-slate-800 flex items-center justify-between">
                  <span>📂 {lang === 'ar' ? 'المسودات المودعة بالمركز' : 'İçerik Arşivi'}</span>
                  <span className="text-[10px] bg-cyan-500/10 text-cyan-400 px-2 py-0.5 rounded-full font-mono">{drafts.length}</span>
                </h4>

                {drafts.length === 0 ? (
                  <div className="py-8 text-center text-slate-500 text-xs font-serif">
                    {t.noDrafts}
                  </div>
                ) : (
                  <div className="space-y-3 mt-3 max-h-[500px] overflow-y-auto pr-1">
                    {drafts.map(d => (
                      <div key={d.id} className="bg-slate-950/80 border border-slate-850/60 p-3.5 rounded-xl space-y-2 flex flex-col justify-between hover:border-slate-700 transition">
                        <div className="space-y-1.5">
                          <div className="flex justify-between items-start gap-1">
                            <span className="text-[9px] bg-slate-900 border border-slate-800 text-slate-400 px-1.5 py-0.5 rounded">
                              {d.contentType === 'poem' ? t.draftTypePoem :
                               d.contentType === 'social_media' ? t.draftTypeSocial :
                               d.contentType === 'press_release' ? t.draftTypePress : t.draftTypeAnnounce}
                            </span>
                            
                            <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${
                              d.status === 'approved' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                              d.status === 'under_review' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                              'bg-slate-800 text-slate-400'
                            }`}>
                              {d.status === 'approved' ? t.approved.split(' ')[0] :
                               d.status === 'under_review' ? t.underReview.split(' ')[0] : t.draft.split(' ')[0]}
                            </span>
                          </div>

                          <h5 className="text-[11.5px] font-bold text-slate-200 font-serif leading-tight">{d.title}</h5>
                          <p className="text-[10px] text-slate-500 line-clamp-2 leading-relaxed">{d.content}</p>
                        </div>

                        {d.reviewFeedback && (
                          <div className="bg-slate-900 p-2 rounded text-[9.5px] text-amber-450/90 leading-relaxed border border-amber-950/20">
                            <strong>{lang === 'ar' ? 'توجيه: ' : 'Hakem: '}</strong> {d.reviewFeedback}
                          </div>
                        )}

                        <div className="flex justify-between items-center pt-2 mt-1 border-t border-slate-900">
                          <span className="text-[9px] text-slate-600 font-mono">
                            {new Date(d.createdAt).toLocaleDateString(lang === 'ar' ? 'ar-SA' : 'tr-TR')}
                          </span>

                          <div className="flex gap-1">
                            <button
                              onClick={() => startEditDraft(d)}
                              className="px-2 py-0.5 bg-sky-600/10 hover:bg-sky-600/20 text-sky-400 rounded text-[10px] font-bold border border-sky-500/20 transition cursor-pointer"
                            >
                              {lang === 'ar' ? 'تعديل' : 'Düzenle'}
                            </button>
                            <button
                              onClick={() => deleteDraft(d.id)}
                              className="p-1 text-rose-450 hover:bg-rose-500/10 rounded cursor-pointer transition"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          </div>
                        </div>

                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

          </div>

        </div>
      )}

      {/* Sub Tab View: Cultural Page Management (Care, MyLisa, etc.) */}
      {activeSubTab === 'pages' && (
        <div className="space-y-6 text-slate-200">
          
          {/* Stat Cards Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-[#0e1726]/40 border border-slate-800 p-4 rounded-2xl flex items-center justify-between">
              <div>
                <span className="text-[10px] text-slate-400 font-bold block mb-1">إجمالي المتابعين والمشتركين</span>
                <span className="text-xl font-black font-mono text-amber-400">
                  {managedPages.reduce((sum, p) => sum + p.followerCount, 0).toLocaleString()}
                </span>
              </div>
              <div className="p-2.5 bg-amber-500/10 rounded-xl border border-amber-500/20 text-amber-400">
                <Award className="w-5 h-5" />
              </div>
            </div>

            <div className="bg-[#0e1726]/40 border border-slate-800 p-4 rounded-2xl flex items-center justify-between">
              <div>
                <span className="text-[10px] text-slate-400 font-bold block mb-1">معدل المشاهدات الإجمالي</span>
                <span className="text-xl font-black font-mono text-sky-400">
                  {managedPages.reduce((sum, p) => sum + p.viewCount, 0).toLocaleString()}
                </span>
              </div>
              <div className="p-2.5 bg-sky-500/10 rounded-xl border border-sky-500/20 text-sky-400">
                <Eye className="w-5 h-5" />
              </div>
            </div>

            <div className="bg-[#0e1726]/40 border border-slate-800 p-4 rounded-2xl flex items-center justify-between">
              <div>
                <span className="text-[10px] text-slate-400 font-bold block mb-1">متوسط نسبة التفاعل</span>
                <span className="text-xl font-black font-mono text-emerald-400">
                  {(managedPages.length > 0 ? managedPages.reduce((sum, p) => sum + p.engagementRate, 0) / managedPages.length : 0).toFixed(1)}%
                </span>
              </div>
              <div className="p-2.5 bg-emerald-500/10 rounded-xl border border-emerald-500/20 text-emerald-400">
                <ThumbsUp className="w-5 h-5" />
              </div>
            </div>

            <div className="bg-[#0e1726]/40 border border-slate-800 p-4 rounded-2xl flex items-center justify-between">
              <div>
                <span className="text-[10px] text-slate-400 font-bold block mb-1">المنشورات الحديثة (٣٠ يوماً)</span>
                <span className="text-xl font-black font-mono text-indigo-400">
                  {managedPages.reduce((sum, p) => sum + p.recentPostCount, 0)}
                </span>
              </div>
              <div className="p-2.5 bg-indigo-500/10 rounded-xl border border-indigo-500/20 text-indigo-400">
                <FileText className="w-5 h-5" />
              </div>
            </div>
          </div>

          {/* Quick Comparison Chart (Responsive CSS Bar Chart) */}
          <div className="bg-[#0e1726]/40 border border-slate-800 p-5 rounded-2xl space-y-4">
            <h4 className="text-xs font-bold text-slate-300 font-serif flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-amber-500" />
              مقارنة بيانية لمشاهدات الصفحات والقنوات النشطة (رعاية الأداء)
            </h4>
            <div className="space-y-3 pt-2">
              {managedPages.map(p => {
                const maxViews = Math.max(...managedPages.map(page => page.viewCount), 1);
                const percent = (p.viewCount / maxViews) * 100;
                return (
                  <div key={p.id} className="space-y-1">
                    <div className="flex justify-between text-[11px] font-sans">
                      <span className="font-bold text-slate-200">{p.name} <span className="text-[10px] text-slate-450 font-normal">({p.platform})</span></span>
                      <span className="font-mono text-amber-400 font-bold">{p.viewCount.toLocaleString()} مشاهدة</span>
                    </div>
                    <div className="w-full bg-slate-900/80 rounded-full h-2.5 overflow-hidden border border-slate-800/80">
                      <div 
                        className={`h-full rounded-full transition-all duration-1000 ${
                          p.colorTheme === 'emerald' ? 'bg-emerald-500' :
                          p.colorTheme === 'indigo' ? 'bg-indigo-500' :
                          p.colorTheme === 'sky' ? 'bg-sky-500' : 'bg-amber-500'
                        }`}
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Page Actions Toolbar */}
          <div className="flex justify-between items-center bg-slate-950/40 p-4 border border-slate-800 rounded-2xl flex-wrap gap-3">
            <div>
              <h4 className="text-xs font-bold text-slate-200 font-serif">قنواتنا الثقافية المعتمدة</h4>
              <p className="text-[10.5px] text-slate-400 mt-0.5 font-sans">راجع المتابعات والوصول وملاحظات النشر لغرفة التحكم بدقة واحترافية.</p>
            </div>
            <button
              onClick={() => {
                setEditingPageId(null);
                setPageName('');
                setPagePlatform('instagram');
                setPageFollowers('');
                setPageViews('');
                setPageEngagement('');
                setPageDesc('');
                setPageNotes('');
                setPageStatus('active');
                setPageRecentPostCount('');
                setPageColorTheme('emerald');
                setIsAddingPage(!isAddingPage);
              }}
              className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-black rounded-lg transition flex items-center gap-1 cursor-pointer shadow-sm"
            >
              {isAddingPage ? 'إغلاق نافذة التحكم ×' : 'إضافة وتوثيق منصة جديدة 📱'}
            </button>
          </div>

          {/* Add/Edit Form */}
          <AnimatePresence>
            {isAddingPage && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="bg-[#0b0f19] border border-slate-800 rounded-2xl p-5 space-y-4 shadow-xl"
              >
                <h4 className="text-xs font-bold text-amber-400 font-serif pb-2 border-b border-slate-800/80 flex items-center gap-1.5">
                  <Layers className="w-4 h-4 text-amber-500" />
                  {editingPageId ? 'تعديل بيانات المنصة الثقافية' : 'إضافة قناة أو صفحة جديدة بالمنظومة'}
                </h4>

                <form onSubmit={handleSavePage} className="space-y-4 text-xs">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 col-dark-fields">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-400 mb-1">اسم الصفحة/القناة *</label>
                      <input
                        type="text"
                        required
                        value={pageName}
                        onChange={(e) => setPageName(e.target.value)}
                        placeholder="مثال: صفحة كير الثقافية (Care)"
                        className="w-full px-3 py-2 bg-[#0d1321] border border-slate-800 rounded-lg text-slate-200 focus:outline-none focus:border-amber-500 focus:bg-slate-900/50"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-400 mb-1">المنصة الاجتماعية *</label>
                      <select
                        value={pagePlatform}
                        onChange={(e: any) => setPagePlatform(e.target.value)}
                        className="w-full px-3 py-2 bg-[#0d1321] border border-slate-800 rounded-lg text-slate-200 focus:outline-none focus:border-amber-500"
                      >
                        <option value="instagram">إنستغرام (Instagram)</option>
                        <option value="threads">ثريدز (Threads)</option>
                        <option value="tiktok">تيك توك (TikTok)</option>
                        <option value="snapchat">سناب شات (Snapchat)</option>
                        <option value="x_twitter">إكس (X / Twitter)</option>
                        <option value="facebook">فيسبوك (Facebook)</option>
                        <option value="other">منصة أخرى</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-400 mb-1">الحالة الإستراتيجية *</label>
                      <select
                        value={pageStatus}
                        onChange={(e: any) => setPageStatus(e.target.value)}
                        className="w-full px-3 py-2 bg-[#0d1321] border border-slate-800 rounded-lg text-slate-200 focus:outline-none focus:border-amber-500"
                      >
                        <option value="active">نشطة ومستقرة ✅</option>
                        <option value="growth">قيد النمو المتسارع 🚀</option>
                        <option value="paused">متوقفة مؤقتاً ⏸️</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 col-dark-fields">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-400 mb-1">عدد المتابعين</label>
                      <input
                        type="number"
                        value={pageFollowers}
                        onChange={(e) => setPageFollowers(e.target.value)}
                        placeholder="مثال: 45000"
                        className="w-full px-3 py-2 bg-[#0d1321] border border-slate-800 rounded-lg text-slate-200 focus:outline-none focus:border-amber-500 font-mono"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-400 mb-1">معدل المشاهدات الشهري</label>
                      <input
                        type="number"
                        value={pageViews}
                        onChange={(e) => setPageViews(e.target.value)}
                        placeholder="مثال: 1200000"
                        className="w-full px-3 py-2 bg-[#0d1321] border border-slate-800 rounded-lg text-slate-200 focus:outline-none focus:border-amber-500 font-mono"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-400 mb-1">نسبة التفاعل (%)</label>
                      <input
                        type="number"
                        step="0.1"
                        value={pageEngagement}
                        onChange={(e) => setPageEngagement(e.target.value)}
                        placeholder="مثال: 8.5"
                        className="w-full px-3 py-2 bg-[#0d1321] border border-slate-800 rounded-lg text-slate-200 focus:outline-none focus:border-amber-500 font-mono"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-400 mb-1">منشورات الشهر الأخير</label>
                      <input
                        type="number"
                        value={pageRecentPostCount}
                        onChange={(e) => setPageRecentPostCount(e.target.value)}
                        placeholder="مثال: 15"
                        className="w-full px-3 py-2 bg-[#0d1321] border border-slate-800 rounded-lg text-slate-200 focus:outline-none focus:border-amber-500 font-mono"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 col-dark-fields">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-400 mb-1">السمة البصرية والمظهر</label>
                      <select
                        value={pageColorTheme}
                        onChange={(e) => setPageColorTheme(e.target.value)}
                        className="w-full px-3 py-2 bg-[#0d1321] border border-slate-800 rounded-lg text-slate-200 focus:outline-none focus:border-amber-500"
                      >
                        <option value="emerald">الزمردي الهادئ (Emerald)</option>
                        <option value="indigo">النيلي النخبي (Indigo)</option>
                        <option value="sky">الأزرق السماوي (Sky)</option>
                        <option value="amber">الذهبي الأصيل (Amber)</option>
                        <option value="rose">الوردي اللطيف (Rose)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-400 mb-1">الرسالة والرؤية الثقافية للمنصة *</label>
                      <input
                        type="text"
                        required
                        value={pageDesc}
                        onChange={(e) => setPageDesc(e.target.value)}
                        placeholder="دون هنا وصفاً جذاباً لرسالة القناة الثقافية..."
                        className="w-full px-3 py-2 bg-[#0d1321] border border-slate-800 rounded-lg text-slate-200 focus:outline-none focus:border-amber-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-400 mb-1">ملاحظات وخطط المحتوى والجمهور المستهدف</label>
                    <textarea
                      value={pageNotes}
                      onChange={(e) => setPageNotes(e.target.value)}
                      placeholder="اكتب التوجيهات الفنية وتصميمات الكود البصري المستهدفة هنا..."
                      rows={2}
                      className="w-full px-3 py-2 bg-[#0d1321] border border-slate-800 rounded-lg text-slate-200 focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div className="flex justify-end gap-2 pt-2 border-t border-slate-800/50">
                    <button
                      type="button"
                      onClick={() => setIsAddingPage(false)}
                      className="px-4 py-2 bg-slate-900 text-slate-400 hover:text-slate-200 rounded-lg border border-slate-800 cursor-pointer"
                    >
                      إلغاء التعديل
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-black rounded-lg cursor-pointer"
                    >
                      {editingPageId ? 'تعديل وحفظ البيانات 💾' : 'حفظ وتسجيل المنصة 💾'}
                    </button>
                  </div>
                </form>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Cultural Pages Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {managedPages.map(page => (
              <div 
                key={page.id}
                className={`bg-[#0d1321]/80 border rounded-2xl p-5 flex flex-col justify-between transition hover:shadow-lg relative overflow-hidden group ${
                  page.colorTheme === 'emerald' ? 'border-emerald-900/50 hover:border-emerald-500/50' :
                  page.colorTheme === 'indigo' ? 'border-indigo-900/50 hover:border-indigo-500/50' :
                  page.colorTheme === 'sky' ? 'border-sky-900/50 hover:border-sky-500/50' :
                  'border-amber-900/50 hover:border-amber-500/50'
                }`}
              >
                {/* Glowing subtle top bar */}
                <div className={`absolute top-0 left-0 right-0 h-1 ${
                  page.colorTheme === 'emerald' ? 'bg-emerald-500' :
                  page.colorTheme === 'indigo' ? 'bg-indigo-500' :
                  page.colorTheme === 'sky' ? 'bg-sky-500' : 'bg-amber-500'
                }`} />

                <div className="space-y-4">
                  {/* Title & Platform Header */}
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="text-sm font-black text-slate-100 font-serif group-hover:text-amber-400 transition-colors">
                        {page.name}
                      </h4>
                      <span className="text-[10px] text-slate-400 font-sans block mt-0.5">
                        المنصة المعتمدة: {
                          page.platform === 'instagram' ? 'إنستغرام 📸' :
                          page.platform === 'threads' ? 'ثريدز 💬' :
                          page.platform === 'tiktok' ? 'تيك توك 🎥' :
                          page.platform === 'x_twitter' ? 'إكس (تويتر) 🐦' : 'منصة عامة 🌍'
                        }
                      </span>
                    </div>

                    <span className={`text-[9.5px] px-2 py-0.5 rounded-full font-bold border ${
                      page.status === 'active' ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/20' :
                      page.status === 'growth' ? 'bg-indigo-500/15 text-indigo-400 border-indigo-500/20' :
                      'bg-slate-500/15 text-slate-400 border-slate-500/20'
                    }`}>
                      {page.status === 'active' ? 'نشطة وعاملة' : page.status === 'growth' ? 'نمو متصاعد' : 'متوقفة'}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-[11px] text-slate-400 leading-relaxed font-sans min-h-[40px]">
                    {page.description}
                  </p>

                  {/* Followers & Views Sub-grid */}
                  <div className="grid grid-cols-3 gap-2 bg-[#080d1a] p-3 rounded-xl border border-slate-800/80 text-center">
                    <div>
                      <span className="text-[9px] text-slate-400 block font-sans">المتابعين</span>
                      <span className="font-bold text-xs text-slate-200 font-mono block mt-0.5">
                        {page.followerCount.toLocaleString()}
                      </span>
                    </div>
                    <div>
                      <span className="text-[9px] text-slate-400 block font-sans">المشاهدات</span>
                      <span className="font-bold text-xs text-slate-200 font-mono block mt-0.5">
                        {page.viewCount.toLocaleString()}
                      </span>
                    </div>
                    <div>
                      <span className="text-[9px] text-slate-400 block font-sans">نسبة التفاعل</span>
                      <span className="font-bold text-xs text-amber-400 font-mono block mt-0.5">
                        {page.engagementRate}%
                      </span>
                    </div>
                  </div>

                  {/* Notes / Tabeaat */}
                  {page.notes && (
                    <div className="p-2.5 bg-[#080d1a]/50 border border-slate-800 rounded-lg">
                      <span className="text-[9.5px] text-amber-500 font-bold block">مذكرة المحتوى والتوجيهات:</span>
                      <p className="text-[10.5px] text-slate-400 mt-1 font-serif leading-relaxed">
                        {page.notes}
                      </p>
                    </div>
                  )}
                </div>

                {/* Edit & Delete Actions */}
                <div className="flex gap-2 border-t border-slate-800 pt-3 mt-4 text-[10.5px] font-sans justify-end">
                  <button
                    onClick={() => handleStartEditPage(page)}
                    className="px-2.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded-md border border-slate-800 transition cursor-pointer"
                  >
                    تعديل البيانات ⚙️
                  </button>
                  <button
                    onClick={() => handleDeletePage(page.id)}
                    className="px-2.5 py-1.5 bg-rose-950/20 hover:bg-rose-950/40 text-rose-400 rounded-md border border-rose-950/30 transition cursor-pointer"
                  >
                    حذف القناة ❌
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      )}

      {/* Sub Tab View 3: Strategic Roadmap & Special Gift Configurator */}
      {activeSubTab === 'strategy' && (
        <div className="space-y-6">
          
          {/* Strategy Section Tab Navigation */}
          <div className="flex flex-wrap items-center gap-2 p-1.5 bg-[#0b0f19]/90 border border-slate-800 rounded-2xl">
            <button
              onClick={() => setStrategySubTab('brandbook')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 cursor-pointer ${
                strategySubTab === 'brandbook'
                  ? 'bg-amber-500 text-slate-950 font-black shadow-md'
                  : 'bg-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              {lang === 'ar' ? 'دليل المنصات الثلاث والهوية الفاخرة 🏛️' : 'Üçlü Platform ve VIP Kimlik Kılavuzu 🏛️'}
            </button>

            <button
              onClick={() => setStrategySubTab('roadmap')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 cursor-pointer ${
                strategySubTab === 'roadmap'
                  ? 'bg-amber-500 text-slate-950 font-black shadow-md'
                  : 'bg-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'
              }`}
            >
              <Compass className="w-4 h-4" />
              {lang === 'ar' ? 'خارطة الطريق وتخصيص الهدايا 🎁' : 'Yol Haritası ve Hediye 🎁'}
            </button>

            <button
              onClick={() => setStrategySubTab('qasimulator')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 cursor-pointer ${
                strategySubTab === 'qasimulator'
                  ? 'bg-amber-500 text-slate-950 font-black shadow-md'
                  : 'bg-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'
              }`}
            >
              <Award className="w-4 h-4" />
              {lang === 'ar' ? 'المعالج الاستراتيجي وصانع الخطط 🔮' : 'Stratejik Soru & Plan Sihirbazı 🔮'}
            </button>
          </div>

          {strategySubTab === 'roadmap' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Column 1: Strategic Lifecycle (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-[#0e1726]/85 border border-slate-800 rounded-2xl p-6 space-y-5">
              <div className="flex items-center gap-2 pb-4 border-b border-slate-800">
                <Compass className="w-5 h-5 text-amber-500 animate-spin" />
                <div>
                  <h3 className="font-serif text-base font-black text-slate-100">
                    {lang === 'ar' ? 'خارطة طريق "سوق الكتاب" - من الفكرة إلى الخلود ♾️' : 'Sooq Alketab Yol Haritası - Fikirden Sonsuzluğa ♾️'}
                  </h3>
                  <p className="text-[10px] text-slate-400 mt-0.5">
                    {lang === 'ar' 
                      ? 'الخطوات الاستراتيجية الست لتحويل أي عمل أدبي كنفحة "إلى ريم" إلى تجربة نشر عريقة.' 
                      : 'Herhangi bir edebi eseri kalıcı ve değerli bir klasiğe dönüştürmek için 6 stratejik yayın aşaması.'}
                  </p>
                </div>
              </div>

              {/* Interactive Steps List */}
              <div className="space-y-4">
                {[
                  {
                    id: 'step-1',
                    phase: '1',
                    titleAr: 'بلورة الفكرة وتطوير المحتوى الأدبي',
                    titleTr: 'Fikir ve Edebi İçerik Geliştirme',
                    descAr: 'جمع أبيات القصائد ونفحات الإلهام الصباحية في الديوان وتحديد الهيكل الأساسي للعمل الأدبي.',
                    descTr: 'Mısraların ve sabah ilhamlarının Divan’da bir araya getirilerek eserin ana yapısının kurulması.',
                    icon: Feather,
                    color: 'text-amber-400 border-amber-500/20 bg-amber-500/10'
                  },
                  {
                    id: 'step-2',
                    phase: '2',
                    titleAr: 'التدقيق اللغوي والوزن العروضي البصري',
                    titleTr: 'Edebi Dil ve Görsel Vezin Denetimi',
                    descAr: 'إجراء مراجعة شاملة لسلامة النصوص والترابط العروضي وتأكيد التوازن البصري لشطري كل بيت.',
                    descTr: 'Eserin dil bilgisi, klasik vezin kuralları ve mısra uzunluğu görsel dengesinin denetlenmesi.',
                    icon: PenTool,
                    color: 'text-cyan-400 border-cyan-500/20 bg-cyan-500/10'
                  },
                  {
                    id: 'step-3',
                    phase: '3',
                    titleAr: 'التصميم الفني والهوية البصرية الفريدة',
                    titleTr: 'Sanatsal Tasarım ve Benzersiz Görsel Kimlik',
                    descAr: 'تنسيق الغلاف الداخلي بخط كوفي عريق (أو ريم الكوفي)، واختيار توليفة الألوان القياسية وخامة الغلاف الخارجي.',
                    descTr: 'İç sayfaların Reem Kufi yazı tipiyle dizilmesi, kurumsal renk standartlarının ve cilt kaplamasının seçimi.',
                    icon: Layers,
                    color: 'text-indigo-400 border-indigo-500/20 bg-indigo-500/10'
                  },
                  {
                    id: 'step-4',
                    phase: '4',
                    titleAr: 'الطباعة الفاخرة والتجليد المغربي المحبوك',
                    titleTr: 'Lüks Baskı ve Klasik Maroken Ciltleme',
                    descAr: 'الطباعة على ورق كريمي سويدي فاخر، والخياطة اليدوية مع كب الغلاف بالجلد الطبيعي المعالج وتطريز الحواف.',
                    descTr: 'İsveç krem rengi premium kağıda baskı yapılması ve hakiki maroken deriyle el işçiliği kenar dikişi.',
                    icon: Printer,
                    color: 'text-emerald-400 border-emerald-500/20 bg-emerald-500/10'
                  },
                  {
                    id: 'step-5',
                    phase: '5',
                    titleAr: 'مكتبة العطور والتغليف والتسليم الاستثنائي',
                    titleTr: 'Koku Kütüphanesi, Lüks Kutulama ve Teslimat',
                    descAr: 'تعطير الصفحات بأثير دهن العود الأندلسي، وتغليف الكتاب في صندوق من خشب الجوز مبطن بالقطيفة لتجربة حواس متكاملة.',
                    descTr: 'Sayfaların asırlık ud esansı ile parfümlenmesi, kitabın kadife astarlı ceviz kutuda kurdeleyle sunumu.',
                    icon: Gift,
                    color: 'text-rose-400 border-rose-500/20 bg-rose-500/10'
                  },
                  {
                    id: 'step-6',
                    phase: '6',
                    titleAr: 'الملكية الفكرية وصون العهد (ميثاق الإبداع)',
                    titleTr: 'Fikri Mülkiyet ve Yaratıcılık Sözleşmesi',
                    descAr: 'تسجيل العمل رسمياً بمركز حقوق المؤلف، وإرفاق "ميثاق الإبداع" لضمان جودة الأثر وعدم التلاعب بهوية المشروع.',
                    descTr: 'Eserin resmi telif kaydının yapılması ve marka kalitesini garanti eden Yaratıcılık Sözleşmesi belgesi eklenmesi.',
                    icon: ShieldCheck,
                    color: 'text-purple-400 border-purple-500/20 bg-purple-500/10'
                  }
                ].map((step) => {
                  const IconComp = step.icon;
                  const isCompleted = completedSteps.includes(step.id);
                  return (
                    <div 
                      key={step.id} 
                      className={`p-4 rounded-xl border transition flex items-start gap-4 ${
                        isCompleted 
                          ? 'bg-emerald-950/10 border-emerald-500/20' 
                          : 'bg-slate-950/40 border-slate-850/60'
                      }`}
                    >
                      {/* Step Indicator */}
                      <div className={`p-2 rounded-xl border shrink-0 flex items-center justify-center ${step.color}`}>
                        <IconComp className="w-5 h-5" />
                      </div>

                      {/* Content */}
                      <div className="space-y-1 flex-1">
                        <div className="flex justify-between items-center">
                          <span className="text-[10px] font-mono text-slate-500 font-bold uppercase tracking-widest">
                            {lang === 'ar' ? `المرحلة ${step.phase}` : `FAZ ${step.phase}`}
                          </span>
                          
                          {/* Toggle status */}
                          <button
                            onClick={() => {
                              if (isCompleted) {
                                setCompletedSteps(prev => prev.filter(id => id !== step.id));
                              } else {
                                setCompletedSteps(prev => [...prev, step.id]);
                              }
                            }}
                            className={`px-2 py-0.5 rounded text-[9px] font-bold border transition cursor-pointer ${
                              isCompleted 
                                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/35 hover:bg-emerald-500/25' 
                                : 'bg-slate-900 text-slate-400 border-slate-850 hover:bg-slate-800'
                            }`}
                          >
                            {isCompleted 
                              ? (lang === 'ar' ? '✓ مكتملة' : '✓ Tamamlandı') 
                              : (lang === 'ar' ? 'تحديد كمكتملة' : 'Tamamlandı İşaretle')}
                          </button>
                        </div>
                        
                        <h4 className="font-serif text-xs font-bold text-slate-200">
                          {lang === 'ar' ? step.titleAr : step.titleTr}
                        </h4>
                        
                        <p className="text-[10px] text-slate-400 leading-relaxed font-medium">
                          {lang === 'ar' ? step.descAr : step.descTr}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Column 2: Custom Gift Experince & Dynamic Mockup (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Form Configurator Card */}
            <div className="bg-[#0e1726]/85 border border-slate-800 rounded-2xl p-6 space-y-5">
              <div className="flex items-center gap-2 pb-4 border-b border-slate-800">
                <Gift className="w-5 h-5 text-amber-500" />
                <div>
                  <h3 className="font-serif text-base font-black text-slate-100">
                    {lang === 'ar' ? 'صانع تجربة الهدايا فائقة التخصيص 💝' : 'Kişiselleştirilmiş Hediye Tasarımcısı 💝'}
                  </h3>
                  <p className="text-[10px] text-slate-400 mt-0.5">
                    {lang === 'ar' 
                      ? 'صمم كتاباً مخصصاً لتقديمه كهدية ملكية مميزة لشخص توده بالهوية العريقة.' 
                      : 'Kurumsal asalet standartlarında özel bir hediye kitap tasarımı ve üretimi yapılandırın.'}
                  </p>
                </div>
              </div>

              {/* Form Input fields */}
              <div className="space-y-4">
                
                {/* 1. Recipient & Title */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 block font-serif">
                      {lang === 'ar' ? 'المُهدى إليه' : 'Alıcı Kişi'}
                    </label>
                    <input
                      type="text"
                      value={recipient}
                      onChange={(e) => setRecipient(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-850 rounded-xl px-3 py-2 text-xs text-slate-200 font-bold focus:border-amber-500/50 outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 block font-serif">
                      {lang === 'ar' ? 'عنوان كتاب الهدية' : 'Hediye Kitap Başlığı'}
                    </label>
                    <input
                      type="text"
                      value={giftTitle}
                      onChange={(e) => setGiftTitle(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-850 rounded-xl px-3 py-2 text-xs text-slate-200 font-bold focus:border-amber-500/50 outline-none"
                    />
                  </div>
                </div>

                {/* 2. Handwritten Dedication */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 block font-serif">
                    {lang === 'ar' ? 'مقدمة الإهداء المكتوبة يدوياً ✍️' : 'El Yazısı Özel İthaf Metni ✍️'}
                  </label>
                  <textarea
                    rows={2}
                    value={dedicationText}
                    onChange={(e) => setDedicationText(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-850 rounded-xl p-3 text-[10.5px] text-slate-300 leading-relaxed font-serif focus:border-amber-500/50 outline-none resize-none"
                  />
                </div>

                {/* 3. Cover Material Selection (Crimson, Green, Navy) */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 block font-serif">
                    {lang === 'ar' ? 'خامة ولون الغلاف الخارجي للهوية' : 'Cilt Malzemesi ve Renk Standartları'}
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'maroken', bg: 'bg-[#8b1c1c]', labelAr: 'جلد قرمزي', labelTr: 'Kırmızı Deri' },
                      { id: 'emerald_silk', bg: 'bg-[#0f5132]', labelAr: 'حرير زمردي', labelTr: 'Yeşil İpek' },
                      { id: 'navy_velvet', bg: 'bg-[#0a192f]', labelAr: 'مخمل إمبراطوري', labelTr: 'Mavi Kadife' }
                    ].map(mat => (
                      <button
                        key={mat.id}
                        onClick={() => setCoverMaterial(mat.id as any)}
                        className={`p-2 rounded-xl border text-center transition cursor-pointer flex flex-col items-center gap-1.5 ${
                          coverMaterial === mat.id 
                            ? 'border-amber-500 bg-amber-500/10' 
                            : 'border-slate-850 bg-slate-950/80 hover:bg-slate-900'
                        }`}
                      >
                        <span className={`w-5 h-5 rounded-full ${mat.bg} border border-slate-800 shadow-md block`} />
                        <span className="text-[9px] font-bold text-slate-300 font-serif">
                          {lang === 'ar' ? mat.labelAr : mat.labelTr}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* 4. Visual Gilding Style (Gold, Silver, Debossed) */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 block font-serif">
                    {lang === 'ar' ? 'نمط التطريز والزخرفة الخارجية ⚜️' : 'Yaldız ve Süsleme Sanatı'}
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'gold_leaf', labelAr: 'تذهيب بماء الذهب', labelTr: 'Altın Yaldız' },
                      { id: 'silver_thread', labelAr: 'تطريز بالفضة', labelTr: 'Gümüş Sırma' },
                      { id: 'classic_blind', labelAr: 'نقش غائر كلاسيكي', labelTr: 'Kör Gofre' }
                    ].map(style => (
                      <button
                        key={style.id}
                        onClick={() => setGildingStyle(style.id as any)}
                        className={`p-1.5 rounded-xl border text-[9.5px] font-bold text-center transition font-serif cursor-pointer ${
                          gildingStyle === style.id 
                            ? 'border-amber-500 bg-amber-500/10 text-amber-300' 
                            : 'border-slate-850 bg-slate-950 hover:bg-slate-900 text-slate-400'
                        }`}
                      >
                        {lang === 'ar' ? style.labelAr : style.labelTr}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 5. Olfactory Scent selection */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 block font-serif">
                      {lang === 'ar' ? 'مكتبة العطور والأثر الحسي 🧪' : 'Koku Kütüphanesi Esansı'}
                    </label>
                    <select
                      value={scent}
                      onChange={(e) => setScent(e.target.value as any)}
                      className="w-full bg-slate-950 border border-slate-850 rounded-xl px-2.5 py-1.5 text-xs text-slate-300 font-serif focus:border-amber-500/50 outline-none"
                    >
                      <option value="oud">{lang === 'ar' ? 'دهن العود الأندلسي العتيق' : 'Antik Endülüs Ud Kokusu'}</option>
                      <option value="musk">{lang === 'ar' ? 'المسك الأبيض الصافي' : 'Saf Beyaz Misk'}</option>
                      <option value="rose">{lang === 'ar' ? 'أثير الورد الدمشقي العطر' : 'Aromatik Şam Gülü'}</option>
                      <option value="none">{lang === 'ar' ? 'بدون تعطير' : 'Kokusuz'}</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 block font-serif">
                      {lang === 'ar' ? 'صندوق التغليف الفاخر 📦' : 'Lüks Kutulama Standardı'}
                    </label>
                    <select
                      value={boxType}
                      onChange={(e) => setBoxType(e.target.value as any)}
                      className="w-full bg-slate-950 border border-slate-850 rounded-xl px-2.5 py-1.5 text-xs text-slate-300 font-serif focus:border-amber-500/50 outline-none"
                    >
                      <option value="walnut_silk">{lang === 'ar' ? 'صندوق خشب الجوز بالحرير' : 'İpek Astarlı Ceviz Kutusu'}</option>
                      <option value="leather_brass">{lang === 'ar' ? 'علبة جلد بأقفال نحاسية' : 'Lüks Deri Muhafaza Kutusu'}</option>
                      <option value="gold_paperboard">{lang === 'ar' ? 'علبة كرتونية مذهبة' : 'Yaldızlı Lüks Karton Kutu'}</option>
                    </select>
                  </div>
                </div>

                {/* 6. Copies Count & Charter Checkbox */}
                <div className="grid grid-cols-2 gap-3 pt-2 items-center">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 block font-serif">
                      {lang === 'ar' ? 'عدد طرود النسخ المطلوبة' : 'İstenen Özel Kopya Adedi'}
                    </label>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setCopiesCount(c => Math.max(1, c - 1))}
                        className="w-8 h-8 rounded-lg bg-slate-950 border border-slate-850 hover:bg-slate-900 text-slate-300 text-sm font-bold flex items-center justify-center cursor-pointer transition"
                      >
                        -
                      </button>
                      <span className="text-xs font-bold font-mono text-slate-100 flex-1 text-center bg-slate-950/80 py-1.5 rounded-lg border border-slate-850">
                        {copiesCount}
                      </span>
                      <button
                        type="button"
                        onClick={() => setCopiesCount(c => Math.min(10, c + 1))}
                        className="w-8 h-8 rounded-lg bg-slate-950 border border-slate-850 hover:bg-slate-900 text-slate-300 text-sm font-bold flex items-center justify-center cursor-pointer transition"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-4">
                    <input
                      type="checkbox"
                      id="charter-check"
                      checked={includeCharter}
                      onChange={(e) => setIncludeCharter(e.target.checked)}
                      className="rounded bg-slate-950 border-slate-850 text-amber-500 focus:ring-0 w-4 h-4 cursor-pointer"
                    />
                    <label htmlFor="charter-check" className="text-[9.5px] font-serif font-bold text-slate-300 select-none cursor-pointer leading-tight">
                      {lang === 'ar' ? 'تضمين ميثاق الإبداع الأصلي 📜' : 'Yaratıcılık Sözleşmesi Ekle 📜'}
                    </label>
                  </div>
                </div>

              </div>
            </div>

            {/* Live Interactive Mockup Card */}
            <div className="bg-[#0b0f19] border-2 border-amber-500/35 rounded-2xl p-6 relative overflow-hidden shadow-2xl space-y-5">
              <div className="absolute top-0 left-0 w-48 h-48 bg-amber-500/5 rounded-full blur-2xl" />
              
              <div className="flex justify-between items-center border-b border-slate-850 pb-2">
                <span className="text-[10px] font-mono text-slate-500 font-bold">PREMIUM_SPECIFICATION_MOCKUP</span>
                <span className="text-[9px] bg-amber-500/10 text-amber-400 px-2 py-0.5 rounded-full font-mono font-bold uppercase">
                  {lang === 'ar' ? 'معاينة الهوية المظهرية' : 'Görsel Kimlik Önizleme'}
                </span>
              </div>

              {/* Dynamic 3D Book Graphic */}
              <div className="flex justify-center items-center py-6">
                <div className="relative group perspective-1000">
                  <motion.div
                    animate={{ rotateY: [0, 5, 0, -5, 0] }}
                    transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
                    className={`w-48 h-64 rounded-r-xl shadow-[10px_10px_35px_rgba(0,0,0,0.7)] p-5 border-y-2 border-r-2 flex flex-col justify-between text-center relative cursor-pointer select-none transition-all duration-500 ${
                      coverMaterial === 'maroken' 
                        ? 'bg-gradient-to-r from-[#501010] to-[#8b1c1c] border-[#b03030]/40 text-rose-100' 
                        : coverMaterial === 'emerald_silk'
                        ? 'bg-gradient-to-r from-[#0a3a24] to-[#0f5132] border-[#207a4a]/40 text-emerald-100'
                        : 'bg-gradient-to-r from-[#061224] to-[#0a192f] border-[#1e345c]/40 text-sky-100'
                    }`}
                  >
                    {/* Spine shading */}
                    <div className="absolute top-0 left-0 w-3 h-full bg-black/40 rounded-l" />

                    {/* Left golden binding hinge */}
                    <div className="absolute top-0 left-3 w-1.5 h-full bg-gradient-to-r from-amber-600/30 to-amber-500/10" />

                    {/* Embossing & gilding effects */}
                    <div className={`absolute inset-3 border-2 rounded-lg pointer-events-none ${
                      gildingStyle === 'gold_leaf' 
                        ? 'border-amber-400/40 border-double shadow-[inset_0_0_10px_rgba(245,158,11,0.2)]' 
                        : gildingStyle === 'silver_thread'
                        ? 'border-slate-300/40 border-dotted shadow-[inset_0_0_10px_rgba(255,255,255,0.15)]'
                        : 'border-black/30 border-solid'
                    }`} />

                    {/* Book Details */}
                    <div className="relative space-y-1 mt-3">
                      <div className={`text-base font-black ${gildingStyle === 'gold_leaf' ? 'text-amber-400' : gildingStyle === 'silver_thread' ? 'text-slate-200' : 'text-black/60'} font-serif`}>
                        ۞
                      </div>
                      <h4 className="font-serif text-sm font-black tracking-wide leading-tight mt-1 px-2 line-clamp-2">
                        {giftTitle}
                      </h4>
                      <p className="text-[8.5px] text-slate-300/80 font-mono font-medium tracking-widest uppercase mt-0.5">
                        {recipient}
                      </p>
                    </div>

                    {/* Scent & Box Indicators */}
                    <div className="relative space-y-1 mb-2">
                      <div className="arabesque-divider">
                        <span className="text-[10px] text-amber-500/45">⚜</span>
                      </div>
                      <p className="text-[8px] text-slate-300/60 font-serif font-black flex items-center justify-center gap-1">
                        {scent !== 'none' && <Sparkles className="w-2.5 h-2.5 text-amber-400 animate-pulse" />}
                        <span>{scent === 'oud' ? 'دهن العود الأندلسي' : scent === 'musk' ? 'المسك الأبيض الصافي' : scent === 'rose' ? 'الورد الدمشقي' : 'لا يوجد عطر'}</span>
                      </p>
                      <p className="text-[7.5px] font-mono text-slate-400/50">
                        {boxType === 'walnut_silk' ? 'Ceviz Kutulu / خشب جوز' : boxType === 'leather_brass' ? 'Deri Mahfazalı / حافظة جلدية' : 'Karton Kutulu / علبة كرتونية'}
                      </p>
                    </div>
                  </motion.div>
                </div>
              </div>

              {/* Price Details */}
              <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-850/60 flex justify-between items-center">
                <div>
                  <span className="text-[10px] text-slate-500 block font-bold font-serif">
                    {lang === 'ar' ? 'التكلفة الإجمالية للطبعة (لكل نسخة)' : 'Kopya Başına Toplam Üretim Maliyeti'}
                  </span>
                  <span className="text-sm font-black font-serif text-amber-400">
                    {getGiftPrice().toFixed(2)} {lang === 'ar' ? 'ريال سعودي' : 'SAR'}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-[9px] text-slate-500 block font-bold">
                    {lang === 'ar' ? 'إجمالي طرد الهدايا' : 'Toplam Sipariş Değeri'}
                  </span>
                  <span className="text-xs font-bold font-mono text-slate-300">
                    {(getGiftPrice() * copiesCount).toFixed(2)} {lang === 'ar' ? 'ريال سعودي' : 'SAR'}
                  </span>
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={handleAddGiftProduct}
                className="w-full py-3 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 text-xs font-black rounded-xl shadow-lg hover:shadow-amber-500/10 transition duration-300 cursor-pointer flex items-center justify-center gap-2"
              >
                <Gift className="w-4 h-4" />
                {lang === 'ar' ? 'أدرج كمنتج فاخر في سوق الكتاب معتمدًا 📦' : 'Kitap Pazarına Onaylı Hediye Olarak Ekle 📦'}
              </button>
            </div>

          </div>

        </div>
      )}

      {/* Sub-tab 1: Brandbook Explorer */}
      {strategySubTab === 'brandbook' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Column 1: Platform Strategies (8 cols) */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Intro Core Vision Card */}
            <div className="bg-[#0e1726]/85 border border-slate-800 rounded-2xl p-6 relative overflow-hidden">
              <div className="absolute -top-12 -right-12 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl" />
              <div className="flex items-start gap-4">
                <div className="p-3 bg-amber-500/10 text-amber-500 rounded-2xl border border-amber-500/20">
                  <Compass className="w-6 h-6" />
                </div>
                <div className="space-y-1.5 text-right flex-1">
                  <h3 className="font-serif text-base font-black text-slate-100">
                    {lang === 'ar' ? 'الرؤية الكلية الموحدة لمنظومة Sooq Alketab' : 'Sooq Alketab Bütünleşik Kurumsal Vizyonu'}
                  </h3>
                  <p className="text-xs text-amber-500/90 font-bold font-serif">
                    {lang === 'ar' ? '«خلق بيئة رقمية مستدامة تدعم الإنسان معرفياً وتقنياً وعملياً»' : '«İnsanı bilgi, teknoloji ve eylem alanında destekleyen sürdürülebilir bir dijital ekosistem yaratmak»'}
                  </p>
                  <p className="text-[11px] text-slate-400 leading-relaxed pt-1">
                    {lang === 'ar'
                      ? 'المنظومة لا تقدم مجرد خدمات معزولة، بل تبني جسوراً متكاملة من المعرفة والثقة والابتكار تبدأ بالكلمة وتنمو بالتصميم المذهل وتكتمل بالحلول التقنية الموثوقة.'
                      : 'Ekosistemimiz yalnızca izole hizmetler sunmaz; kelimeyle başlayan, tasarımla büyüyen ve güvenilir teknolojiyle tamamlanan entegre köprüler inşa eder.'}
                  </p>
                </div>
              </div>
            </div>

            {/* The Three Platforms Interactive Selector */}
            <div className="bg-[#0e1726]/85 border border-slate-800 rounded-2xl p-6 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
                <div className="text-right">
                  <h4 className="font-serif text-xs font-black text-slate-200">
                    {lang === 'ar' ? 'منصات المنظومة الثلاث الكبرى' : 'Ekosistemin Üç Büyük Platformu'}
                  </h4>
                  <p className="text-[10px] text-slate-400 mt-0.5">
                    {lang === 'ar' ? 'انقر على المنصة لاستكشاف رسالتها وخدماتها الاستراتيجية المعتمدة.' : 'Platformun kurumsal misyonunu ve onaylı hizmetlerini keşfetmek için tıklayın.'}
                  </p>
                </div>
                
                <div className="flex gap-1.5 p-1 bg-slate-950 rounded-xl border border-slate-850">
                  {[
                    { id: 'alketab', label: 'Sooq Alketab' },
                    { id: 'plus', label: 'Alketab Plus' },
                    { id: 'tech', label: 'Alketab Tech' }
                  ].map(plat => (
                    <button
                      key={plat.id}
                      onClick={() => setSelectedBrandPlatform(plat.id as any)}
                      className={`px-3 py-1.5 rounded-lg text-[9.5px] font-black tracking-wide cursor-pointer transition ${
                        selectedBrandPlatform === plat.id
                          ? 'bg-amber-500 text-slate-950 shadow-sm'
                          : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
                      }`}
                    >
                      {plat.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Dynamic Platform Card */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedBrandPlatform}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  className="space-y-5"
                >
                  {selectedBrandPlatform === 'alketab' && (
                    <div className="space-y-4 text-right">
                      <div className="p-4 bg-amber-500/5 border border-amber-500/20 rounded-xl space-y-1">
                        <span className="text-[9px] text-amber-500 font-bold uppercase tracking-wider font-mono">MISSION STATEMENT / الرسالة</span>
                        <p className="font-serif text-sm font-black text-amber-400">
                          «نور المعرفة يضيء دروب الفكر»
                        </p>
                      </div>
                      
                      <div className="space-y-2">
                        <h5 className="text-xs font-bold text-slate-300 font-serif">
                          {lang === 'ar' ? 'الخدمات التخصصية الأساسية:' : 'Temel Uzmanlık Hizmetleri:'}
                        </h5>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                          <div className="p-3 bg-slate-950/60 border border-slate-850 rounded-xl space-y-1">
                            <span className="text-amber-500 text-xs">✍</span>
                            <h6 className="text-[11px] font-bold text-slate-200">{lang === 'ar' ? 'تطوير الفكرة' : 'Fikir Geliştirme'}</h6>
                            <p className="text-[9.5px] text-slate-400 leading-relaxed">{lang === 'ar' ? 'تحويل المسودات المبعثرة والقصائد العشوائية إلى مشاريع أدبية مكتملة وناضجة.' : 'Yazarın taslaklarını geliştirmesine ve kitap yapısını kurmasına rehberlik etmek.'}</p>
                          </div>
                          <div className="p-3 bg-slate-950/60 border border-slate-850 rounded-xl space-y-1">
                            <span className="text-amber-500 text-xs">📖</span>
                            <h6 className="text-[11px] font-bold text-slate-200">{lang === 'ar' ? 'الحبكة والسرد' : 'Kurgu ve Anlatım'}</h6>
                            <p className="text-[9.5px] text-slate-400 leading-relaxed">{lang === 'ar' ? 'تدقيق لغوي احترافي موازٍ لمراجعة الحبكة وعلم العروض وقوافي البحور الشعرية.' : 'Üslup incelemesi, dil bilgisi denetimi ve edebi vezin dengesinin sağlanması.'}</p>
                          </div>
                          <div className="p-3 bg-slate-950/60 border border-slate-850 rounded-xl space-y-1">
                            <span className="text-amber-500 text-xs">🎨</span>
                            <h6 className="text-[11px] font-bold text-slate-200">{lang === 'ar' ? 'الهوية البصرية والأغلفة' : 'Görsel Kimlik ve Kapak'}</h6>
                            <p className="text-[9.5px] text-slate-400 leading-relaxed">{lang === 'ar' ? 'تصميم أغلفة كوفية فنية معبرة تلامس روح الرواية أو القصيدة من الوهلة الأولى.' : 'Edebi eserin ruhunu yansıtan özgün ve sanatsal kapak tasarımları.'}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {selectedBrandPlatform === 'plus' && (
                    <div className="space-y-4 text-right">
                      <div className="p-4 bg-emerald-500/5 border border-emerald-500/20 rounded-xl space-y-1">
                        <span className="text-[9px] text-emerald-400 font-bold uppercase tracking-wider font-mono">GROWTH MESSAGE / رسالة النمو</span>
                        <p className="font-serif text-sm font-black text-emerald-400">
                          «نحوّل أفكارك وجوهرك الأدبي إلى نجاحات رقمية ملموسة»
                        </p>
                      </div>
                      
                      <div className="space-y-2">
                        <h5 className="text-xs font-bold text-slate-300 font-serif">
                          {lang === 'ar' ? 'الخدمات التخصصية الأساسية لمسرعة النمو:' : 'Büyüme Hızlandırıcısının Temel Hizmetleri:'}
                        </h5>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                          <div className="p-3 bg-slate-950/60 border border-slate-850 rounded-xl space-y-1">
                            <span className="text-emerald-400 text-xs">📱</span>
                            <h6 className="text-[11px] font-bold text-slate-200">UI/UX Design</h6>
                            <p className="text-[9.5px] text-slate-450 leading-relaxed">{lang === 'ar' ? 'تصميم واجهات مستخدم مذهلة تجمع بين بهاء الفن القياسي وسهولة التصفح.' : 'Sanatsal zarafeti ve üstün kullanım kolaylığını birleştiren arayüz tasarımları.'}</p>
                          </div>
                          <div className="p-3 bg-slate-950/60 border border-slate-850 rounded-xl space-y-1">
                            <span className="text-emerald-400 text-xs">🎬</span>
                            <h6 className="text-[11px] font-bold text-slate-200">Motion Graphics</h6>
                            <p className="text-[9.5px] text-slate-450 leading-relaxed">{lang === 'ar' ? 'صناعة محتوى مرئي متحرك يسرد جوهر الهوية وقيمة العمل الأدبي ببراعة.' : 'Markanın hikayesini güçlü bir duyusal etkiyle anlatan hareketli grafikler.'}</p>
                          </div>
                          <div className="p-3 bg-slate-950/60 border border-slate-850 rounded-xl space-y-1">
                            <span className="text-emerald-400 text-xs">📈</span>
                            <h6 className="text-[11px] font-bold text-slate-200">{lang === 'ar' ? 'استراتيجيات البيع الذكي' : 'Akıllı Satış Stratejileri'}</h6>
                            <p className="text-[9.5px] text-slate-450 leading-relaxed">{lang === 'ar' ? 'حملات تسويقية دقيقة مبنية على الأرقام تضمن نمواً متسارعاً للناشرين بـ 120%.' : 'Rakamlara dayalı, %120 stratejik büyüme sağlayan hassas pazarlama kampanyaları.'}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {selectedBrandPlatform === 'tech' && (
                    <div className="space-y-4 text-right">
                      <div className="p-4 bg-sky-500/5 border border-sky-500/20 rounded-xl space-y-1">
                        <span className="text-[9px] text-sky-400 font-bold uppercase tracking-wider font-mono">INNOVATION MESSAGE / رسالة الابتكار</span>
                        <p className="font-serif text-sm font-black text-sky-400">
                          «تقنيتك بين يديك، بجودة فائقة وثقة تامة»
                        </p>
                      </div>
                      
                      <div className="space-y-2">
                        <h5 className="text-xs font-bold text-slate-300 font-serif">
                          {lang === 'ar' ? 'الخدمات التقنية المعتمدة وبوابة الابتكار:' : 'Onaylı Teknolojik Çözümler ve Yenilik Kapısı:'}
                        </h5>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                          <div className="p-3 bg-slate-950/60 border border-slate-850 rounded-xl space-y-1">
                            <span className="text-sky-400 text-xs">💻</span>
                            <h6 className="text-[11px] font-bold text-slate-200">{lang === 'ar' ? 'الأجهزة والحلول المختارة' : 'Seçkin Donanım ve Çözümler'}</h6>
                            <p className="text-[9.5px] text-slate-450 leading-relaxed">{lang === 'ar' ? 'توفير أحدث الحلول الرقمية والأجهزة التقنية المنتقاة لخدمة النخبة.' : 'Seçkin kullanıcılara yönelik, özenle seçilmiş en son teknolojik cihazları sunma.'}</p>
                          </div>
                          <div className="p-3 bg-slate-950/60 border border-slate-850 rounded-xl space-y-1">
                            <span className="text-sky-400 text-xs">🔒</span>
                            <h6 className="text-[11px] font-bold text-slate-200">{lang === 'ar' ? 'أمان فائق وثقة مطلقة' : 'Üstün Güvenlik ve Mutlak Güven'}</h6>
                            <p className="text-[9.5px] text-slate-450 leading-relaxed">{lang === 'ar' ? 'بروتوكولات تسوق مشفرة كلياً لحماية خصوصية بيانات النخبة.' : 'Gizliliği korumak için gelişmiş güvenlik protokolleri ve tam şifreleme sunumu.'}</p>
                          </div>
                          <div className="p-3 bg-slate-950/60 border border-slate-850 rounded-xl space-y-1">
                            <span className="text-sky-400 text-xs">⚡</span>
                            <h6 className="text-[11px] font-bold text-slate-200">{lang === 'ar' ? 'اللوجستيات وضمان الجودة' : 'Lojistik ve Kalite Güvencesi'}</h6>
                            <p className="text-[9.5px] text-slate-450 leading-relaxed">{lang === 'ar' ? 'نظام تسليم متقدم وشحن مغلف بعناية فائقة لضمان وصول سليم.' : 'Hasarsız teslimat sağlamak için özel paketleme ve ultra hızlı sevkiyat.'}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

          </div>

          {/* Column 2: VIP Visual Standards Book (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Visual Identity Standard Card */}
            <div className="bg-[#0b0f19] border-2 border-amber-500/35 rounded-2xl p-6 relative overflow-hidden shadow-xl space-y-5 text-right">
              <div className="flex justify-between items-center border-b border-slate-850 pb-3">
                <span className="text-[9px] font-mono text-slate-500 font-bold uppercase tracking-widest">VIP BRAND BOOK / معيار الهوية</span>
                <span className="text-[8.5px] bg-amber-500/15 text-amber-400 px-2 py-0.5 rounded-full font-bold">VIP STANDARD</span>
              </div>

              {/* Character Persona Block */}
              <div className="bg-slate-950/90 border border-slate-850 rounded-xl p-4 text-center space-y-3 relative overflow-hidden">
                <div className="absolute top-1 left-1 opacity-10 font-serif text-[40px] text-amber-500">۞</div>
                <div className="w-14 h-14 bg-gradient-to-br from-amber-500 to-amber-600 rounded-full mx-auto flex items-center justify-center text-slate-950 text-xl font-serif font-black shadow-md">
                  👴📖
                </div>
                <div>
                  <h5 className="font-serif text-xs font-black text-slate-200">
                    {lang === 'ar' ? 'شخصية الرجل الحكيم + الكتاب المفتوح' : 'Bilge Adam + Açık Kitap Personası'}
                  </h5>
                  <p className="text-[10px] text-amber-500 font-bold mt-0.5 font-serif">
                    {lang === 'ar' ? 'رمز الثقة والوقار والعمق المعرفي' : 'Mutlak Güven, Saygınlık ve Derinlik Sembolü'}
                  </p>
                </div>
                <p className="text-[9.5px] text-slate-400 leading-relaxed font-serif">
                  {lang === 'ar'
                    ? 'يمثل النموذج التعبيري للمنظومة العراقة والأصالة الفكرية المتداخلة برفق مع حداثة التطوير والتقنيات.'
                    : 'Ekosistemimizin ana kurgusu, modern teknolojiyle nazikçe bütünleşen köklü fikri bir asaleti temsil eder.'}
                </p>
              </div>

              {/* Corporate Color Palette Spec */}
              <div className="space-y-2">
                <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider block font-serif">COLOR SPECS / توليفة الألوان المعتمدة</span>
                <div className="space-y-1.5">
                  {[
                    { hex: '#090d16', nameAr: 'الكحلي الملكي الفاخر', nameTr: 'Kraliyet Laciverti', descAr: 'خلفية وقار وهيبة تامة للعين', descTr: 'Gözü yormayan asil arka plan' },
                    { hex: '#f59e0b', nameAr: 'الذهب الإمبراطوري الدافئ', nameTr: 'İmparatorluk Altını', descAr: 'لون النقوش والتطريز والخطوط', descTr: 'Süsleme ve el işçiliği rengi' },
                    { hex: '#0ea5e9', nameAr: 'الأزرق التقني المشرق', nameTr: 'Teknolojik Parlak Mavi', descAr: 'مؤشرات الحلول وبوابة الابتكار', descTr: 'Yenilik ve çözüm belirteci' }
                  ].map(col => (
                    <div key={col.hex} className="flex items-center gap-3 p-2 bg-slate-950/70 border border-slate-850/60 rounded-xl">
                      <span className="w-8 h-8 rounded-lg shrink-0 border border-slate-800 shadow" style={{ backgroundColor: col.hex }} />
                      <div className="space-y-0.5 flex-1 min-w-0">
                        <div className="flex justify-between items-center">
                          <span className="text-[10px] font-bold text-slate-200 font-serif">
                            {lang === 'ar' ? col.nameAr : col.nameTr}
                          </span>
                          <span className="text-[8.5px] font-mono text-slate-500 font-bold uppercase">{col.hex}</span>
                        </div>
                        <p className="text-[9px] text-slate-400 truncate">
                          {lang === 'ar' ? col.descAr : col.descTr}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Brand Guidelines Quick Tip */}
              <div className="p-3 bg-slate-950/60 border border-slate-850 rounded-xl flex gap-2.5 items-start">
                <span className="text-amber-500 text-xs">💡</span>
                <p className="text-[9.5px] text-slate-400 leading-normal text-right">
                  {lang === 'ar'
                    ? 'تُنسق منشورات ومواد الهوية في قوالب متسلسلة (مثل تنسيق 3 منشورات متصلة بالإنستغرام) لمنع القص البصري ورفع تفاعل الزوار بنسبة 120%.'
                    : 'Marka paylaşımları, görsel kayıpları önlemek ve etkileşimi %120 artırmak amacıyla birbirine bağlı (üçlü grid) şablonlar şeklinde tasarlanır.'}
                </p>
              </div>

            </div>

          </div>
        </div>
      )}

      {/* Sub-tab 2: Interactive Strategic Q&A Simulator */}
      {strategySubTab === 'qasimulator' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-right">
          
          {/* Column 1: Workbook Wizard (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Header / Intro */}
            <div className="bg-[#0e1726]/85 border border-slate-800 rounded-2xl p-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl" />
              <div className="flex items-start gap-4 justify-end">
                <div className="space-y-1">
                  <h3 className="font-serif text-base font-black text-slate-100">
                    {lang === 'ar' ? 'المعالج الاستراتيجي وصانع الخطط التمكينية 🔮' : 'Stratejik Yol Haritası ve Plan Sihirbazı 🔮'}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {lang === 'ar'
                      ? 'صُمم هذا المعالج التفاعلي ليساعدك على إسقاط معايير "سوق الكتاب" الثلاثة على مشروعك الخاص وتوليد وثيقة مخصصة معتمدة للتدريب الداخلي.'
                      : 'Bu etkileşimli sihirbaz, "Sooq Alketab" standartlarını kendi projenize entegre etmenize ve kurumsal eğitim dökümanları üretmenize yardımcı olur.'}
                  </p>
                </div>
              </div>
            </div>

            {/* Wizard Box */}
            <div className="bg-[#0e1726]/85 border border-slate-800 rounded-2xl p-6 space-y-6">
              
              {/* Progress Tracker */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-amber-500 font-mono font-bold">
                    {Math.round(((activeQuestionIndex + 1) / 4) * 100)}%
                  </span>
                  <span className="text-slate-400 font-serif font-black">
                    {lang === 'ar'
                      ? `السؤال الاستراتيجي ${activeQuestionIndex + 1} من 4`
                      : `Stratejik Soru ${activeQuestionIndex + 1} / 4`}
                  </span>
                </div>
                <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-900">
                  <div
                    className="bg-gradient-to-r from-amber-500 to-amber-600 h-full rounded-full transition-all duration-300"
                    style={{ width: `${((activeQuestionIndex + 1) / 4) * 100}%` }}
                  />
                </div>
              </div>

              {/* Dynamic Question Detail */}
              <div className="bg-slate-950/80 border border-slate-850 p-5 rounded-xl space-y-4">
                <div className="flex justify-between items-start gap-3">
                  <span className="text-[10px] bg-amber-500/10 text-amber-500 px-2 py-0.5 rounded-full font-mono border border-amber-500/20 uppercase font-bold shrink-0">
                    {activeQuestionIndex === 0 ? 'VISION' : activeQuestionIndex === 1 ? 'AUDIENCE' : activeQuestionIndex === 2 ? 'GROWTH' : 'TECH'}
                  </span>
                  <h4 className="font-serif text-sm font-black text-slate-200 leading-snug">
                    {activeQuestionIndex === 0
                      ? (lang === 'ar' ? '۞ كيف ستساهم منصات سوق الكتاب الثلاث في تمكين الفرد فكرياً وتقنياً في محيطك؟' : '۞ Üçlü platform yapısı projenizde bireysel ve kurumsal gelişime nasıl katkı sağlayacak?')
                      : activeQuestionIndex === 1
                      ? (lang === 'ar' ? '۞ حدد هوية الكاتب أو الجهة التي ترغب في صياغة هويتها ونشر أعمالها كطبعة فاخرة؟' : '۞ Eserlerini lüks baskı ve VIP kimlikle taçlandırmak istediğiniz hedef yazar kitlesi kimdir?')
                      : activeQuestionIndex === 2
                      ? (lang === 'ar' ? '۞ ما هي الميزة الاستراتيجية في مسرعة النمو (Plus) التي ترى أنها سترفع مبيعات أعمالك بنسبة 120%؟' : '۞ Alketab Plus büyüme motorundaki hangi stratejik avantaj satışları %120 oranında artıracaktır?')
                      : (lang === 'ar' ? '۞ كيف توظف التقنيات المؤمنة في حماية وتوزيع طبعاتك لغايات النخبة لتعزيز ثقة عملائك؟' : '۞ Elite kullanıcılara yönelik korumalı ve şifreli dağıtım teknolojilerini nasıl kurgulamak istersiniz?')}
                  </h4>
                </div>

                <p className="text-[11px] text-slate-400 leading-relaxed font-serif bg-slate-900/40 p-3 rounded-lg border border-slate-850">
                  {activeQuestionIndex === 0
                    ? (lang === 'ar' ? '💡 توجيه: ركز على الدمج بين القيمة المعرفية (سوق الكتاب)، والجمالية (بلاس)، والحلول التقنية (تكنولوجيا).' : '💡 İpucu: Bilgi (Alketab), estetik (Plus) ve teknoloji çözümlerini bir araya getiren sinerjiye odaklanın.')
                    : activeQuestionIndex === 1
                    ? (lang === 'ar' ? '💡 توجيه: حدد النخبة والمؤسسات الثقافية التي تبحث عن عمق المحتوى وعظمة المظهر الفني.' : '💡 İpucu: İçerik derinliği ve sanatsal görkem arayan seçkin kişi ve kültürel kurumları tanımlayın.')
                    : activeQuestionIndex === 2
                    ? (lang === 'ar' ? '💡 توجيه: ناقش دور التصاميم المتصلة وتأثير الهوية البصرية الجذابة والبيع المبني على الأرقام.' : '💡 İpucu: Bağlantılı şablonların, göz alıcı görsel kimliğin ve veri odaklı akıllı satışın önemini ele alın.')
                    : (lang === 'ar' ? '💡 توجيه: تناول حماية الملكية الفكرية، الخصوصية الفائقة، وتعبئة الطرود المجهزة يدوياً.' : '💡 İpucu: Fikri mülkiyet korumasını, üstün veri gizliliğini ve özel el ambalajlı VIP sevkiyatları kurgulayın.')}
                </p>

                {/* Input Area */}
                <div className="space-y-1.5">
                  <label className="text-[10px] text-slate-500 font-bold font-serif">
                    {lang === 'ar' ? 'صياغتك الاستراتيجية الخاصة:' : 'Kişisel Stratejik Formülasyonunuz:'}
                  </label>
                  <textarea
                    value={userCustomAnswer}
                    onChange={(e) => setUserCustomAnswer(e.target.value)}
                    rows={4}
                    placeholder={lang === 'ar' ? 'اكتب إجابتك هنا بدقة واحترافية لتضمينها في التقرير النهائي...' : 'Nihai rapora eklenmek üzere buraya detaylı analizlerinizi yazın...'}
                    className="w-full bg-[#0b0f19] border border-slate-800 rounded-xl p-3 text-slate-200 text-xs focus:outline-none focus:border-amber-500 font-serif leading-relaxed"
                  />
                </div>
              </div>

              {/* Navigation Action Buttons */}
              <div className="flex justify-between items-center pt-2">
                <button
                  type="button"
                  onClick={() => {
                    if (activeQuestionIndex > 0) {
                      // Load previous answer if exists
                      const prevQ = `q-${activeQuestionIndex - 1}`;
                      const saved = savedSimulations.find(s => s.questionId === prevQ);
                      setUserCustomAnswer(saved ? saved.answer : '');
                      setActiveQuestionIndex(prev => prev - 1);
                    }
                  }}
                  disabled={activeQuestionIndex === 0}
                  className="px-4 py-2 bg-slate-900 border border-slate-800 text-slate-400 rounded-xl text-xs font-bold hover:text-slate-200 disabled:opacity-40 transition cursor-pointer"
                >
                  {lang === 'ar' ? 'السابق ◀' : '◀ Geri'}
                </button>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (!userCustomAnswer.trim()) {
                        showToast(lang === 'ar' ? 'يرجى كتابة صياغة أولاً!' : 'Lütfen önce analizlerinizi yazın!');
                        return;
                      }
                      
                      const qId = `q-${activeQuestionIndex}`;
                      const updated = [...savedSimulations.filter(s => s.questionId !== qId), {
                        questionId: qId,
                        answer: userCustomAnswer,
                        timestamp: new Date().toLocaleTimeString(lang === 'ar' ? 'ar-SA' : 'tr-TR')
                      }];
                      setSavedSimulations(updated);
                      localStorage.setItem('sooq_brand_qa_simulations', JSON.stringify(updated));
                      
                      showToast(lang === 'ar' ? 'تم حفظ الإجابة الاستراتيجية!' : 'Stratejik yanıt başarıyla kaydedildi!');
                      
                      if (activeQuestionIndex < 3) {
                        const nextQ = `q-${activeQuestionIndex + 1}`;
                        const savedNext = updated.find(s => s.questionId === nextQ);
                        setUserCustomAnswer(savedNext ? savedNext.answer : '');
                        setActiveQuestionIndex(prev => prev + 1);
                      }
                    }}
                    className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 rounded-xl text-xs font-black shadow transition cursor-pointer"
                  >
                    {activeQuestionIndex === 3 ? (lang === 'ar' ? 'حفظ الصياغة الأخيرة 💾' : 'Nihai Kayıt 💾') : (lang === 'ar' ? 'حفظ وتالي ▶' : 'Kaydet ve İleri ▶')}
                  </button>
                </div>
              </div>

            </div>

            {/* Saved simulations / History */}
            {savedSimulations.length > 0 && (
              <div className="bg-[#0e1726]/85 border border-slate-800 rounded-2xl p-5 space-y-4 text-right">
                <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                  <button
                    onClick={() => {
                      if (confirm(lang === 'ar' ? 'هل أنت متأكد من مسح جميع إجابات المحاكاة المودعة؟' : 'Tüm kayıtlı stratejik simülasyon yanıtlarını silmek istediğinize emin misiniz?')) {
                        setSavedSimulations([]);
                        localStorage.removeItem('sooq_brand_qa_simulations');
                        setUserCustomAnswer('');
                        setActiveQuestionIndex(0);
                        showToast(lang === 'ar' ? 'تم تصفير المحاكاة بنجاح!' : 'Simülasyon başarıyla sıfırlandı!');
                      }
                    }}
                    className="text-[10px] text-rose-450 hover:underline font-bold"
                  >
                    {lang === 'ar' ? 'تصفير البيانات 🗑️' : 'Verileri Sıfırla 🗑️'}
                  </button>
                  <h4 className="font-serif text-xs font-black text-slate-300">
                    {lang === 'ar' ? 'الأصول والتحليلات المحفوظة بالمحاكاة 📂' : 'Simülasyonda Saklanan Stratejik Analizler 📂'}
                  </h4>
                </div>
                
                <div className="space-y-3 max-h-[250px] overflow-y-auto pr-1">
                  {savedSimulations.map((sim, idx) => (
                    <div key={sim.questionId} className="bg-slate-950 p-3 rounded-xl border border-slate-850 space-y-1.5">
                      <div className="flex justify-between items-center">
                        <span className="text-[8.5px] font-mono text-slate-500 font-bold">{sim.timestamp}</span>
                        <span className="text-[9px] text-amber-400 font-bold">
                          {sim.questionId === 'q-0' ? (lang === 'ar' ? 'السؤال 1: الرؤية الموحدة' : 'Soru 1: Vizyon') :
                           sim.questionId === 'q-1' ? (lang === 'ar' ? 'السؤال 2: الجمهور النخبوي' : 'Soru 2: Hedef Kitle') :
                           sim.questionId === 'q-2' ? (lang === 'ar' ? 'السؤال 3: مسرعة النمو' : 'Soru 3: Büyüme') :
                                                      (lang === 'ar' ? 'السؤال 4: بوابة الابتكار' : 'Soru 4: İnovasyon')}
                        </span>
                      </div>
                      <p className="text-[10.5px] text-slate-300 leading-relaxed font-serif whitespace-pre-wrap">{sim.answer}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

          {/* Column 2: Export Center / Realtime Document Preview (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Realtime document controller */}
            <div className="bg-[#0b0f19] border-2 border-amber-500/35 rounded-2xl p-5 space-y-4 shadow-xl">
              <div className="border-b border-slate-850 pb-3 flex justify-between items-center">
                <span className="text-[8.5px] font-mono bg-cyan-500/10 text-cyan-400 px-2 py-0.5 rounded border border-cyan-500/20 font-bold uppercase">EXPORT ENGINE</span>
                <h4 className="font-serif text-xs font-black text-slate-200">
                  {lang === 'ar' ? 'مركز التقارير والصياغات الفنية ⚜️' : 'Kurumsal Rapor ve Belge Merkezi ⚜️'}
                </h4>
              </div>

              {/* Formats Selector */}
              <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-950 border border-slate-850 rounded-xl">
                {[
                  { id: 'plan', labelAr: 'وثيقة استراتيجية', labelTr: 'Stratejik Belge' },
                  { id: 'official', labelAr: 'مرسوم إداري', labelTr: 'Kurumsal Karar' },
                  { id: 'deck', labelAr: 'هيكل عرض نخبوي', labelTr: 'Sunum Yapısı' }
                ].map(mode => (
                  <button
                    key={mode.id}
                    onClick={() => setActiveExportMode(mode.id as any)}
                    className={`py-1.5 rounded-lg text-[9px] font-black cursor-pointer transition ${
                      activeExportMode === mode.id
                        ? 'bg-amber-500 text-slate-950'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {lang === 'ar' ? mode.labelAr : mode.labelTr}
                  </button>
                ))}
              </div>

              {/* Previews text area / Rendered State */}
              <div className="bg-slate-950 rounded-xl border border-slate-850 p-4 font-serif text-[11px] leading-relaxed text-slate-300 max-h-[400px] overflow-y-auto space-y-4 select-all">
                {activeExportMode === 'plan' && (
                  <div className="space-y-3">
                    <h5 className="font-serif text-xs font-black text-amber-400 text-center border-b border-slate-900 pb-2">
                      {lang === 'ar' ? '۞ تقرير استراتيجي موحد: منظومة سوق الكتاب المعتمدة ۞' : '۞ Sooq Alketab Bütünleşik Stratejik Raporu ۞'}
                    </h5>
                    <p>
                      <strong>{lang === 'ar' ? '1. الرسالة والهوية العميقة:' : '1. Kurumsal Misyon ve Kimlik:'}</strong><br />
                      {lang === 'ar' 
                        ? 'تلتزم المنظومة بخلق بيئة رقمية مستدامة تدعم الإنسان معرفياً وتقنياً وعملياً عبر منصاتها الثلاث: سوق الكتاب، بلاس، والتكنولوجيا.'
                        : 'Ekosistemimiz, üç temel platformu aracılığıyla bireysel gelişime katkı sağlayan sürdürülebilir bir dijital yapı kurmayı taahhüt eder.'}
                    </p>
                    <p>
                      <strong>{lang === 'ar' ? '2. الصياغة الاستراتيجية للرؤية والتوطين:' : '2. Stratejik Vizyon ve Bütünleşme:'}</strong><br />
                      {savedSimulations.find(s => s.questionId === 'q-0')?.answer || (lang === 'ar' ? '[لم يتم توثيق الإجابة في المحاكاة بعد]' : '[Simülasyon yanıtı henüz kaydedilmedi]')}
                    </p>
                    <p>
                      <strong>{lang === 'ar' ? '3. الجمهور النخبوي المستهدف:' : '3. Elite Hedef Kitle Tanımı:'}</strong><br />
                      {savedSimulations.find(s => s.questionId === 'q-1')?.answer || (lang === 'ar' ? '[لم يتم توثيق الإجابة في المحاكاة بعد]' : '[Simülasyon yanıtı henüz kaydedilmedi]')}
                    </p>
                    <p>
                      <strong>{lang === 'ar' ? '4. محرك النمو والوصول (Alketab Plus):' : '4. Alketab Plus Büyüme Modeli:'}</strong><br />
                      {savedSimulations.find(s => s.questionId === 'q-2')?.answer || (lang === 'ar' ? '[لم يتم توثيق الإجابة في المحاكاة بعد]' : '[Simülasyon yanıtı henüz kaydedilmedi]')}
                    </p>
                    <p>
                      <strong>{lang === 'ar' ? '5. أمن التكنولوجيا وبوابة الابتكار (Alketab Tech):' : '5. Alketab Tech Güvenlik ve Lojistik:'}</strong><br />
                      {savedSimulations.find(s => s.questionId === 'q-3')?.answer || (lang === 'ar' ? '[لم يتم توثيق الإجابة في المحاكاة بعد]' : '[Simülasyon yanıtı henüz kaydedilmedi]')}
                    </p>
                    <div className="pt-2 text-center text-[9px] text-slate-500 border-t border-slate-900">
                      {lang === 'ar' ? '⚜️ صوناً للعهد والإبداع الفكري والأصالة ⚜️' : '⚜️ En Yüksek Kurumsal Standartlarla Onaylanmıştır ⚜️'}
                    </div>
                  </div>
                )}

                {activeExportMode === 'official' && (
                  <div className="space-y-3">
                    <h5 className="font-serif text-xs font-black text-amber-400 text-center border-b border-slate-900 pb-2">
                      {lang === 'ar' ? '۞ مرسوم إداري رسمي: معايير الهوية الثلاثية ۞' : '۞ Resmi Kurumsal Kararname: Üçlü Kimlik Standartları ۞'}
                    </h5>
                    <p className="text-center text-[10px] text-slate-400">
                      {lang === 'ar' ? `الرقم المرجعي: SA-${Date.now().toString().slice(-6)} | التاريخ: ${new Date().toLocaleDateString(lang === 'ar' ? 'ar-SA' : 'tr-TR')}` : `Ref: SA-${Date.now().toString().slice(-6)} | Tarih: ${new Date().toLocaleDateString()}`}
                    </p>
                    <p className="leading-relaxed">
                      {lang === 'ar' 
                        ? 'بناءً على التوجيهات الاستراتيجية لمنظومة سوق الكتاب، يُعتمد ميثاق الهوية والتدريب الداخلي التالي لتمكين الشركاء والناشرين فكرياً وتقنياً:'
                        : 'Sooq Alketab kurumsal yönetim kararı uyarınca, ekosistem ortaklarının eğitimi için aşağıdaki bütünleşik yönerge yürürlüğe girmiştir:'}
                    </p>
                    <div className="bg-slate-900 p-2.5 rounded-lg text-[10.5px] text-slate-300 space-y-1">
                      <strong>{lang === 'ar' ? 'بند 1: الرؤية الموحدة وتكامل المنصات' : 'Madde 1: Bütünleşik Vizyon'}</strong>
                      <p>{savedSimulations.find(s => s.questionId === 'q-0')?.answer || '...'}</p>
                    </div>
                    <div className="bg-slate-900 p-2.5 rounded-lg text-[10.5px] text-slate-300 space-y-1">
                      <strong>{lang === 'ar' ? 'بند 2: النخبة المستهدفة وجودة المنتج' : 'Madde 2: Elite Müşteri og Kalite'}</strong>
                      <p>{savedSimulations.find(s => s.questionId === 'q-1')?.answer || '...'}</p>
                    </div>
                    <div className="bg-slate-900 p-2.5 rounded-lg text-[10.5px] text-slate-300 space-y-1">
                      <strong>{lang === 'ar' ? 'بند 3: التسويق الذكي بـ Alketab Plus' : 'Madde 3: Akıllı Pazarlama'}</strong>
                      <p>{savedSimulations.find(s => s.questionId === 'q-2')?.answer || '...'}</p>
                    </div>
                    <div className="bg-slate-900 p-2.5 rounded-lg text-[10.5px] text-slate-300 space-y-1">
                      <strong>{lang === 'ar' ? 'بند 4: الحلول الأمنية اللوجستية الفائقة' : 'Madde 4: Üstün Güvenlik ve Lojistik'}</strong>
                      <p>{savedSimulations.find(s => s.questionId === 'q-3')?.answer || '...'}</p>
                    </div>
                    <p className="text-[10px] text-amber-500 text-center font-bold font-serif pt-2">
                      {lang === 'ar' ? 'يُعمل بهذا المرسوم كأصل تشغيلي ثابت من تاريخه.' : 'Bu kararname yayımı tarihinden itibaren kurumsal rehber olarak yürürlüktedir.'}
                    </p>
                  </div>
                )}

                {activeExportMode === 'deck' && (
                  <div className="space-y-4">
                    <h5 className="font-serif text-xs font-black text-amber-400 text-center border-b border-slate-900 pb-2">
                      {lang === 'ar' ? '۞ هيكل العرض الاستثماري لمنظومة سوق الكتاب ۞' : '۞ Yatırımcı Sunumu (Pitch Deck) Taslağı ۞'}
                    </h5>
                    <div className="border border-slate-900 p-3 rounded-lg bg-slate-900/40">
                      <span className="text-[9px] text-amber-500 font-bold block">SLIDE 1: Vision & Core Concept</span>
                      <p className="font-bold text-slate-200 text-[11px] mt-0.5">{lang === 'ar' ? 'تمكين الإنسان معرفياً وتقنياً وعملياً' : 'İnsanın Gelişimi ve Güçlendirilmesi'}</p>
                      <p className="text-[10px] text-slate-400 mt-1">{savedSimulations.find(s => s.questionId === 'q-0')?.answer || '...'}</p>
                    </div>
                    <div className="border border-slate-900 p-3 rounded-lg bg-slate-900/40">
                      <span className="text-[9px] text-amber-500 font-bold block">SLIDE 2: Target Elite Market</span>
                      <p className="font-bold text-slate-200 text-[11px] mt-0.5">{lang === 'ar' ? 'شخصية العميل والنخبة والرواد' : 'Hedef Kitle ve Elite Kullanıcılar'}</p>
                      <p className="text-[10px] text-slate-400 mt-1">{savedSimulations.find(s => s.questionId === 'q-1')?.answer || '...'}</p>
                    </div>
                    <div className="border border-slate-900 p-3 rounded-lg bg-slate-900/40">
                      <span className="text-[9px] text-amber-500 font-bold block">SLIDE 3: Büyüme (Alketab Plus)</span>
                      <p className="font-bold text-slate-200 text-[11px] mt-0.5">{lang === 'ar' ? 'نمو الناشرين بنسبة 120%' : '%120 Satış ve Prestijli Büyüme'}</p>
                      <p className="text-[10px] text-slate-400 mt-1">{savedSimulations.find(s => s.questionId === 'q-2')?.answer || '...'}</p>
                    </div>
                    <div className="border border-slate-900 p-3 rounded-lg bg-slate-900/40">
                      <span className="text-[9px] text-amber-500 font-bold block">SLIDE 4: Technology & Protection</span>
                      <p className="font-bold text-slate-200 text-[11px] mt-0.5">{lang === 'ar' ? 'تكنولوجيا أمنة وشحن نخبة مخصص' : 'Üstün Güvenlik Teknolojisi'}</p>
                      <p className="text-[10px] text-slate-400 mt-1">{savedSimulations.find(s => s.questionId === 'q-3')?.answer || '...'}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Action Buttons to copy / print */}
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => {
                    let textToCopy = '';
                    const q0 = savedSimulations.find(s => s.questionId === 'q-0')?.answer || '...';
                    const q1 = savedSimulations.find(s => s.questionId === 'q-1')?.answer || '...';
                    const q2 = savedSimulations.find(s => s.questionId === 'q-2')?.answer || '...';
                    const q3 = savedSimulations.find(s => s.questionId === 'q-3')?.answer || '...';

                    if (activeExportMode === 'plan') {
                      textToCopy = `۞ تقرير استراتيجي موحد: منظومة سوق الكتاب المعتمدة ۞\n\n1. الرسالة والهوية العميقة:\nتلتزم المنظومة بخلق بيئة رقمية مستدامة تدعم الإنسان معرفياً وتقنياً وعملياً عبر منصاتها الثلاث.\n\n2. الصياغة الاستراتيجية للرؤية والتوطين:\n${q0}\n\n3. الجمهور النخبوي المستهدف:\n${q1}\n\n4. محرك النمو والوصول (Alketab Plus):\n${q2}\n\n5. أمن التكنولوجيا وبوابة الابتكار (Alketab Tech):\n${q3}`;
                    } else if (activeExportMode === 'official') {
                      textToCopy = `۞ مرسوم إداري رسمي: معايير الهوية الثلاثية ۞\n\nبناءً على التوجيهات الاستراتيجية لمنظومة سوق الكتاب، يُعتمد ميثاق الهوية التالي:\n\nبند 1: الرؤية الموحدة وتكامل المنصات\n${q0}\n\nبند 2: النخبة المستهدفة وجودة المنتج\n${q1}\n\nبند 3: التسويق الذكي بـ Alketab Plus\n${q2}\n\nبند 4: الحلول الأمنية اللوجستية الفائقة\n${q3}`;
                    } else {
                      textToCopy = `۞ هيكل العرض الاستثماري لمنظومة سوق الكتاب ۞\n\nSLIDE 1: Vision & Core Concept\n${q0}\n\nSLIDE 2: Target Elite Market\n${q1}\n\nSLIDE 3: Büyüme (Alketab Plus)\n${q2}\n\nSLIDE 4: Technology & Protection\n${q3}`;
                    }

                    navigator.clipboard.writeText(textToCopy);
                    showToast(lang === 'ar' ? '📋 تم نسخ الوثيقة الاستراتيجية بنجاح!' : '📋 Stratejik döküman başarıyla kopyalandı!');
                  }}
                  className="py-2.5 bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 cursor-pointer animate-pulse"
                >
                  <Copy className="w-4 h-4" />
                  {lang === 'ar' ? 'نسخ الوثيقة' : 'Belgeyi Kopyala'}
                </button>

                <button
                  onClick={() => {
                    const q0 = savedSimulations.find(s => s.questionId === 'q-0')?.answer || '...';
                    const q1 = savedSimulations.find(s => s.questionId === 'q-1')?.answer || '...';
                    const q2 = savedSimulations.find(s => s.questionId === 'q-2')?.answer || '...';
                    const q3 = savedSimulations.find(s => s.questionId === 'q-3')?.answer || '...';
                    
                    let htmlContent = '';
                    if (activeExportMode === 'plan') {
                      htmlContent = `<h2>۞ تقرير استراتيجي شامل: Sooq Alketab ۞</h2><p><strong>1. الرسالة والرؤية الكلية:</strong><br/>خلق بيئة رقمية مستدامة تدعم الإنسان معرفياً وتقنياً وعملياً.</p><p><strong>2. الصياغة الاستراتيجية للرؤية والتوطين:</strong><br/>${q0}</p><p><strong>3. الجمهور النخبوي المستهدف:</strong><br/>${q1}</p><p><strong>4. محرك النمو والوصول (Alketab Plus):</strong><br/>${q2}</p><p><strong>5. أمن التكنولوجيا وبوابة الابتكار (Alketab Tech):</strong><br/>${q3}</p>`;
                    } else if (activeExportMode === 'official') {
                      htmlContent = `<h2>۞ مرسوم إداري رسمي: معايير الهوية الثلاثية ۞</h2><p><strong>بند 1: الرؤية الموحدة وتكامل المنصات</strong><br/>${q0}</p><p><strong>بند 2: النخبة المستهدفة وجودة المنتج</strong><br/>${q1}</p><p><strong>بند 3: التسويق الذكي بـ Alketab Plus</strong><br/>${q2}</p><p><strong>بند 4: الحلول الأمنية اللوجستية الفائقة</strong><br/>${q3}</p>`;
                    } else {
                      htmlContent = `<h2>۞ هيكل العرض الاستثماري لمنظومة سوق الكتاب ۞</h2><h3>SLIDE 1: Vision & Core Concept</h3><p>${q0}</p><h3>SLIDE 2: Target Elite Market</h3><p>${q1}</p><h3>SLIDE 3: Büyüme (Alketab Plus)</h3><p>${q2}</p><h3>SLIDE 4: Technology & Protection</h3><p>${q3}</p>`;
                    }

                    const printWindow = window.open('', '_blank');
                    if (!printWindow) return;
                    printWindow.document.write(`
                      <html>
                        <head>
                          <title>${lang === 'ar' ? 'طباعة الوثيقة الاستراتيجية' : 'Belgeyi Yazdır'}</title>
                          <style>
                            body { font-family: 'Amiri', 'Cairo', serif; direction: rtl; padding: 40px; background-color: #fff; color: #111; line-height: 1.8; }
                            h2 { text-align: center; border-bottom: 2px double #854d0e; padding-bottom: 12px; color: #854d0e; }
                            h3 { color: #854d0e; margin-top: 25px; }
                            p { font-size: 14px; margin-bottom: 20px; text-align: justify; }
                            strong { color: #111; }
                          </style>
                        </head>
                        <body>
                          ${htmlContent}
                          <script>window.print();</script>
                        </body>
                      </html>
                    `);
                    printWindow.document.close();
                  }}
                  className="py-2.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 rounded-xl text-xs font-black shadow transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  {lang === 'ar' ? 'طباعة التقرير 🖨️' : 'Yazdır 🖨️'}
                </button>
              </div>

            </div>

          </div>
        </div>
      )}

        </div>
      )}

      <CopyrightBadge lang={lang} />

    </div>
  );
}
