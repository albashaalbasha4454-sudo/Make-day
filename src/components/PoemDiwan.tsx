import React, { useState, useEffect } from 'react';
import { Poem, Verse } from '../types';
import { Plus, Trash2, ArrowUpDown, ArrowUp, ArrowDown, Sparkles, BookOpen, Search, Eye, Edit3, Check, Settings, X, Share2, Info, Palette } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import CopyrightBadge from './CopyrightBadge';

interface PoemDiwanProps {
  poems: Poem[];
  setPoems: React.Dispatch<React.SetStateAction<Poem[]>>;
  initialPoemId?: string | null;
  setInitialPoemId?: (id: string | null) => void;
  lang?: 'ar' | 'tr';
}

const POETIC_METERS = [
  'الطويل', 'البسيط', 'الكامل', 'الوافر', 'الخفيف', 'الرجز', 
  'الرمل', 'السريع', 'المتقارب', 'المتدارك', 'المديد', 'الهزج', 
  'المنسرح', 'المضارع', 'المقتضب', 'المجتث', 'شعر حر / تفعيلة'
];

const METERS_GUIDE: { [key: string]: { feet: string; keyLine: string } } = {
  'الطويل': { feet: 'فعولن مفاعيلن فعولن مفاعيلن', keyLine: 'طويلٌ له دون البحور فضائلُ ... فعولن مفاعيلن فعولن مفاعلن' },
  'البسيط': { feet: 'مستفعلن فاعلن مستفعلن فاعلن', keyLine: 'إن البسيط لديه يبسط الأملُ ... مستفعلن فاعلن مستفعلن فعلن' },
  'الكامل': { feet: 'متفاعلن متفاعلن متفاعلن', keyLine: 'كمل الجمال من البحور الكاملُ ... متفاعلن متفاعلن متفاعلن' },
  'الوافر': { feet: 'مفاعلتن مفاعلتن مفاعيلن', keyLine: 'بحور الشعر وافرها جميل... مفاعلتن مفاعلتن فعولن' },
  'الخفيف': { feet: 'فاعلاتن مستفعلن فاعلاتن', keyLine: 'يا خفيفاً خفت به الحركاتُ ... فاعلاتن مستفعلن فاعلاتن' },
  'الرجز': { feet: 'مستفعلن مستفعلن مستفعلن', keyLine: 'في أبحر الأرجاز بحرٌ يسهلُ ... مستفعلن مستفعلن مستفعلن' },
  'الرمل': { feet: 'فاعلاتن فاعلاتن فاعلاتن', keyLine: 'رمل الأبحر ترويه الثقاتُ ... فاعلاتن فاعلاتن فاعلاتن' },
  'السريع': { feet: 'مستفعلن مستفعلن فاعلن', keyLine: 'بحرٌ سريعٌ ماله ساحلُ ... مستفعلن مستفعلن فاعلن' },
  'المتقارب': { feet: 'فعولن فعولن فعولن فعولن', keyLine: 'عن المتقارب قال الخليلُ ... فعولن فعولن فعولن فعولن' },
  'المتدارك': { feet: 'فاعلن فاعلن فاعلن فاعلن', keyLine: 'حركات المحدث تنتقلُ ... فعلن فعلن فعلن فعلُن' },
};

const POEM_CATEGORIES = [
  'غزل', 'فخر', 'مديح', 'رثاء', 'حكمة', 'وطني', 'فلسفي', 'وجداني', 'اجتماعي', 'آخر'
];

const ORNAMENTS = ['۞', '✦', '❦', '✿', '❊', '⚜', '❋', '◈', '×'];

// Color presets for premium classical custom design templates
const PRESET_THEMES = [
  { id: 'classic', name: 'أزرق كوني (مظلم)', bg: 'bg-[#0d1527]', text: 'text-slate-100', border: 'border-slate-800', ornament: 'text-cyan-400' },
  { id: 'andalus', name: 'وهج ذهبي (مظلم)', bg: 'bg-[#0b0f19]', text: 'text-amber-200', border: 'border-amber-500/25', ornament: 'text-amber-400' },
  { id: 'emerald', name: 'زمردي ملكي (مظلم)', bg: 'bg-[#061514]', text: 'text-emerald-200', border: 'border-emerald-500/25', ornament: 'text-emerald-400' },
  { id: 'rose', name: 'أرجواني دافئ (مظلم)', bg: 'bg-[#150a15]', text: 'text-rose-200', border: 'border-rose-500/25', ornament: 'text-rose-400' },
  { id: 'dark', name: 'عتمة الفضاء (برونزي)', bg: 'bg-black', text: 'text-slate-200', border: 'border-slate-900', ornament: 'text-amber-500' }
];

export default function PoemDiwan({ poems, setPoems, initialPoemId, setInitialPoemId, lang = 'ar' }: PoemDiwanProps) {
  const [activeTab, setActiveTab] = useState<'list' | 'create' | 'edit'>('list');
  const [selectedPoem, setSelectedPoem] = useState<Poem | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchVerseQuery, setSearchVerseQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedTagFilter, setSelectedTagFilter] = useState<string>('all');
  const [showShareModal, setShowShareModal] = useState<boolean>(false);

  // Form State
  const [poemId, setPoemId] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState(POEM_CATEGORIES[0]);
  const [poemTags, setPoemTags] = useState<string[]>([]);
  const [tagInputText, setTagInputText] = useState('');
  const [poet, setPoet] = useState('');
  const [meter, setMeter] = useState('');
  const [rhyme, setRhyme] = useState('');
  const [verses, setVerses] = useState<Verse[]>([
    { id: '1', sadr: '', ajuz: '', order: 1 }
  ]);
  const [alignmentStyle, setAlignmentStyle] = useState<'centered' | 'justified' | 'spread'>('centered');
  const [fontFamily, setFontFamily] = useState<'Amiri' | 'Cairo' | 'Tajawal' | 'ReemKufi' | 'Lateef' | 'Scheherazade'>('Amiri');
  const [fontSize, setFontSize] = useState<'sm' | 'md' | 'lg' | 'xl' | '2xl'>('lg');
  const [borderColor, setBorderColor] = useState('border-slate-800');
  
  // New Enhanced Design States
  const [textColor, setTextColor] = useState('text-slate-100');
  const [bgColor, setBgColor] = useState('bg-[#0d1527]');
  const [ornamentColor, setOrnamentColor] = useState('text-cyan-400');
  const [rhymeScheme, setRhymeScheme] = useState('موحدة');
  const [selectedOrnament, setSelectedOrnament] = useState('۞');

  // Smart paste state variables
  const [smartPasteText, setSmartPasteText] = useState('');
  const [smartPasteSeparator, setSmartPasteSeparator] = useState<'auto' | 'asterisk' | 'dots' | 'spaces' | 'newline'>('auto');
  const [showSmartPaste, setShowSmartPaste] = useState(false);

  const parseSmartPaste = (rawText: string, sepType: typeof smartPasteSeparator) => {
    if (!rawText.trim()) return;
    const rawLines = rawText.split('\n').map(l => l.trim()).filter(Boolean);
    const parsedVerses: Verse[] = [];
    let order = 1;

    if (sepType === 'newline') {
      // Alternating lines
      for (let i = 0; i < rawLines.length; i += 2) {
        const sadr = rawLines[i] || '';
        const ajuz = rawLines[i + 1] || '';
        parsedVerses.push({
          id: `v-${Date.now()}-${order}`,
          sadr,
          ajuz,
          order
        });
        order++;
      }
    } else {
      rawLines.forEach((line) => {
        let parts: string[] = [];
        
        if (sepType === 'asterisk') {
          parts = line.split('*');
        } else if (sepType === 'dots') {
          parts = line.split(/\.{2,}/);
        } else if (sepType === 'spaces') {
          parts = line.split(/\s{2,}/); // 2 or more spaces
        } else {
          // Auto-detect
          if (line.includes('*')) {
            parts = line.split('*');
          } else if (line.includes('=')) {
            parts = line.split('=');
          } else if (/\.{2,}/.test(line)) {
            parts = line.split(/\.{2,}/);
          } else if (/\s{2,}/.test(line)) {
            parts = line.split(/\s{2,}/);
          } else if (line.includes('\t')) {
            parts = line.split('\t');
          } else {
            parts = [line];
          }
        }

        const sadr = parts[0]?.trim() || '';
        const ajuz = parts[1]?.trim() || '';
        parsedVerses.push({
          id: `v-${Date.now()}-${order}`,
          sadr,
          ajuz,
          order
        });
        order++;
      });
    }

    if (parsedVerses.length > 0) {
      setVerses(parsedVerses);
      setSmartPasteText('');
      setShowSmartPaste(false);
    }
  };

  // Jump from search links binding
  useEffect(() => {
    if (initialPoemId) {
      const match = poems.find(p => p.id === initialPoemId);
      if (match) {
        setSelectedPoem(match);
        setActiveTab('list');
        if (setInitialPoemId) setInitialPoemId(null);
      }
    } else if (!selectedPoem && poems.length > 0) {
      setSelectedPoem(poems[0]);
    }
  }, [initialPoemId, poems]);

  // Set default form active state on first select
  useEffect(() => {
    if (!selectedPoem && poems.length > 0) {
      setSelectedPoem(poems[0]);
    }
  }, [poems]);

  // Apply visual preset themes quickly in the form
  const applyPresetTheme = (theme: typeof PRESET_THEMES[0]) => {
    setBgColor(theme.bg);
    setTextColor(theme.text);
    setOrnamentColor(theme.ornament);
    setBorderColor(theme.border);
  };

  // Open Form for Create
  const handleOpenCreate = () => {
    setPoemId('');
    setTitle('');
    setDescription('');
    setCategory(POEM_CATEGORIES[0]);
    setPoet('الكاتب');
    setMeter('');
    setRhyme('');
    setVerses([{ id: '1', sadr: '', ajuz: '', order: 1 }]);
    setAlignmentStyle('centered');
    setFontFamily('Amiri');
    setFontSize('lg');
    setBorderColor('border-slate-200');
    setTextColor('text-slate-800');
    setBgColor('bg-white');
    setOrnamentColor('text-sky-600');
    setRhymeScheme('موحدة');
    setSelectedOrnament('۞');
    setActiveTab('create');
  };

  // Open Form for Edit
  const handleOpenEdit = (poem: Poem) => {
    setPoemId(poem.id);
    setTitle(poem.title);
    setDescription(poem.description || '');
    setCategory(poem.category);
    setPoemTags(poem.tags || []);
    setTagInputText('');
    setPoet(poem.poet || '');
    setMeter(poem.meter || '');
    setRhyme(poem.rhyme || '');
    setVerses([...poem.verses].sort((a,b) => a.order - b.order));
    setAlignmentStyle(poem.alignmentStyle);
    setFontFamily(poem.fontFamily);
    setFontSize(poem.fontSize);
    setBorderColor(poem.borderColor || 'border-slate-200');
    setTextColor(poem.textColor || 'text-slate-800');
    setBgColor(poem.bgColor || 'bg-white');
    setOrnamentColor(poem.ornamentColor || 'text-sky-600');
    setRhymeScheme(poem.rhymeScheme || 'موحدة');
    setActiveTab('edit');
  };

  // Add a new empty verse line
  const handleAddVerse = () => {
    const nextOrder = verses.length > 0 ? Math.max(...verses.map(v => v.order)) + 1 : 1;
    const newVerse: Verse = {
      id: Math.random().toString(36).substring(2, 9),
      sadr: '',
      ajuz: '',
      order: nextOrder
    };
    setVerses([...verses, newVerse]);
  };

  // Quick Keydown on second hemistich adds a new verse
  const handleAjuzKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (index === verses.length - 1) {
        handleAddVerse();
        setTimeout(() => {
          const nextIndex = index + 1;
          const nextInput = document.getElementById(`sadr-${nextIndex}`);
          if (nextInput) nextInput.focus();
        }, 50);
      } else {
        const nextInput = document.getElementById(`sadr-${index + 1}`);
        if (nextInput) nextInput.focus();
      }
    }
  };

  // Update specific verse field
  const handleUpdateVerse = (id: string, field: 'sadr' | 'ajuz', value: string) => {
    setVerses(
      verses.map(v => (v.id === id ? { ...v, [field]: value } : v))
    );
  };

  // Delete Verse
  const handleDeleteVerse = (id: string) => {
    if (verses.length <= 1) return;
    const filteredVerses = verses.filter(v => v.id !== id);
    const updated = filteredVerses.map((v, i) => ({ ...v, order: i + 1 }));
    setVerses(updated);
  };

  const handleMoveUp = (index: number) => {
    if (index === 0) return;
    const newVerses = [...verses];
    const temp = newVerses[index];
    newVerses[index] = newVerses[index - 1];
    newVerses[index - 1] = temp;
    
    const updated = newVerses.map((v, i) => ({ ...v, order: i + 1 }));
    setVerses(updated);
  };

  const handleMoveDown = (index: number) => {
    if (index === verses.length - 1) return;
    const newVerses = [...verses];
    const temp = newVerses[index];
    newVerses[index] = newVerses[index + 1];
    newVerses[index + 1] = temp;

    const updated = newVerses.map((v, i) => ({ ...v, order: i + 1 }));
    setVerses(updated);
  };

  const handleSavePoem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const validVerses = verses.filter(v => v.sadr.trim() || v.ajuz.trim());
    if (validVerses.length === 0) {
      validVerses.push({ id: '1', sadr: 'بيت مفرغ', ajuz: 'شطر مفرغ', order: 1 });
    }

    const poemData: Poem = {
      id: poemId || Math.random().toString(36).substring(2, 9),
      title,
      description,
      category,
      tags: poemTags,
      poet: poet || 'الكاتب',
      meter,
      rhyme,
      verses: validVerses,
      alignmentStyle,
      fontFamily,
      fontSize,
      borderColor,
      textColor,
      bgColor,
      ornamentColor,
      rhymeScheme,
      createdAt: new Date().toISOString()
    };

    if (activeTab === 'create') {
      setPoems([poemData, ...poems]);
    } else {
      setPoems(poems.map(p => (p.id === poemId ? poemData : p)));
    }

    setSelectedPoem(poemData);
    setActiveTab('list');
  };

  const handleDeletePoem = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm('هل أنت متأكد من رغبتك في حذف هذه القصيدة نهائياً؟')) {
      const updated = poems.filter(p => p.id !== id);
      setPoems(updated);
      if (selectedPoem?.id === id) {
        setSelectedPoem(updated[0] || null);
      }
    }
  };

  const filteredPoems = poems.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
      (p.description && p.description.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (p.poet && p.poet.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (p.tags && p.tags.some(t => t.toLowerCase().includes(searchTerm.toLowerCase())));
    
    const matchesCategory = selectedCategory === 'all' || p.category === selectedCategory;
    const matchesTag = selectedTagFilter === 'all' || (p.tags && p.tags.includes(selectedTagFilter));
    return matchesSearch && matchesCategory && matchesTag;
  });

  const searchVersesResults = () => {
    if (!searchVerseQuery.trim()) return [];
    const results: { poemTitle: string; poemId: string; sadr: string; ajuz: string; order: number }[] = [];
    poems.forEach(p => {
      p.verses.forEach(v => {
        if (v.sadr.toLowerCase().includes(searchVerseQuery.toLowerCase()) || v.ajuz.toLowerCase().includes(searchVerseQuery.toLowerCase())) {
          results.push({
            poemTitle: p.title,
            poemId: p.id,
            sadr: v.sadr,
            ajuz: v.ajuz,
            order: v.order
          });
        }
      });
    });
    return results;
  };

  // Clean diacritics list helper for precise letters check
  const cleanArabicDiacritics = (text: string) => {
    return text.replace(/[\u064B-\u065F]/g, '').trim();
  };

  // Smart dynamic rhyme checker
  const analyzeRhymeSchemeMatch = () => {
    if (!rhyme || verses.length === 0) return null;
    const targetChar = cleanArabicDiacritics(rhyme).slice(-1);
    if (!targetChar) return null;

    const mismatches: number[] = [];
    verses.forEach((v) => {
      const cleanedAjuz = cleanArabicDiacritics(v.ajuz);
      const lastChar = cleanedAjuz.slice(-1);
      // Ignores empty or placeholder indicators
      if (cleanedAjuz && !cleanedAjuz.includes('شطر مفرغ') && cleanedAjuz !== '(أكمل العجز)') {
        if (lastChar !== targetChar && lastChar !== 'ة' && lastChar !== 'ه') { // tolerant to general soft h/t letters
          mismatches.push(v.order);
        }
      }
    });

    return {
      isValid: mismatches.length === 0,
      mismatchOrders: mismatches,
      targetLetter: targetChar
    };
  };

  const rhymeAnalysis = analyzeRhymeSchemeMatch();

  const getFontSizeClass = (sz: string) => {
    switch (sz) {
      case 'sm': return 'text-base md:text-lg';
      case 'md': return 'text-lg md:text-xl';
      case 'lg': return 'text-xl md:text-2xl';
      case 'xl': return 'text-2xl md:text-3xl';
      case '2xl': return 'text-3xl md:text-4xl';
      default: return 'text-xl';
    }
  };

  const getFontFamilyStyle = (font: string) => {
    switch (font) {
      case 'Amiri': return 'font-serif';
      case 'Cairo': return 'font-sans';
      case 'Tajawal': return 'font-sans';
      case 'ReemKufi': return 'font-kufi';
      case 'Lateef': return 'font-ruqaa';
      case 'Scheherazade': return 'font-naskh';
      default: return 'font-serif';
    }
  };

  const [showDiwanGuide, setShowDiwanGuide] = useState(false);

  return (
    <div id="poem-diwan-root" className="space-y-6">
      
      {/* Dedicated Page Banner for Poem Diwan */}
      <div className="bg-gradient-to-r from-slate-900 via-sky-950 to-slate-900 border border-sky-900/50 rounded-2xl p-5 shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-[10px] bg-sky-500/20 text-sky-300 border border-sky-500/30 px-2.5 py-0.5 rounded-full font-bold">
              {lang === 'ar' ? 'واجهة التوثيق والنظم الشعري' : 'Şiir Modülü'}
            </span>
            <span className="text-xs text-slate-400 font-mono">17 بحراً عروضياً متاحاً</span>
          </div>
          <h2 className="text-lg md:text-xl font-bold font-serif text-slate-100 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-sky-400" />
            {lang === 'ar' ? 'ديوان الشعر العربي والمخطوطات العروضية' : 'Arapça Şiir Divanı ve Aruz Kitaplığı'}
          </h2>
          <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
            {lang === 'ar' 
              ? 'واجهة مخصصة لنظم وتنسيق وتوثيق القصائد العربية بحسب البحور والقوافي والوسوم مع ميزة اللصق الذكي والمعاينة الجمالية.'
              : 'Gelişmiş vezin rehberi ve aruz uyum kontrolü ile şiirlerinizi düzenleyin ve kategorize edin.'}
          </p>
        </div>

        <button
          onClick={() => setShowDiwanGuide(!showDiwanGuide)}
          className="px-3.5 py-2 bg-sky-900/50 hover:bg-sky-900 border border-sky-700/50 text-sky-200 rounded-xl text-xs font-bold transition flex items-center gap-2 cursor-pointer shrink-0"
        >
          <Info className="w-4 h-4 text-sky-400" />
          <span>{showDiwanGuide ? (lang === 'ar' ? 'إغلاق الشروحات' : 'Kılavuzu Kapat') : (lang === 'ar' ? 'شروحات ونماذج تعليمية 💡' : 'Eğitim & Örnekler 💡')}</span>
        </button>
      </div>

      {/* Explanatory Guide Card */}
      {showDiwanGuide && (
        <div className="bg-sky-950/40 border border-sky-800/60 rounded-2xl p-5 text-slate-200 space-y-3 shadow-md text-xs">
          <div className="flex items-center justify-between font-bold border-b border-sky-800/40 pb-2">
            <span className="text-sky-300 font-serif text-sm flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-400" />
              تسهيلات وخطوات استخدام ديوان الشعر:
            </span>
            <span className="text-[10px] bg-sky-900/80 px-2 py-0.5 rounded text-sky-300 font-mono">Guide & Instructions</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="bg-slate-900/60 p-3 rounded-xl border border-sky-900/40 space-y-1">
              <span className="font-bold text-sky-400 block font-serif">1. إضافة وتحديد البحر وقافية الروي</span>
              <p className="text-slate-300 leading-normal text-[11px]">
                اختر البحر الشعري (كالبسيط أو الكامل) والقافية (كالنونية أو الميمية)، وسيقدم لك البرنامج مفتاح البحر وتفعيلاته فوراً.
              </p>
            </div>
            <div className="bg-slate-900/60 p-3 rounded-xl border border-sky-900/40 space-y-1">
              <span className="font-bold text-amber-400 block font-serif">2. اللصق الذكي وتقسيم الشطرين</span>
              <p className="text-slate-300 leading-normal text-[11px]">
                إذا كان لديك نص قصيدة مكتمل، استخدم زر "اللصق الذكي" مع الفاصلة (مثل * أو ...) لتقسيم الصدر والرمز تلقائياً في ثوانٍ.
              </p>
            </div>
            <div className="bg-slate-900/60 p-3 rounded-xl border border-sky-900/40 space-y-1">
              <span className="font-bold text-emerald-400 block font-serif">3. التصنيف بالوسوم والمظهر الكلاسيكي</span>
              <p className="text-slate-300 leading-normal text-[11px]">
                أضف وسوماً مثل #المتنبي، #حكمة، واختبر الثيمات الأندلسية والزخارف الإسلامية لتصدير أبياتك كصورة بطاقة إهداء.
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      
      {/* 1. Sidebar - Poem Navigation & Verse Search (4 columns) */}
      <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl shadow-xs p-5 flex flex-col h-[750px]">
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-sky-650 text-sky-600" />
            <h2 className="font-bold text-lg text-slate-800">ديوان القصائد</h2>
          </div>
          <button
            onClick={handleOpenCreate}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-sky-600 hover:bg-sky-700 text-white rounded-lg text-xs font-semibold shadow-xs transition-all focus:outline-none cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            جديدة
          </button>
        </div>

        {/* Categories Grid options */}
        <div className="flex items-center gap-1 overflow-x-auto pb-3 mb-3 shrink-0 scrollbar-none">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-3 py-1 rounded-full text-xs font-medium shrink-0 transition-all border ${
              selectedCategory === 'all'
                ? 'bg-sky-50 text-sky-700 border-sky-200'
                : 'text-slate-550 border-transparent hover:bg-slate-100/60'
            }`}
          >
            الكل ({poems.length})
          </button>
          {POEM_CATEGORIES.map(cat => {
            const count = poems.filter(p => p.category === cat).length;
            if (count === 0) return null;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 rounded-full text-xs font-medium shrink-0 transition-all border ${
                  selectedCategory === cat
                    ? 'bg-sky-50 text-sky-700 border-sky-300'
                    : 'text-slate-550 border-transparent hover:bg-slate-100/65'
                }`}
              >
                {cat} ({count})
              </button>
            );
          })}
        </div>

        {/* Tags Filter Bar */}
        {(() => {
          const allTags = Array.from(new Set(poems.flatMap(p => p.tags || [])));
          if (allTags.length === 0) return null;
          return (
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1.5 mb-2 no-scrollbar text-[11px]">
              <span className="text-slate-400 font-bold shrink-0 ml-1">الوسوم:</span>
              <button
                onClick={() => setSelectedTagFilter('all')}
                className={`px-2.5 py-0.5 rounded-full font-bold shrink-0 transition border ${
                  selectedTagFilter === 'all'
                    ? 'bg-slate-800 text-white border-slate-800'
                    : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200'
                }`}
              >
                الكل
              </button>
              {allTags.map(tag => (
                <button
                  key={tag}
                  onClick={() => setSelectedTagFilter(tag)}
                  className={`px-2.5 py-0.5 rounded-full font-bold shrink-0 transition border ${
                    selectedTagFilter === tag
                      ? 'bg-sky-600 text-white border-sky-600'
                      : 'bg-sky-50 text-sky-800 border-sky-200 hover:bg-sky-100'
                  }`}
                >
                  #{tag}
                </button>
              ))}
            </div>
          );
        })()}

        {/* Search */}
        <div className="relative mb-4 shrink-0">
          <input
            type="text"
            placeholder="بحث في اسم القصيدة أو الشاعر..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:border-sky-500 focus:bg-white transition-all"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
        </div>

        {/* Poems list */}
        <div className="flex-1 overflow-y-auto space-y-2 pr-1 mb-4 select-none">
          {filteredPoems.length === 0 ? (
            <div className="text-center py-12 text-slate-400 text-sm">
              <BookOpen className="w-8 h-8 mx-auto opacity-30 mb-2" />
              لا توجد قصائد متطابقة
            </div>
          ) : (
            filteredPoems.map(poem => (
              <button
                key={poem.id}
                onClick={() => {
                  setSelectedPoem(poem);
                  setActiveTab('list');
                }}
                className={`w-full text-right p-3.5 rounded-xl border transition-all flex flex-col gap-1.5 ${
                  selectedPoem?.id === poem.id
                    ? 'bg-sky-50/20 border-sky-305 border-sky-305 border-sky-400 shadow-3xs'
                    : 'bg-white border-slate-150 hover:bg-slate-50 hover:border-slate-200/80'
                }`}
              >
                <div className="flex justify-between items-start w-full">
                  <span className="font-bold text-slate-800 text-xs line-clamp-1">{poem.title}</span>
                  <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full font-bold">
                    {poem.category}
                  </span>
                </div>
                <div className="flex justify-between items-center w-full text-[11px] text-slate-450 text-slate-500">
                  <span className="line-clamp-1">{poem.poet || 'مجهول القائل'}</span>
                  <span className="font-serif font-semibold">{poem.verses.length} أبيات</span>
                </div>
                
                <div className="flex gap-1 flex-wrap">
                  {poem.meter && (
                    <span className="text-[9px] bg-amber-50 text-amber-900 border border-amber-200/60 px-1.5 py-0.2 rounded font-semibold font-serif">
                      بحر: {poem.meter}
                    </span>
                  )}
                  {poem.rhyme && (
                    <span className="text-[9px] bg-rose-50 text-rose-900 border border-rose-100 px-1.5 py-0.2 rounded font-semibold font-serif">
                      الروي: {poem.rhyme}
                    </span>
                  )}
                </div>
              </button>
            ))
          )}
        </div>

        {/* Global Verse Search Tab */}
        <div className="border-t border-slate-100 pt-4 mt-auto">
          <h3 className="font-bold text-[11px] text-slate-600 mb-2 flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-sky-600" />
            البحث في أبيات وشطور الدواوين
          </h3>
          <div className="relative">
            <input
              type="text"
              placeholder="ابحث عن كلمة عروضية بقافية..."
              value={searchVerseQuery}
              onChange={(e) => setSearchVerseQuery(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-[11px] focus:outline-none focus:border-sky-500 focus:bg-white"
            />
            <Search className="w-3.5 h-3.5 text-sky-500 absolute left-2.5 top-2" />
          </div>
          
          {searchVerseQuery.trim() !== '' && (
            <div className="mt-2 bg-slate-50 border border-slate-200 rounded-lg max-h-40 overflow-y-auto p-2 space-y-2 text-xs">
              {searchVersesResults().length === 0 ? (
                <div className="text-center text-slate-400 py-3">لا تطابق لـ "{searchVerseQuery}"</div>
              ) : (
                searchVersesResults().map((res, i) => (
                  <div key={i} className="border-b border-slate-100 pb-1.5 last:border-b-0 cursor-pointer" onClick={() => {
                    const found = poems.find(p => p.id === res.poemId);
                    if (found) setSelectedPoem(found);
                  }}>
                    <div className="flex justify-between items-center text-[9px] text-sky-800 font-bold mb-0.5">
                      <span>القصيدة: {res.poemTitle}</span>
                      <span>البيت: {res.order}</span>
                    </div>
                    <div className="text-slate-700 font-serif text-right pr-1 border-r-2 border-sky-300">
                      <div>{res.sadr} ... {res.ajuz}</div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>

      {/* 2. Workspace View (8 columns) */}
      <div className="lg:col-span-8 bg-slate-50 rounded-2xl border border-slate-200 p-2 md:p-6 shadow-sm overflow-hidden min-h-[750px] flex flex-col">
        {activeTab === 'list' && selectedPoem && (
          <div className="flex-1 flex flex-col h-full uppercase">
            {/* Control Bar */}
            <div className="flex items-center justify-between mb-4 bg-white p-3 rounded-xl border border-slate-200 shadow-2xs shrink-0 flex-wrap gap-2">
              <div className="flex gap-2">
                <button
                  onClick={() => handleOpenEdit(selectedPoem)}
                  className="flex items-center gap-1 px-3 py-1.5 border border-slate-200 bg-slate-50 hover:bg-slate-100 rounded-lg text-xs font-semibold text-slate-700 transition cursor-pointer"
                  id={`edit-poem-${selectedPoem.id}`}
                >
                  <Edit3 className="w-3.5 h-3.5 text-sky-600" />
                  تعديل وتنسيق القصيدة
                </button>
                <button
                  onClick={(e) => handleDeletePoem(selectedPoem.id, e)}
                  title="حذف القصيدة"
                  className="flex items-center gap-1 px-3 py-1.5 border border-red-100 bg-red-50 hover:bg-red-100/80 text-red-700 rounded-lg text-xs font-semibold transition cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  حذف
                </button>
              </div>

              {/* Formatting Quick stats */}
              <div className="hidden sm:flex items-center gap-3 text-xs text-slate-550 border-r-2 border-slate-200/80 pr-3 mr-auto font-sans">
                <span>البحر: <strong className="text-sky-800 font-serif font-black">{selectedPoem.meter || 'غير مخصص'}</strong></span>
                <span>الرويّ: <strong className="text-sky-800 font-serif font-black">{selectedPoem.rhyme || 'غير مخصص'}</strong></span>
                <span>الخط: <strong className="text-sky-800 font-bold">{selectedPoem.fontFamily}</strong></span>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => setShowShareModal(true)}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs bg-slate-900 leading-tight hover:bg-slate-800 text-white rounded-lg transition font-sans font-bold cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5 text-slate-350" />
                  تصدير ومشاركة
                </button>
              </div>
            </div>

            {/* Magnificent Poetry Board */}
            <div 
              id="selected-poem-card-frame"
              className={`flex-1 border rounded-xl p-6 md:p-14 shadow-2xs overflow-y-auto flex flex-col justify-between relative transition-all duration-300 ${selectedPoem.bgColor || 'bg-[#0d1527]'} ${selectedPoem.borderColor || 'border-slate-800'}`}
              style={{ backgroundImage: "radial-gradient(#1e293b 1.2px, transparent 1.2px)", backgroundSize: "28px 28px" }}
            >
              
              {/* Corner Ornaments */}
              <div className="absolute top-4 right-4 text-sky-500/10 text-3xl font-serif">⚜</div>
              <div className="absolute top-4 left-4 text-sky-500/10 text-3xl font-serif">⚜</div>
              <div className="absolute bottom-4 right-4 text-sky-500/10 text-3xl font-serif">⚜</div>
              <div className="absolute bottom-4 left-4 text-sky-500/10 text-3xl font-serif">⚜</div>

              {/* Title Section */}
              <div className="text-center py-6 border-b border-slate-100 mb-8 z-10 shrink-0 select-text">
                <h1 className={`font-serif text-3xl md:text-5xl font-black leading-relaxed ${selectedPoem.textColor || 'text-slate-900'}`}>{selectedPoem.title}</h1>
                <p className={`text-sm mt-3.5 font-sans font-semibold ${selectedPoem.textColor ? 'opacity-80' : 'text-slate-500'}`}>للشاعر العربي البليغ: {selectedPoem.poet || 'مجهول القائل'}</p>
                {selectedPoem.description && (
                  <p className="text-xs text-slate-500 mt-2.5 bg-slate-50/40 p-2 max-w-md mx-auto rounded-lg italic">{selectedPoem.description}</p>
                )}
                
                {/* Visual Metadata Badges */}
                <div className="flex flex-wrap items-center justify-center gap-2.5 mt-4 text-xs font-bold leading-normal">
                  <span className="bg-slate-100/80 text-slate-700 px-3 py-1 rounded-full border border-slate-200">تبويب: {selectedPoem.category}</span>
                  {selectedPoem.meter && (
                    <span className="bg-amber-50 text-amber-900 border border-amber-200 px-3 py-1 rounded-full font-serif flex items-center gap-1 shadow-3xs" title="انقر لعرض تفاصيل البحر">
                      <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                      بحر: {selectedPoem.meter}
                    </span>
                  )}
                  {selectedPoem.rhyme && (
                    <span className="bg-rose-50 text-rose-900 border border-rose-100 px-3 py-1 rounded-full font-serif">الروي: {selectedPoem.rhyme}</span>
                  )}
                  {selectedPoem.rhymeScheme && (
                    <span className="bg-purple-50 text-purple-900 border border-purple-100 px-3 py-1 rounded-full font-sans">هيكل القافية: {selectedPoem.rhymeScheme}</span>
                  )}
                </div>
              </div>

              {/* Stanzas Display content */}
              <div className={`space-y-6 md:space-y-8 my-auto py-6 z-10 ${getFontFamilyStyle(selectedPoem.fontFamily)} ${getFontSizeClass(selectedPoem.fontSize)} select-text`}>
                {selectedPoem.verses.map((verse, index) => (
                  <div 
                    key={verse.id} 
                    className={`flex flex-col gap-3 md:gap-0 leading-relaxed ${selectedPoem.textColor || 'text-slate-800'} ${
                      selectedPoem.alignmentStyle === 'centered' 
                        ? 'md:flex-row md:justify-center md:items-center md:gap-10 text-center' 
                        : selectedPoem.alignmentStyle === 'justified'
                        ? 'md:flex-row md:justify-between md:items-stretch'
                        : 'md:flex-row md:justify-around md:items-center text-right md:text-center'
                    }`}
                  >
                    {/* Sadr (الصدر) */}
                    <div className={`flex-1 ${selectedPoem.alignmentStyle === 'justified' ? 'text-right border-b md:border-b-0 border-dashed border-slate-100 pb-2 md:pb-0' : 'text-center md:text-right md:pl-4'}`}>
                      <span className="inline-block relative py-1 md:leading-loose">
                        {verse.sadr}
                      </span>
                    </div>

                    {/* Divider Ornament */}
                    <div className="flex items-center justify-center font-serif select-none px-2 shrink-0 my-1 md:my-0">
                      <span className="text-slate-300 mx-2.5 hidden md:inline">-------</span>
                      <span className={`font-black text-lg ${selectedPoem.ornamentColor || 'text-sky-600'}`}>{selectedOrnament}</span>
                      <span className="text-slate-300 mx-2.5 hidden md:inline">-------</span>
                    </div>

                    {/* Ajuz (العجز) */}
                    <div className={`flex-1 ${selectedPoem.alignmentStyle === 'justified' ? 'text-left' : 'text-center md:text-left md:pr-4'}`}>
                      <span className="inline-block relative py-1 md:leading-loose">
                        {verse.ajuz}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Poetic Assistant Feedback block (Embedded warning if scheme has mismatch) */}
              {rhymeAnalysis && !rhymeAnalysis.isValid && (
                <div className="z-10 bg-amber-50/70 border border-amber-205 border-amber-200 text-amber-950 p-3 rounded-xl text-xs flex items-center gap-2 mt-4 font-sans leading-relaxed">
                  <Info className="w-4 h-4 text-amber-700 shrink-0" />
                  <span>
                    مساعد القوافي تلاحظ: بعض شطور العجز لا تنتهي بحرف روي متوافق مع حرف 
                    الروي المختار (<strong>{rhymeAnalysis.targetLetter}</strong>) في البيت: {rhymeAnalysis.mismatchOrders.join('، ')}.
                  </span>
                </div>
              )}

              {/* Aesthetic Footer decoration */}
              <div className="text-center pt-8 mt-8 shrink-0 border-t border-slate-100 z-10">
                <div className="arabesque-divider">
                  <span className="arabesque-flower">❦</span>
                </div>
                <div className="text-[10px] text-slate-400 tracking-wider font-mono mt-2">
                  دُوِّنَتْ فِي الدِّيوَانِ وَالْمَنَامِ - {new Date(selectedPoem.createdAt).toLocaleDateString('ar-EG', { year: 'numeric', month: 'long', day: 'numeric' })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Form Tab - Write/Edit Poem */}
        {(activeTab === 'create' || activeTab === 'edit') && (
          <form onSubmit={handleSavePoem} className="flex-1 flex flex-col h-full bg-white border border-slate-200 rounded-xl p-5 md:p-6 shadow-sm overflow-y-auto">
            <div className="flex items-center justify-between mb-6 pb-3 border-b border-slate-100">
              <h2 className="font-bold text-slate-800 text-lg flex items-center gap-2">
                <Edit3 className="w-5 h-5 text-sky-600" />
                {activeTab === 'create' ? 'كتابة قصيدة جديدة' : `تعديل وتنميق قصيدة: ${title}`}
              </h2>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('list');
                    if (!selectedPoem && poems.length > 0) setSelectedPoem(poems[0]);
                  }}
                  className="px-3.5 py-1.5 border border-slate-200 text-slate-655 hover:bg-slate-50 rounded-lg text-xs font-semibold transition cursor-pointer"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-sky-600 hover:bg-sky-700 text-white rounded-lg text-xs font-semibold shadow-sm transition cursor-pointer"
                  id="save-poem-button"
                >
                  <Check className="w-3.5 h-3.5 inline pl-0.5" />
                  حفظ في الديوان
                </button>
              </div>
            </div>

            {/* Metas Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">اسم القصيدة / العنوان الشعري *</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="مثال: لولاي أهيم بروض القريض"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold focus:outline-none focus:border-sky-500 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">الشاعر الراوي</label>
                <input
                  type="text"
                  value={poet}
                  onChange={(e) => setPoet(e.target.value)}
                  placeholder="اسمك أو الشاعر الأصلي..."
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold focus:outline-none focus:border-sky-500 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">الغرض الشعري (التبويب)</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold focus:outline-none focus:border-sky-500 focus:bg-white"
                >
                  {POEM_CATEGORIES.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Poetic meter select and information panel */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">البحر العروضي</label>
                <select
                  value={meter}
                  onChange={(e) => setMeter(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold focus:outline-none focus:border-sky-500 focus:bg-white"
                >
                  <option value="">غير مخصص (شعر تفعيلة/حر)</option>
                  {POETIC_METERS.map(m => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">حرف الروي (القافية المطلقة)</label>
                <input
                  type="text"
                  value={rhyme}
                  onChange={(e) => setRhyme(e.target.value)}
                  maxLength={5}
                  placeholder="الروي مثل: م، د، ل، ن"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold focus:outline-none focus:border-sky-505"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">نوع وهكيل القافية</label>
                <select
                  value={rhymeScheme}
                  onChange={(e) => setRhymeScheme(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold focus:outline-none focus:border-sky-500"
                >
                  <option value="موحدة">قافية موحدة بجميع الأبيات (أأ بـأ جـأ)</option>
                  <option value="مزدوجة">مزدوج كلاسيكي (أأ بب جج)</option>
                  <option value="رباعية">رباعيات شطرية (أب جب)</option>
                  <option value="شعر حر">شعر حر / تفعيل متحرر</option>
                </select>
              </div>
            </div>

            {/* Description note */}
            <div className="mb-5">
              <label className="block text-xs font-bold text-slate-600 mb-1">الوصف، المناسبة أو التوثيق</label>
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="مثال: قيلت في مدح الكرم المأثور ومكارم طي..."
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold focus:outline-none focus:border-sky-500"
              />
            </div>

            {/* Tags / Markings Section */}
            <div className="mb-5">
              <label className="block text-xs font-bold text-slate-600 mb-1 flex justify-between items-center">
                <span>وسوم وعلامات القصيدة (التصنيف بالوسوم)</span>
                <span className="text-[10px] text-slate-400 font-normal">اضغط Enter أو اختر من المقترحات</span>
              </label>
              <div className="flex flex-wrap items-center gap-2 p-2 bg-slate-50 border border-slate-200 rounded-lg min-h-[42px]">
                {poemTags.map((t, idx) => (
                  <span key={idx} className="inline-flex items-center gap-1 bg-sky-100 text-sky-800 border border-sky-200 px-2.5 py-0.5 rounded-full text-xs font-bold">
                    #{t}
                    <button type="button" onClick={() => setPoemTags(poemTags.filter((_, i) => i !== idx))} className="text-sky-600 hover:text-rose-600 mr-0.5">✕</button>
                  </span>
                ))}
                <input
                  type="text"
                  value={tagInputText}
                  onChange={(e) => setTagInputText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ',') {
                      e.preventDefault();
                      const clean = tagInputText.trim().replace(/^#/, '');
                      if (clean && !poemTags.includes(clean)) {
                        setPoemTags([...poemTags, clean]);
                        setTagInputText('');
                      }
                    }
                  }}
                  placeholder={poemTags.length === 0 ? "اكتب وسماً ثم اضغط Enter (مثال: المتنبي، حكمة، غزل)" : "إضافة وسم..."}
                  className="flex-1 bg-transparent border-none text-xs outline-none min-w-[140px]"
                />
              </div>
              <div className="flex flex-wrap items-center gap-1.5 mt-2">
                <span className="text-[10px] text-slate-400 font-bold">وسوم شائعة:</span>
                {['#المتنبي', '#بحر_الطويل', '#حكمة', '#غزل_عفيف', '#أبيات_مختارة', '#قصيدة_جديدة', '#فلسفة'].map(tag => {
                  const clean = tag.replace(/^#/, '');
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => {
                        if (!poemTags.includes(clean)) setPoemTags([...poemTags, clean]);
                      }}
                      className={`text-[10px] px-2 py-0.5 rounded-md border transition ${poemTags.includes(clean) ? 'bg-sky-600 text-white border-sky-600 font-bold' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'}`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Poetic meter quick guide helper */}
            {meter && METERS_GUIDE[meter] && (
              <div className="bg-amber-50/50 border border-amber-200 rounded-xl p-3 mb-5 font-sans text-xs">
                <span className="font-bold text-amber-850 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                  عروض {meter}:
                </span>
                <p className="mt-1">تفعيلة الحشو الأساسية: <strong>{METERS_GUIDE[meter].feet}</strong></p>
                <p className="text-[11px] text-slate-500 mt-0.5">بيت المفتاح: <span className="font-serif italic text-slate-700">"{METERS_GUIDE[meter].keyLine}"</span></p>
              </div>
            )}

            {/* 3. Live Formatting custom controls panel */}
            <div className="bg-slate-50 rounded-xl p-4.5 border border-slate-200 mb-6 font-sans">
              <div className="flex items-center gap-1 text-xs font-black text-sky-850 mb-3">
                <Palette className="w-4 h-4 text-sky-600" />
                <span>خصائص التنسيق البصري الفاخر والتحسين العربي</span>
              </div>

              {/* Theme Presets buttons row */}
              <div className="mb-4">
                <span className="block text-[11px] font-bold text-slate-500 mb-1.5">اختر طابعاً ولوناً جاهزاً للوحة القصيدة:</span>
                <div className="flex flex-wrap gap-2">
                  {PRESET_THEMES.map(theme => (
                    <button
                      key={theme.id}
                      type="button"
                      onClick={() => applyPresetTheme(theme)}
                      className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold transition border ${
                        bgColor === theme.bg && textColor === theme.text
                          ? 'border-slate-900 bg-slate-100 font-bold'
                          : 'border-slate-200 bg-white hover:bg-slate-50'
                      }`}
                    >
                      {theme.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Specific typography styling parameters */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-semibold">
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">النمط التخطيطي للشطور</label>
                  <select
                    value={alignmentStyle}
                    onChange={(e: any) => setAlignmentStyle(e.target.value)}
                    className="w-full px-2 py-1.5 bg-white border border-slate-200 rounded text-slate-800"
                  >
                    <option value="centered">متوازي مقابل بالمنتصف</option>
                    <option value="justified">ممدود ومستوي الأطراف (ضبط كلاسيكي)</option>
                    <option value="spread">توزيع نثري حر (تباعد بليغ)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">الخط والريشة</label>
                  <select
                    value={fontFamily}
                    onChange={(e: any) => setFontFamily(e.target.value)}
                    className="w-full px-2 py-1.5 bg-white border border-slate-200 rounded text-slate-800"
                  >
                    <option value="Amiri">خط أميري (أصيل ومزين)</option>
                    <option value="ReemKufi">خط كوفي (تراثي جاف وهيبة)</option>
                    <option value="Lateef">خط رقعة فني (وجداني وسلس)</option>
                    <option value="Scheherazade">خط نسخ مشكّل (روائي بليغ)</option>
                    <option value="Cairo">خط القاهرة الحديث</option>
                    <option value="Tajawal">خط تجوال ناعم</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">مستوى التضخيم والحجم</label>
                  <select
                    value={fontSize}
                    onChange={(e: any) => setFontSize(e.target.value)}
                    className="w-full px-2 py-1.5 bg-white border border-slate-200 rounded text-slate-800"
                  >
                    <option value="sm">صغير ومكتظ</option>
                    <option value="md">متوسط</option>
                    <option value="lg">كبير جليّ</option>
                    <option value="xl">كتابة ديوانية كبيرة</option>
                    <option value="2xl">لوحة جدارية ضخمة</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">الفواصل والزخرفة البينية</label>
                  <select
                    value={selectedOrnament}
                    onChange={(e) => setSelectedOrnament(e.target.value)}
                    className="w-full px-2 py-1.5 bg-white border border-slate-200 rounded font-serif text-slate-800"
                  >
                    {ORNAMENTS.map(orn => (
                      <option key={orn} value={orn}>{orn} (رمز مزخرف)</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Smart Poetry Paste Panel */}
            <div className="mb-6 bg-slate-50 border border-slate-200 rounded-xl p-4 font-sans">
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setShowSmartPaste(!showSmartPaste)}
                  className="flex items-center gap-1.5 text-xs font-bold text-sky-850 hover:text-sky-700 transition cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-emerald-500 animate-pulse" />
                  <span>📋 استيراد ذكي: لصق القصيدة وتوزيع الأبيات تلقائياً</span>
                  <span className="bg-emerald-100 text-emerald-800 text-[9px] px-1.5 py-0.5 rounded-full font-sans">جديد</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowSmartPaste(!showSmartPaste)}
                  className="text-[11px] text-slate-500 hover:underline cursor-pointer"
                >
                  {showSmartPaste ? 'إخفاء لوحة اللصق' : 'عرض لوحة اللصق السريع'}
                </button>
              </div>

              <AnimatePresence>
                {showSmartPaste && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-3.5 space-y-3.5 overflow-hidden"
                  >
                    <p className="text-[11px] text-slate-500 leading-relaxed">
                      الصق قصيدتك الكاملة أدناه وسيقوم النظام الذكي بتقسيم الصدر والعجز وترتيب الأبيات تلقائياً. يدعم النظام فصل الشطور بـ (نجمة *، ثلاث نقاط ...، فراغات واسعة، علامة يساوي =، أو سطر بسطر متناوب).
                    </p>

                    <div>
                      <textarea
                        rows={6}
                        value={smartPasteText}
                        onChange={(e) => setSmartPasteText(e.target.value)}
                        placeholder="أدخل القصيدة هنا مفرقة الشطور... مثال:&#10;يا من يرى ما في الضمير ويسمعُ * أنت المعد لكل ما يتوقعُ&#10;يا من يُرجَّى للشدائد كلها * يا من إليه المشتكى والمفزعُ"
                        className="w-full p-2.5 bg-white border border-slate-200 rounded-lg text-xs font-serif leading-relaxed focus:outline-none focus:border-sky-500"
                        style={{ direction: 'rtl' }}
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-bold text-slate-500">محدد الفصل بين الشطور:</span>
                        <div className="flex gap-1.5 flex-wrap">
                          {[
                            { value: 'auto', label: 'كشف ذكي تلقائي ✨' },
                            { value: 'asterisk', label: 'علامة نجمة (*)' },
                            { value: 'dots', label: 'نقاط متباعدة (...)' },
                            { value: 'spaces', label: 'فراغات واسعة' },
                            { value: 'newline', label: 'شطر بكل سطر متناوب' }
                          ].map((opt) => (
                            <button
                              key={opt.value}
                              type="button"
                              onClick={() => setSmartPasteSeparator(opt.value as any)}
                              className={`px-2 py-1 rounded text-[11px] font-medium transition cursor-pointer ${
                                smartPasteSeparator === opt.value
                                  ? 'bg-sky-600 text-white font-bold'
                                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
                              }`}
                            >
                              {opt.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => parseSmartPaste(smartPasteText, smartPasteSeparator)}
                        className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg transition shadow-xs cursor-pointer"
                      >
                        ترتيب وتقسيم القصيدة ⚡
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Verses Editor */}
            <div className="flex-1 flex flex-col min-h-[300px]">
              <div className="flex items-center justify-between mb-3 shrink-0">
                <span className="font-bold text-slate-700 text-sm flex items-center gap-1.5">
                  <ArrowUpDown className="w-4 h-4 text-slate-500" />
                  شطور القصيدة (ترتيب أبيات الصدر والعجز)
                </span>
                <span className="text-xs text-slate-400 font-sans font-semibold">انقر Enter في خانة العجز لإدراج سطر موازي تلقائياً</span>
              </div>

              {/* Table labels headers */}
              <div className="grid grid-cols-12 gap-3 mb-2 px-1 text-xs font-bold text-slate-500 shrink-0 text-center font-sans">
                <div className="col-span-1">الرقم</div>
                <div className="col-span-12 md:col-span-5">شطر الصدر (اليمين)</div>
                <div className="col-span-12 md:col-span-5">شطر العجز (اليسار)</div>
                <div className="col-span-12 md:col-span-1">إلغاء</div>
              </div>

              {/* Verses Inputs list scrolling wrapper */}
              <div className="flex-1 overflow-y-auto space-y-2 pr-1 min-h-[200px] max-h-[350px]">
                {verses.map((verse, index) => (
                  <div key={verse.id} className="grid grid-cols-12 gap-3 items-center bg-slate-50 p-2 rounded-xl border border-slate-150 transition-all hover:bg-slate-100/50">
                    <div className="col-span-1 flex flex-col items-center justify-center gap-0.5">
                      <span className="text-xs font-mono font-bold text-slate-500">{index + 1}</span>
                      <div className="flex gap-1 mt-1">
                        <button
                          type="button"
                          disabled={index === 0}
                          onClick={() => handleMoveUp(index)}
                          className={`p-0.5 rounded text-slate-400 hover:text-slate-700 ${index === 0 ? 'opacity-20 cursor-not-allowed' : ''}`}
                          title="حرك لأعلى"
                        >
                          <ArrowUp className="w-3 h-3" />
                        </button>
                        <button
                          type="button"
                          disabled={index === verses.length - 1}
                          onClick={() => handleMoveDown(index)}
                          className={`p-0.5 rounded text-slate-400 hover:text-slate-700 ${index === verses.length - 1 ? 'opacity-20 cursor-not-allowed' : ''}`}
                          title="حرك لأسفل"
                        >
                          <ArrowDown className="w-3 h-3" />
                        </button>
                      </div>
                    </div>

                    {/* Sadr */}
                    <div className="col-span-12 md:col-span-5">
                      <input
                        type="text"
                        id={`sadr-${index}`}
                        value={verse.sadr}
                        onChange={(e) => handleUpdateVerse(verse.id, 'sadr', e.target.value)}
                        placeholder="اكتب صدر البيت..."
                        className="w-full px-3 py-2 bg-white border border-slate-205 border-slate-200 rounded-lg text-xs md:text-sm font-serif font-black focus:outline-none focus:border-sky-500 text-slate-800"
                      />
                    </div>

                    {/* Ajuz */}
                    <div className="col-span-12 md:col-span-5">
                      <input
                        type="text"
                        id={`ajuz-${index}`}
                        value={verse.ajuz}
                        onChange={(e) => handleUpdateVerse(verse.id, 'ajuz', e.target.value)}
                        onKeyDown={(e) => handleAjuzKeyDown(e, index)}
                        placeholder="اكتب عجز البيت..."
                        className="w-full px-3 py-2 bg-white border border-slate-205 border-slate-200 rounded-lg text-xs md:text-sm font-serif font-black focus:outline-none focus:border-sky-505 text-slate-800"
                      />
                    </div>

                    {/* Delete verse */}
                    <div className="col-span-12 md:col-span-1 flex justify-center">
                      <button
                        type="button"
                        disabled={verses.length <= 1}
                        onClick={() => handleDeleteVerse(verse.id)}
                        className={`p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-all ${verses.length <= 1 ? 'opacity-30 cursor-not-allowed' : ''}`}
                        title="حذف هذا البيت"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Add Verse Button */}
              <button
                type="button"
                onClick={handleAddVerse}
                className="mt-4 flex items-center justify-center gap-1.5 w-full py-2.5 border-2 border-dashed border-slate-200 hover:border-sky-400 font-bold hover:bg-sky-50/10 text-slate-500 hover:text-sky-700 rounded-xl transition duration-200 text-xs text-center cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                إضافة بيت شعري جديد (صدر وعجز)
              </button>
            </div>
          </form>
        )}

        {!selectedPoem && activeTab === 'list' && (
          <div className="flex-1 flex flex-col items-center justify-center text-slate-400 p-8">
            <BookOpen className="w-16 h-16 opacity-20 mb-4 text-sky-600" />
            <p className="font-bold text-slate-600 mb-1">الديوان فارغ حاليّاً</p>
            <p className="text-xs text-slate-400 text-center max-w-sm mb-4">
              يمكنك كتابة قصائدك وتنسيقها بأبهى القوافي، أو استيراد ملفاتك في الحال لبدء الترتيب.
            </p>
            <button
              onClick={handleOpenCreate}
              className="px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white rounded-lg text-xs font-semibold shadow transition cursor-pointer"
            >
              اكتب قصيدتك الأولى
            </button>
          </div>
        )}
      </div>
      </div>

      {/* Share / Copy Modal Pop */}
      <AnimatePresence>
        {showShareModal && selectedPoem && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-xl border border-stone-200 text-right"
              dir="rtl"
            >
              <div className="flex justify-between items-center mb-4 pb-2 border-b border-stone-100">
                <h3 className="font-bold text-stone-800 text-base">تصدير لوحة القصيدة المنسقة</h3>
                <button 
                  onClick={() => setShowShareModal(false)}
                  className="p-1 rounded-lg hover:bg-stone-100 text-stone-505"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <p className="text-xs text-stone-500 mb-3">
                يمكنك نسخ محتوى القصيدة المنسقة بالكامل ككارت نصي أنيق لمشاركته مع الآخرين.
              </p>

              {/* Text Area raw export */}
              <div className="bg-stone-50 border border-stone-200 rounded-xl p-4 font-mono text-xs max-h-[300px] overflow-y-auto mb-4 select-all">
                <pre className="whitespace-pre-wrap font-serif text-sm text-stone-800 text-center leading-relaxed">
{`*【 ${selectedPoem.title} 】*
للشاعر: ${selectedPoem.poet || 'مجهول القائل'}
${selectedPoem.meter ? `البحر: ${selectedPoem.meter} | ` : ''}${selectedPoem.rhyme ? `الروي: ${selectedPoem.rhyme}` : ''}
---------------------------------------------
` + selectedPoem.verses.map(v => `${v.sadr}  ${selectedOrnament}  ${v.ajuz}`).join('\n') + `
---------------------------------------------
* منصة الديوان والمنام *`}
                </pre>
              </div>

              <div className="flex justify-end gap-3 font-sans max-w-full">
                <button
                  type="button"
                  onClick={() => {
                    const text = `*【 ${selectedPoem.title} 】*\nللشاعر: ${selectedPoem.poet || 'مجهول القائل'}\n---------------------------------------------\n` + selectedPoem.verses.map(v => `${v.sadr}  ${selectedOrnament}  ${v.ajuz}`).join('\n') + `\n---------------------------------------------`;
                    navigator.clipboard.writeText(text);
                    alert('تم نسخ القصيدة كاملة إلى الحافظة بنجاح!');
                  }}
                  className="px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white rounded-lg text-xs font-semibold shadow-sm transition cursor-pointer"
                >
                  نسخ النص كاملاً
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold transition cursor-pointer"
                >
                  طباعة الكارت الشعري
                </button>
                <button
                  type="button"
                  onClick={() => setShowShareModal(false)}
                  className="px-4 py-2 border border-slate-200 hover:bg-slate-50 text-slate-655 rounded-lg text-xs font-semibold"
                >
                  إغلاق
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <CopyrightBadge lang={lang} />

    </div>
  );
}
