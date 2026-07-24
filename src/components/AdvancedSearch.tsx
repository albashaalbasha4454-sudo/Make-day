import React, { useState } from 'react';
import { Poem, Task, Note } from '../types';
import { Search, Calendar, Tag, BookOpen, Clock, NotepadText, Eye, ArrowUpLeft, RefreshCw, X, SlidersHorizontal } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AdvancedSearchProps {
  poems: Poem[];
  tasks: Task[];
  notes: Note[];
  onNavigate: (tab: 'diwan' | 'sleep' | 'planner' | 'sooq' | 'backup', subTab?: string, id?: string) => void;
}

export default function AdvancedSearch({ poems, tasks, notes, onNavigate }: AdvancedSearchProps) {
  // Search parameters
  const [query, setQuery] = useState('');
  const [searchInPoems, setSearchInPoems] = useState(true);
  const [searchInTasks, setSearchInTasks] = useState(true);
  const [searchInNotes, setSearchInNotes] = useState(true);
  
  // Specific filters
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedPriority, setSelectedPriority] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [dateFilter, setDateFilter] = useState<'all' | 'today' | 'week' | 'custom'>('all');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  
  // Advanced UI toggles
  const [showFilters, setShowFilters] = useState(false);
  const [quickViewItem, setQuickViewItem] = useState<{ type: 'poem' | 'task' | 'note'; data: any } | null>(null);

  // Lists of unique tags for search categories
  const poemCategories = Array.from(new Set(poems.map(p => p.category)));
  const noteCategories = Array.from(new Set(notes.map(n => n.category)));
  const allCategories = Array.from(new Set([...poemCategories, ...noteCategories]));

  // Clear all states
  const handleResetSearch = () => {
    setQuery('');
    setSearchInPoems(true);
    setSearchInTasks(true);
    setSearchInNotes(true);
    setSelectedCategory('all');
    setSelectedPriority('all');
    setSelectedStatus('all');
    setDateFilter('all');
    setStartDate('');
    setEndDate('');
  };

  // Helper: check if a date string falls into filter
  const isDateInFilter = (dateStr?: string) => {
    if (!dateStr) return false;
    const itemDate = new Date(dateStr);
    const today = new Date();
    today.setHours(0,0,0,0);
    
    if (dateFilter === 'all') return true;
    
    if (dateFilter === 'today') {
      const itemDayStr = itemDate.toISOString().split('T')[0];
      const todayDayStr = new Date().toISOString().split('T')[0];
      return itemDayStr === todayDayStr;
    }
    
    if (dateFilter === 'week') {
      const oneWeekAgo = new Date();
      oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
      return itemDate >= oneWeekAgo && itemDate <= new Date();
    }
    
    if (dateFilter === 'custom') {
      if (!startDate && !endDate) return true;
      if (startDate && !endDate) return itemDate >= new Date(startDate);
      if (!startDate && endDate) return itemDate <= new Date(endDate);
      return itemDate >= new Date(startDate) && itemDate <= new Date(endDate);
    }
    
    return true;
  };

  // Filter & Search Logic
  const getResults = () => {
    const results: Array<{
      id: string;
      title: string;
      description: string;
      type: 'poem' | 'task' | 'note';
      dateLabel: string;
      metaBadge: string;
      metaBadgeColor: string;
      tags: string[];
      rawItem: any;
    }> = [];

    const searchQuery = query.trim().toLowerCase();

    // 1. Search Poems
    if (searchInPoems) {
      poems.forEach(p => {
        const titleMatch = p.title.toLowerCase().includes(searchQuery);
        const descMatch = p.description?.toLowerCase().includes(searchQuery) || false;
        const poetMatch = p.poet.toLowerCase().includes(searchQuery);
        const meterMatch = p.meter?.toLowerCase().includes(searchQuery) || false;
        const rhymeMatch = p.rhyme?.toLowerCase().includes(searchQuery) || false;
        
        let versesMatch = false;
        p.verses.forEach(v => {
          if (v.sadr.toLowerCase().includes(searchQuery) || v.ajuz.toLowerCase().includes(searchQuery)) {
            versesMatch = true;
          }
        });

        const categoryMatch = selectedCategory === 'all' || p.category === selectedCategory;
        const dateMatch = isDateInFilter(p.createdAt);

        if ((searchQuery === '' || titleMatch || descMatch || poetMatch || meterMatch || rhymeMatch || versesMatch) 
            && categoryMatch && dateMatch) {
          results.push({
            id: p.id,
            title: p.title,
            description: p.description || `للشاعر: ${p.poet} • البحر: ${p.meter || 'غير مخصص'} • عدد الأبيات: ${p.verses.length}`,
            type: 'poem',
            dateLabel: new Date(p.createdAt).toLocaleDateString('ar-EG', { year: 'numeric', month: 'short', day: 'numeric' }),
            metaBadge: p.category,
            metaBadgeColor: 'bg-amber-100 text-amber-800 border-amber-200',
            tags: [p.poet, p.meter || '', p.rhyme ? `الروي: ${p.rhyme}` : ''].filter(Boolean),
            rawItem: p
          });
        }
      });
    }

    // 2. Search Tasks
    if (searchInTasks) {
      tasks.forEach(t => {
        const titleMatch = t.title.toLowerCase().includes(searchQuery);
        const descMatch = t.description?.toLowerCase().includes(searchQuery) || false;
        const catMatch = t.category.toLowerCase().includes(searchQuery);
        
        const categoryMatch = selectedCategory === 'all' || selectedCategory === 'مهام' || t.category === selectedCategory;
        const priorityMatch = selectedPriority === 'all' || t.priority === selectedPriority;
        const statusMatch = selectedStatus === 'all' || t.status === selectedStatus;
        const dateMatch = isDateInFilter(t.dueDate);

        if ((searchQuery === '' || titleMatch || descMatch || catMatch) 
            && categoryMatch && priorityMatch && statusMatch && dateMatch) {
          
          let priorityLabel = 'منخفضة';
          if (t.priority === 'high') priorityLabel = 'عالية الأهمية';
          if (t.priority === 'medium') priorityLabel = 'متوسطة الأهمية';

          let statusLabel = 'بانتظار البدء';
          if (t.status === 'in-progress') statusLabel = 'قيد العمل';
          if (t.status === 'completed') statusLabel = 'مكتملة';

          results.push({
            id: t.id,
            title: t.title,
            description: t.description || 'لا يوجد تفاصيل إضافية مضافة للمهمة.',
            type: 'task',
            dateLabel: new Date(t.dueDate).toLocaleDateString('ar-EG', { year: 'numeric', month: 'short', day: 'numeric' }) + (t.dueTime ? ` الساعة ${t.dueTime}` : ''),
            metaBadge: statusLabel,
            metaBadgeColor: t.status === 'completed' ? 'bg-emerald-100 text-emerald-800 border-emerald-200' : 'bg-blue-100 text-blue-800 border-blue-200',
            tags: [priorityLabel, `قسم ${t.category}`],
            rawItem: t
          });
        }
      });
    }

    // 3. Search Notes
    if (searchInNotes) {
      notes.forEach(n => {
        const titleMatch = n.title.toLowerCase().includes(searchQuery);
        const contentMatch = n.content.toLowerCase().includes(searchQuery);
        const catMatch = n.category.toLowerCase().includes(searchQuery);

        const categoryMatch = selectedCategory === 'all' || n.category === selectedCategory;
        const dateMatch = isDateInFilter(n.updatedAt);

        if ((searchQuery === '' || titleMatch || contentMatch || catMatch) 
            && categoryMatch && dateMatch) {
          results.push({
            id: n.id,
            title: n.title,
            description: n.content.length > 140 ? n.content.substring(0, 140) + '...' : n.content,
            type: 'note',
            dateLabel: new Date(n.updatedAt).toLocaleDateString('ar-EG', { year: 'numeric', month: 'short', day: 'numeric' }),
            metaBadge: n.category || 'مسودة خاطرة',
            metaBadgeColor: 'bg-indigo-100 text-indigo-800 border-indigo-200',
            tags: ['خاطرة وتأمل'],
            rawItem: n
          });
        }
      });
    }

    return results;
  };

  const results = getResults();

  // Highlight search term helper
  const highlightText = (text: string, highlight: string) => {
    if (!highlight.trim()) {
      return <span>{text}</span>;
    }
    const regex = new RegExp(`(${escapeRegExp(highlight)})`, 'gi');
    const parts = text.split(regex);
    return (
      <span>
        {parts.map((part, i) => 
          regex.test(part) ? (
            <mark key={i} className="bg-amber-100 text-amber-950 font-semibold px-0.5 rounded">
              {part}
            </mark>
          ) : (
            part
          )
        )}
      </span>
    );
  };

  const escapeRegExp = (string: string) => {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  };

  const [showSearchGuide, setShowSearchGuide] = useState(false);

  return (
    <div id="advanced-search-container" className="flex flex-col gap-6" dir="rtl">
      
      {/* Search Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-sky-950 to-slate-900 rounded-2xl p-6 md:p-8 text-white border border-slate-800 shadow-lg relative overflow-hidden">
        <div className="absolute top-0 left-0 text-sky-500/5 text-9xl font-serif select-none -translate-x-12 -translate-y-12">🔍</div>
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="max-w-2xl text-right">
            <h2 className="font-serif text-2xl md:text-3xl font-bold mb-2">محرك البحث الشامل والفلترة الذكية</h2>
            <p className="text-xs md:text-sm text-slate-300 leading-relaxed font-sans font-light">
              مساعدك البليغ لتتبع ونخل كل خطراتك، وسجلاتك، وقصائدك المعنونة، ومهامك اليومية بذكاء وسرعة. استخدم الفلاتر والتصنيفات المخصصة بالأسفل لتضييق نطاق نخل السطور.
            </p>
          </div>

          <button
            onClick={() => setShowSearchGuide(!showSearchGuide)}
            className="px-3.5 py-2 bg-sky-900/60 hover:bg-sky-900 border border-sky-700/60 text-sky-200 rounded-xl text-xs font-bold transition flex items-center gap-2 cursor-pointer shrink-0"
          >
            <Search className="w-4 h-4 text-sky-400" />
            <span>{showSearchGuide ? 'إغلاق الشروحات' : 'دليل البحث الذكي 💡'}</span>
          </button>
        </div>
      </div>

      {/* Explanatory Guide Card */}
      {showSearchGuide && (
        <div className="bg-sky-950/40 border border-sky-800/60 rounded-2xl p-5 text-slate-200 space-y-3 shadow-md text-xs">
          <div className="flex items-center justify-between font-bold border-b border-sky-800/40 pb-2">
            <span className="text-sky-300 font-serif text-sm flex items-center gap-1.5">
              <Search className="w-4 h-4 text-sky-400" />
              تسهيلات وطريقة استخدام البحث الشامل:
            </span>
            <span className="text-[10px] bg-sky-900/80 px-2 py-0.5 rounded text-sky-300 font-mono">Search Guide</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="bg-slate-900/60 p-3 rounded-xl border border-sky-900/40 space-y-1">
              <span className="font-bold text-sky-400 block font-serif">1. البحث بالنص والكلمات المفتتحة</span>
              <p className="text-slate-300 leading-normal text-[11px]">
                اكتب أي مفردة شعرية أو كلمة مفتاحية لتظليل مكان وجودها فوراً بالنص في القصائد والملاحظات والمهام.
              </p>
            </div>
            <div className="bg-slate-900/60 p-3 rounded-xl border border-sky-900/40 space-y-1">
              <span className="font-bold text-amber-400 block font-serif">2. تصفية الأقسام والتواريخ</span>
              <p className="text-slate-300 leading-normal text-[11px]">
                يمكنك حصر النتائج في قسم محدد (ديوان الشعر فقط أو المهام فقط) أو اختيار نطاق زمني مثل "اليوم" أو "الأسبوع".
              </p>
            </div>
            <div className="bg-slate-900/60 p-3 rounded-xl border border-sky-900/40 space-y-1">
              <span className="font-bold text-emerald-400 block font-serif">3. المعاينة السريعة والانتقال المباشر</span>
              <p className="text-slate-300 leading-normal text-[11px]">
                اضغط على زر المعاينة لقراءة التفاصيل فوراً في نافذة منبثقة، أو زر الانتقال للانتقال للقسم المعني مباشرة.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Main Bar with Input */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
        <div className="flex flex-col md:flex-row gap-3">
          
          {/* Main search bar */}
          <div className="flex-1 relative">
            <input
              type="text"
              placeholder="اكتب كلمة رئيسية للبحث المتقدم في الديوان، الخواطر، والمهام المهنية..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-4 pr-12 py-3.5 bg-slate-50 border border-slate-205 border-slate-200 rounded-xl font-medium focus:outline-none focus:border-sky-550 border-sky-400 focus:bg-white transition-all text-sm shadow-xs"
            />
            <Search className="w-5 h-5 text-sky-600 absolute right-4 top-4" />
          </div>

          {/* Action buttons */}
          <div className="flex gap-2">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-1.5 px-4 py-3.5 rounded-xl text-xs font-bold transition-all border ${
                showFilters || selectedCategory !== 'all' || dateFilter !== 'all' || selectedPriority !== 'all'
                  ? 'bg-sky-50 text-sky-750 border-sky-200'
                  : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border-slate-200'
              }`}
            >
              <SlidersHorizontal className="w-4 h-4" />
              أدوات التصفية {showFilters ? '▲' : '▼'}
            </button>
            <button
              onClick={handleResetSearch}
              title="تصفير فرز التتبع"
              className="p-3.5 border border-slate-200 hover:border-slate-350 bg-slate-50 hover:bg-slate-100/50 text-slate-600 rounded-xl transition"
            >
              <RefreshCw className="w-4.5 h-4.5" />
            </button>
          </div>
        </div>

        {/* Dynamic Filters panel wrapper */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden mt-4 pt-4 border-t border-slate-130 border-slate-100 grid grid-cols-1 md:grid-cols-4 gap-5 font-sans"
            >
              {/* Scope selectors */}
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-150">
                <span className="block text-xs font-bold text-slate-700 mb-2">نطاق البحث:</span>
                <div className="space-y-1.5 text-xs font-semibold">
                  <label className="flex items-center gap-2 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={searchInPoems}
                      onChange={(e) => setSearchInPoems(e.target.checked)}
                      className="rounded text-sky-600 focus:ring-sky-500"
                    />
                    <span>قصائد الديوان والبحور</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={searchInNotes}
                      onChange={(e) => setSearchInNotes(e.target.checked)}
                      className="rounded text-sky-600 focus:ring-sky-500"
                    />
                    <span>الخواطر واليوميات</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={searchInTasks}
                      onChange={(e) => setSearchInTasks(e.target.checked)}
                      className="rounded text-sky-600 focus:ring-sky-500"
                    />
                    <span>المهام والواجبات</span>
                  </label>
                </div>
              </div>

              {/* Categorical tag filter */}
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1.5">التصنيف أو التبويب:</label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold focus:outline-none focus:border-sky-500 focus:bg-white"
                >
                  <option value="all">كل التصنيفات والأبواب</option>
                  {allCategories.filter(Boolean).map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                  <option value="poems">ديوان الشعر (عام)</option>
                  <option value="مهام">فقط المهام</option>
                </select>
              </div>

              {/* Tasks specific priority filters */}
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1.5">خطورة/أهمية المهمة:</label>
                <select
                  disabled={!searchInTasks}
                  value={selectedPriority}
                  onChange={(e) => setSelectedPriority(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold focus:outline-none focus:border-sky-500 focus:bg-white disabled:opacity-40"
                >
                  <option value="all">كل درجات الأهمية</option>
                  <option value="high">أهمية عالية</option>
                  <option value="medium">أهمية متوسطة</option>
                  <option value="low">أهمية منخفضة</option>
                </select>

                <div className="mt-2.5">
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">حالة إنجاز المهمة:</label>
                  <select
                    disabled={!searchInTasks}
                    value={selectedStatus}
                    onChange={(e) => setSelectedStatus(e.target.value)}
                    className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold focus:outline-none focus:border-sky-500 focus:bg-white disabled:opacity-40"
                  >
                    <option value="all">كل الحالات والمراحل</option>
                    <option value="todo">بانتظار العمل</option>
                    <option value="in-progress">قيد المتابعة والانشغال</option>
                    <option value="completed">منتهية بالكامل</option>
                  </select>
                </div>
              </div>

              {/* Timely / Date constraints */}
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1.5">توقيت الإدراج أو الاستحقاق:</label>
                <select
                  value={dateFilter}
                  onChange={(e: any) => setDateFilter(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold focus:outline-none focus:border-sky-500"
                >
                  <option value="all">كل الأوقات</option>
                  <option value="today">اليوم فقط</option>
                  <option value="week">الأيام السبعة الماضية</option>
                  <option value="custom">تحديد مجال مخصص...</option>
                </select>

                {dateFilter === 'custom' && (
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    <div>
                      <span className="block text-[9px] font-bold text-slate-400">من تاريخ:</span>
                      <input
                        type="date"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                        className="w-full px-1.5 py-1 bg-slate-50 border border-slate-200 rounded text-[10px] text-slate-700"
                      />
                    </div>
                    <div>
                      <span className="block text-[9px] font-bold text-slate-400">إلى تاريخ:</span>
                      <input
                        type="date"
                        value={endDate}
                        onChange={(e) => setEndDate(e.target.value)}
                        className="w-full px-1.5 py-1 bg-slate-50 border border-slate-200 rounded text-[10px] text-slate-700"
                      />
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Results List Section */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 md:p-6 shadow-sm min-h-[400px]">
        <div className="flex justify-between items-center mb-5 pb-3 border-b border-slate-100">
          <span className="font-bold text-slate-700 text-sm flex items-center gap-1.5">
            <SlidersHorizontal className="w-4 h-4 text-slate-500" />
            نتائج البحث المصفاة ({results.length} نتيجة متطابقة)
          </span>
          {query.trim() !== '' && (
            <span className="text-xs bg-amber-50 text-amber-900 border border-amber-200 px-3 py-1 rounded-full font-semibold">
              عبارة البحث النشطة: "{query}"
            </span>
          )}
        </div>

        {results.length === 0 ? (
          <div className="text-center py-20 text-slate-400 font-sans">
            <Search className="w-12 h-12 mx-auto text-slate-300 mb-3 opacity-60" />
            <p className="font-bold text-slate-600 mb-1 text-sm">لم نجد أي وثيقة مطابقة لبحثك</p>
            <p className="text-xs text-slate-400 max-w-sm mx-auto leading-relaxed">
              تأكد من اختيار نطاق بحث سليم (تحقق من تفعيل خيارات نطاق البحث) أو غير تصفية معايير الفرز.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {results.map((res, idx) => (
              <motion.div
                key={`${res.type}-${res.id}-${idx}`}
                layoutId={`card-${res.type}-${res.id}`}
                className="border border-slate-150 rounded-xl p-4.5 bg-slate-50/20 hover:bg-slate-100/30 hover:border-slate-350 transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-start gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      {res.type === 'poem' && <BookOpen className="w-4 h-4 text-amber-700 shrink-0" />}
                      {res.type === 'task' && <Clock className="w-4 h-4 text-blue-750 shrink-0" />}
                      {res.type === 'note' && <NotepadText className="w-4 h-4 text-indigo-700 shrink-0" />}
                      
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">
                        {res.type === 'poem' ? 'قصيدة ديوان' : res.type === 'task' ? 'مهمة / واجب' : 'خاطرة بالدفتر'}
                      </span>
                    </div>

                    <span className={`text-[10px] px-2.5 py-0.5 rounded-full border font-bold ${res.metaBadgeColor}`}>
                      {res.metaBadge}
                    </span>
                  </div>

                  <h4 className="font-serif text-base font-bold text-slate-850 mb-1.5 leading-relaxed line-clamp-1 select-text">
                    {highlightText(res.title, query)}
                  </h4>

                  <p className="text-xs text-slate-600 mb-3.5 line-clamp-3 select-text leading-relaxed font-serif">
                    {highlightText(res.description, query)}
                  </p>
                </div>

                <div className="border-t border-slate-100 pt-3 flex flex-wrap justify-between items-center gap-2 text-xs">
                  <div className="flex items-center gap-1.5 text-slate-400 font-medium">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{res.dateLabel}</span>
                  </div>

                  {/* Actions buttons */}
                  <div className="flex items-center gap-1.5 font-sans">
                    <button
                      onClick={() => setQuickViewItem({ type: res.type, data: res.rawItem })}
                      title="عرض كامل فوري"
                      className="p-1 px-2 border border-slate-250 hover:bg-slate-100 font-semibold text-slate-650 rounded-lg text-[11px] transition shadow-2xs cursor-pointer flex items-center gap-0.5"
                    >
                      <Eye className="w-3 h-3" />
                      معاينة
                    </button>
                    <button
                      onClick={() => {
                        if (res.type === 'poem') onNavigate('diwan', undefined, res.id);
                        if (res.type === 'task') onNavigate('planner', 'tasks', res.id);
                        if (res.type === 'note') onNavigate('planner', 'notes', res.id);
                      }}
                      className="p-1 px-2 bg-slate-900 text-white hover:bg-slate-850 font-semibold rounded-lg text-[11px] transition shadow-2xs cursor-pointer flex items-center gap-1"
                    >
                      <span>ذهاب وعرض</span>
                      <ArrowUpLeft className="w-3 h-3 text-sky-400" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Quick View Modal Box */}
      <AnimatePresence>
        {quickViewItem && (
          <div className="fixed inset-0 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in" dir="rtl">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl max-w-3xl w-full p-6 shadow-2xl border border-stone-200 text-right overflow-y-auto max-h-[85vh] relative"
            >
              {/* Corner exit button */}
              <button
                onClick={() => setQuickViewItem(null)}
                className="absolute top-4 left-4 p-1.5 rounded-xl hover:bg-stone-100 text-slate-600 transition"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Title Header metadata */}
              <div className="border-b border-stone-150 pb-4 mb-5 text-right font-sans">
                <span className="text-xs font-bold text-sky-700 bg-sky-50 px-3 py-1 rounded-full tracking-wider">
                  معاينة سريعة لـ {quickViewItem.type === 'poem' ? 'قصيدة ديوان' : quickViewItem.type === 'task' ? 'مهمة المنظّم اليومي' : 'مسودة الملاحظات'}
                </span>
                <h3 className="font-serif text-2xl font-bold text-slate-800 mt-3">{quickViewItem.data.title}</h3>
              </div>

              {/* Content representation */}
              <div className="space-y-4 text-sm leading-relaxed p-2 font-serif text-slate-800">
                
                {/* 1. POEM TYPE */}
                {quickViewItem.type === 'poem' && (
                  <div className="space-y-6 text-center select-text">
                    <div className="text-xs text-slate-500 font-sans max-w-md mx-auto grid grid-cols-3 gap-2 py-2 border border-slate-100 bg-slate-50/50 rounded-xl mb-4">
                      <div>الشاعر: <strong className="text-slate-800 font-serif">{quickViewItem.data.poet}</strong></div>
                      <div>البحر: <strong className="text-slate-800 font-serif">{quickViewItem.data.meter || 'مكشوف التفعيلة'}</strong></div>
                      <div>الروي: <strong className="text-slate-800 font-serif">{quickViewItem.data.rhyme || 'لا يوجد'}</strong></div>
                    </div>
                    {quickViewItem.data.description && (
                      <p className="text-xs font-sans italic text-slate-500 max-w-lg mx-auto bg-amber-50/40 p-2 border border-amber-100 rounded-lg">{quickViewItem.data.description}</p>
                    )}
                    
                    {/* Verses representation */}
                    <div className="py-4 space-y-4 font-serif text-lg border-t border-b border-stone-100">
                      {quickViewItem.data.verses.map((v: any) => (
                        <div key={v.id} className="flex flex-col md:flex-row md:justify-center md:gap-12 md:px-6">
                          <div className="flex-1 md:text-right text-stone-700">{v.sadr}</div>
                          <div className="text-sky-500 font-serif text-xs px-2 py-0.5 md:py-0 select-none opacity-40">۞</div>
                          <div className="flex-1 md:text-left text-stone-700">{v.ajuz}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 2. TASK TYPE */}
                {quickViewItem.type === 'task' && (
                  <div className="space-y-4 font-sans text-right select-text">
                    <div className="flex flex-wrap gap-2 text-xs">
                      <span className="bg-slate-100 text-slate-800 font-bold px-2.5 py-1 rounded">التبويب: {quickViewItem.data.category}</span>
                      <span className={`font-bold px-2.5 py-1 rounded text-white ${quickViewItem.data.priority === 'high' ? 'bg-red-600' : quickViewItem.data.priority === 'medium' ? 'bg-amber-600' : 'bg-slate-500'}`}>
                        الأولوية: {quickViewItem.data.priority === 'high' ? 'عالية' : quickViewItem.data.priority === 'medium' ? 'متوسطة' : 'منخفضة'}
                      </span>
                      <span className={`font-bold px-2.5 py-1 rounded ${quickViewItem.data.status === 'completed' ? 'bg-emerald-100 text-emerald-800 border-emerald-250' : 'bg-amber-100 text-amber-800 border-amber-250'}`}>
                        الحالة: {quickViewItem.data.status === 'completed' ? 'منجزة ومغلقة' : 'بانتظار العمل والأداء'}
                      </span>
                    </div>

                    <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl text-slate-700 text-sm">
                      <p className="font-semibold text-slate-800 mb-2">الوصف والمستندات:</p>
                      <p className="whitespace-pre-wrap">{quickViewItem.data.description || 'لم يتم إدراج وصف مخصص للمهمة.'}</p>
                    </div>

                    <div className="font-semibold text-xs text-slate-500">
                      تتطلب التنفيذ والتسليم بتاريخ: <strong className="text-slate-850 text-slate-800">{quickViewItem.data.dueDate} (الساعة {quickViewItem.data.dueTime || 'غير مخصصة'})</strong>
                    </div>
                  </div>
                )}

                {/* 3. NOTE TYPE */}
                {quickViewItem.type === 'note' && (
                  <div className="space-y-4 font-serif text-right select-text">
                    <div className="text-xs font-sans text-slate-400">التصنيف: <strong className="text-indigo-805 bg-indigo-50/50 px-2 py-0.5 rounded text-indigo-700 border border-indigo-100">{quickViewItem.data.category}</strong></div>
                    <div className="bg-slate-50/60 font-serif border border-stone-200 p-6 md:p-8 rounded-xl text-stone-850 text-base leading-relaxed whitespace-pre-wrap">
                      {quickViewItem.data.content}
                    </div>
                    <div className="text-xs text-stone-400 font-sans text-left mt-2">آخر تحديث وتدوين: {new Date(quickViewItem.data.updatedAt).toLocaleString('ar-EG')}</div>
                  </div>
                )}

              </div>

              {/* Action operations */}
              <div className="mt-8 pt-4 border-t border-stone-150 flex justify-end gap-3 font-sans">
                <button
                  onClick={() => {
                    if (quickViewItem.type === 'poem') onNavigate('diwan', undefined, quickViewItem.data.id);
                    if (quickViewItem.type === 'task') onNavigate('planner', 'tasks', quickViewItem.data.id);
                    if (quickViewItem.type === 'note') onNavigate('planner', 'notes', quickViewItem.data.id);
                    setQuickViewItem(null);
                  }}
                  className="px-4 py-2 bg-slate-900 border border-slate-900 text-white font-bold rounded-lg text-xs hover:bg-slate-800 transition flex items-center gap-1.5 cursor-pointer shadow-sm"
                >
                  <span>فتح للتعديل والمطالعة</span>
                  <ArrowUpLeft className="w-3.5 h-3.5 text-sky-400" />
                </button>
                <button
                  type="button"
                  onClick={() => setQuickViewItem(null)}
                  className="px-4 py-2 border border-slate-200 text-slate-650 hover:bg-slate-50 rounded-lg text-xs font-semibold"
                >
                  إغلاق النافذة
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
