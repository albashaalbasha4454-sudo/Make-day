import React, { useState } from 'react';
import { Poem, Note, Task } from '../types';
import { Tag, Bookmark, Folder, Filter, Plus, Trash2, Edit3, Search, Check, Sparkles, BookOpen, StickyNote, RefreshCw, Layers, CheckSquare, ShieldCheck, ArrowUpLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ContentTagManagerProps {
  poems: Poem[];
  setPoems: React.Dispatch<React.SetStateAction<Poem[]>>;
  notes: Note[];
  setNotes: React.Dispatch<React.SetStateAction<Note[]>>;
  tasks?: Task[];
  setTasks?: React.Dispatch<React.SetStateAction<Task[]>>;
  onNavigate?: (tab: 'diwan' | 'sleep' | 'planner' | 'sooq' | 'backup', subTab?: string, id?: string) => void;
  lang?: 'ar' | 'tr';
}

const PRESET_TAG_COLORS = [
  'bg-amber-100 text-amber-800 border-amber-300 hover:bg-amber-200',
  'bg-emerald-100 text-emerald-800 border-emerald-300 hover:bg-emerald-200',
  'bg-sky-100 text-sky-800 border-sky-300 hover:bg-sky-200',
  'bg-purple-100 text-purple-800 border-purple-300 hover:bg-purple-200',
  'bg-rose-100 text-rose-800 border-rose-300 hover:bg-rose-200',
  'bg-indigo-100 text-indigo-800 border-indigo-300 hover:bg-indigo-200',
  'bg-teal-100 text-teal-800 border-teal-300 hover:bg-teal-200',
  'bg-slate-100 text-slate-800 border-slate-300 hover:bg-slate-200',
];

export default function ContentTagManager({
  poems,
  setPoems,
  notes,
  setNotes,
  tasks = [],
  setTasks,
  onNavigate,
  lang = 'ar'
}: ContentTagManagerProps) {
  const [selectedTag, setSelectedTag] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [contentType, setContentType] = useState<'all' | 'poem' | 'note'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Tag Management states
  const [newTagInput, setNewTagInput] = useState('');
  const [editingTag, setEditingTag] = useState<string | null>(null);
  const [renameTagInput, setRenameTagInput] = useState('');

  // Batch Selection State
  const [batchMode, setBatchMode] = useState(false);
  const [selectedPoemIds, setSelectedPoemIds] = useState<string[]>([]);
  const [selectedNoteIds, setSelectedNoteIds] = useState<string[]>([]);
  const [batchTagInput, setBatchTagInput] = useState('');

  // Get all unique tags across poems and notes
  const getAllTags = () => {
    const tagMap = new Map<string, number>();
    
    poems.forEach(p => {
      p.tags?.forEach(t => {
        const clean = t.trim();
        if (clean) tagMap.set(clean, (tagMap.get(clean) || 0) + 1);
      });
    });

    notes.forEach(n => {
      n.tags?.forEach(t => {
        const clean = t.trim();
        if (clean) tagMap.set(clean, (tagMap.get(clean) || 0) + 1);
      });
    });

    return Array.from(tagMap.entries()).map(([tag, count]) => ({ tag, count }));
  };

  // Get all unique categories
  const poemCategories = Array.from(new Set(poems.map(p => p.category).filter(Boolean)));
  const noteCategories = Array.from(new Set(notes.map(n => n.category).filter(Boolean)));
  const allCategories = Array.from(new Set([...poemCategories, ...noteCategories]));

  const allTagsList = getAllTags();

  // Color helper for tags
  const getTagColorClass = (tag: string) => {
    let hash = 0;
    for (let i = 0; i < tag.length; i++) {
      hash = tag.charCodeAt(i) + ((hash << 5) - hash);
    }
    const index = Math.abs(hash) % PRESET_TAG_COLORS.length;
    return PRESET_TAG_COLORS[index];
  };

  // Filtered Content
  const filteredPoems = poems.filter(p => {
    if (contentType === 'note') return false;
    const matchesTag = selectedTag === 'all' || p.tags?.includes(selectedTag);
    const matchesCategory = selectedCategory === 'all' || p.category === selectedCategory;
    const matchesSearch = !searchQuery.trim() || 
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (p.description && p.description.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (p.tags && p.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase())));
    
    return matchesTag && matchesCategory && matchesSearch;
  });

  const filteredNotes = notes.filter(n => {
    if (contentType === 'poem') return false;
    const matchesTag = selectedTag === 'all' || n.tags?.includes(selectedTag);
    const matchesCategory = selectedCategory === 'all' || n.category === selectedCategory;
    const matchesSearch = !searchQuery.trim() ||
      n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      n.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (n.tags && n.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase())));

    return matchesTag && matchesCategory && matchesSearch;
  });

  // Action: Add new global tag
  const handleCreateNewTag = (e: React.FormEvent) => {
    e.preventDefault();
    const tag = newTagInput.trim();
    if (!tag) return;
    
    // Automatically select the newly created tag to allow user to assign it
    setSelectedTag(tag);
    setNewTagInput('');
  };

  // Action: Rename Tag across all content
  const handleRenameTag = (oldTag: string) => {
    const newTag = renameTagInput.trim();
    if (!newTag || newTag === oldTag) {
      setEditingTag(null);
      return;
    }

    // Update Poems
    const updatedPoems = poems.map(p => {
      if (!p.tags) return p;
      if (p.tags.includes(oldTag)) {
        const newTags = p.tags.map(t => t === oldTag ? newTag : t);
        return { ...p, tags: Array.from(new Set(newTags)) };
      }
      return p;
    });

    // Update Notes
    const updatedNotes = notes.map(n => {
      if (!n.tags) return n;
      if (n.tags.includes(oldTag)) {
        const newTags = n.tags.map(t => t === oldTag ? newTag : t);
        return { ...n, tags: Array.from(new Set(newTags)) };
      }
      return n;
    });

    setPoems(updatedPoems);
    setNotes(updatedNotes);
    if (selectedTag === oldTag) setSelectedTag(newTag);
    setEditingTag(null);
    setRenameTagInput('');
  };

  // Action: Delete Tag across all content
  const handleDeleteTag = (tagToDelete: string) => {
    if (!confirm(`هل أنت متأكد من حذف الوسم/العلامة "${tagToDelete}" من كافة القصائد والملاحظات؟`)) return;

    const updatedPoems = poems.map(p => {
      if (!p.tags) return p;
      return { ...p, tags: p.tags.filter(t => t !== tagToDelete) };
    });

    const updatedNotes = notes.map(n => {
      if (!n.tags) return n;
      return { ...n, tags: n.tags.filter(t => t !== tagToDelete) };
    });

    setPoems(updatedPoems);
    setNotes(updatedNotes);
    if (selectedTag === tagToDelete) setSelectedTag('all');
  };

  // Action: Batch assign tag
  const handleApplyBatchTag = () => {
    const tagToAdd = batchTagInput.trim();
    if (!tagToAdd) return;
    if (selectedPoemIds.length === 0 && selectedNoteIds.length === 0) {
      alert('الرجاء تحديد عنصر واحد على الأقل من القصائد أو الملاحظات لتطبيق الوسم.');
      return;
    }

    if (selectedPoemIds.length > 0) {
      setPoems(poems.map(p => {
        if (selectedPoemIds.includes(p.id)) {
          const currentTags = p.tags || [];
          if (!currentTags.includes(tagToAdd)) {
            return { ...p, tags: [...currentTags, tagToAdd] };
          }
        }
        return p;
      }));
    }

    if (selectedNoteIds.length > 0) {
      setNotes(notes.map(n => {
        if (selectedNoteIds.includes(n.id)) {
          const currentTags = n.tags || [];
          if (!currentTags.includes(tagToAdd)) {
            return { ...n, tags: [...currentTags, tagToAdd] };
          }
        }
        return n;
      }));
    }

    setBatchTagInput('');
    setSelectedPoemIds([]);
    setSelectedNoteIds([]);
    setBatchMode(false);
  };

  // Toggle selection for poem or note
  const toggleSelectPoem = (id: string) => {
    if (selectedPoemIds.includes(id)) {
      setSelectedPoemIds(selectedPoemIds.filter(i => i !== id));
    } else {
      setSelectedPoemIds([...selectedPoemIds, id]);
    }
  };

  const toggleSelectNote = (id: string) => {
    if (selectedNoteIds.includes(id)) {
      setSelectedNoteIds(selectedNoteIds.filter(i => i !== id));
    } else {
      setSelectedNoteIds([...selectedNoteIds, id]);
    }
  };

  // Add/Remove single tag on specific poem
  const handleRemoveTagFromPoem = (poemId: string, tagToRemove: string) => {
    setPoems(poems.map(p => {
      if (p.id === poemId && p.tags) {
        return { ...p, tags: p.tags.filter(t => t !== tagToRemove) };
      }
      return p;
    }));
  };

  // Add/Remove single tag on specific note
  const handleRemoveTagFromNote = (noteId: string, tagToRemove: string) => {
    setNotes(notes.map(n => {
      if (n.id === noteId && n.tags) {
        return { ...n, tags: n.tags.filter(t => t !== tagToRemove) };
      }
      return n;
    }));
  };

  const [showTagGuide, setShowTagGuide] = useState(false);

  return (
    <div className="space-y-6">
      
      {/* Top Banner & KPI Summary */}
      <div className="bg-gradient-to-r from-slate-900 via-sky-950 to-slate-900 text-white rounded-3xl p-6 shadow-xl border border-sky-800/40 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-sky-500/10 via-transparent to-transparent pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-sky-500/20 text-sky-300 text-xs font-bold px-3 py-1 rounded-full border border-sky-400/30 flex items-center gap-1.5">
                <Tag className="w-3.5 h-3.5 text-sky-400" />
                نظام تصنيف وتوسيم المحتوى الأدبي
              </span>
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">
              إدارة الفئات والعلامات للقصائد والملاحظات
            </h2>
            <p className="text-sky-200/80 text-sm mt-1 max-w-2xl">
              خصص علامات (وسوم) وفئات دقيقة لقصائدك وملاحظاتك اليومية، واستعرض وتصفَّ المحتوى بسهولة ومرونة فائقة.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowTagGuide(!showTagGuide)}
              className="px-3.5 py-2 bg-sky-900/60 hover:bg-sky-900 border border-sky-700/60 text-sky-200 rounded-xl text-xs font-bold transition flex items-center gap-2 cursor-pointer shrink-0"
            >
              <Sparkles className="w-4 h-4 text-sky-400" />
              <span>{showTagGuide ? 'إغلاق الشروحات' : 'دليل الوسوم والتصنيف 💡'}</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-4 border-t border-sky-800/40 relative z-10">
          <div className="bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/10 text-center">
            <p className="text-xs text-sky-200">إجمالي الوسوم</p>
            <p className="text-xl font-black text-white mt-0.5">{allTagsList.length}</p>
          </div>
          <div className="bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/10 text-center">
            <p className="text-xs text-sky-200">القصائد المصنفة</p>
            <p className="text-xl font-black text-amber-300 mt-0.5">
              {poems.filter(p => p.tags && p.tags.length > 0).length}/{poems.length}
            </p>
          </div>
          <div className="bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/10 text-center">
            <p className="text-xs text-sky-200">الملاحظات المصنفة</p>
            <p className="text-xl font-black text-emerald-300 mt-0.5">
              {notes.filter(n => n.tags && n.tags.length > 0).length}/{notes.length}
            </p>
          </div>
          <div className="bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/10 text-center">
            <p className="text-xs text-sky-200">الفئات الرئيسية</p>
            <p className="text-xl font-black text-sky-300 mt-0.5">{allCategories.length}</p>
          </div>
        </div>
      </div>

      {/* Explanatory Guide Card */}
      {showTagGuide && (
        <div className="bg-sky-950/40 border border-sky-800/60 rounded-2xl p-5 text-slate-200 space-y-3 shadow-md text-xs">
          <div className="flex items-center justify-between font-bold border-b border-sky-800/40 pb-2">
            <span className="text-sky-300 font-serif text-sm flex items-center gap-1.5">
              <Tag className="w-4 h-4 text-sky-400" />
              تسهيلات وخطوات تنظيم الفئات والوسوم:
            </span>
            <span className="text-[10px] bg-sky-900/80 px-2 py-0.5 rounded text-sky-300 font-mono">Tagging Guide</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="bg-slate-900/60 p-3 rounded-xl border border-sky-900/40 space-y-1">
              <span className="font-bold text-sky-400 block font-serif">1. الوسوم الفردية والتصنيفات</span>
              <p className="text-slate-300 leading-normal text-[11px]">
                أنشئ وسوماً كـ "غزل"، "فلسفة"، "شعر حر" واربطها بالقصائد والملاحظات لتصفية محتواك الأدبي بلمسة زر.
              </p>
            </div>
            <div className="bg-slate-900/60 p-3 rounded-xl border border-sky-900/40 space-y-1">
              <span className="font-bold text-amber-400 block font-serif">2. التعديل والتعديل الشامل (Batching)</span>
              <p className="text-slate-300 leading-normal text-[11px]">
                حدد عدة قصائد وملاحظات دفعة واحدة لتطبيق وسم موحد عليها دون الحاجة للتعديل اليدوي التكراري.
              </p>
            </div>
            <div className="bg-slate-900/60 p-3 rounded-xl border border-sky-900/40 space-y-1">
              <span className="font-bold text-emerald-400 block font-serif">3. إعادة التسمية والتطهير الكلي</span>
              <p className="text-slate-300 leading-normal text-[11px]">
                يمكنك إعادة تسمية أي وسم ليتم تحديثه في جميع القصائد والملاحظات المرتبطة به تلقائياً ودون فقد للبيانات.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Main Tag & Category Filter Bar */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-4">
        
        {/* Top Controls: Search & Content Type Tabs */}
        <div className="flex flex-col md:flex-row gap-3 items-center justify-between pb-3 border-b border-slate-100">
          
          {/* Content Type Filter */}
          <div className="flex items-center bg-slate-100 p-1 rounded-xl w-full md:w-auto">
            <button
              onClick={() => setContentType('all')}
              className={`flex-1 md:flex-none px-4 py-1.5 rounded-lg text-xs font-bold transition ${
                contentType === 'all' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              الكل ({poems.length + notes.length})
            </button>
            <button
              onClick={() => setContentType('poem')}
              className={`flex-1 md:flex-none px-4 py-1.5 rounded-lg text-xs font-bold transition flex items-center justify-center gap-1.5 ${
                contentType === 'poem' ? 'bg-amber-500 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              القصائد ({poems.length})
            </button>
            <button
              onClick={() => setContentType('note')}
              className={`flex-1 md:flex-none px-4 py-1.5 rounded-lg text-xs font-bold transition flex items-center justify-center gap-1.5 ${
                contentType === 'note' ? 'bg-sky-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <StickyNote className="w-3.5 h-3.5" />
              الملاحظات ({notes.length})
            </button>
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث بالاسم، المحتوى، أو العلامة..."
              className="w-full pr-9 pl-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-sky-500 focus:bg-white outline-none"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs"
              >
                ✕
              </button>
            )}
          </div>

          {/* Batch Mode Toggle */}
          <button
            onClick={() => setBatchMode(!batchMode)}
            className={`w-full md:w-auto px-4 py-2 rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 border ${
              batchMode
                ? 'bg-amber-50 border-amber-300 text-amber-800'
                : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
            }`}
          >
            <CheckSquare className="w-4 h-4" />
            {batchMode ? 'إلغاء التحديد الجماعي' : 'تحديد جماعي لتوسيم متعدد'}
          </button>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          <span className="text-xs font-bold text-slate-500 shrink-0 flex items-center gap-1 ml-1">
            <Folder className="w-3.5 h-3.5 text-slate-400" />
            الفئات:
          </span>
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-3 py-1 rounded-full text-xs font-bold transition shrink-0 border ${
              selectedCategory === 'all'
                ? 'bg-slate-800 text-white border-slate-800'
                : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
            }`}
          >
            كافة الفئات
          </button>
          {allCategories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded-full text-xs font-bold transition shrink-0 border ${
                selectedCategory === cat
                  ? 'bg-sky-600 text-white border-sky-600'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Tags Cloud Bar */}
        <div className="space-y-2 pt-1 border-t border-slate-100">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-600 flex items-center gap-1.5">
              <Tag className="w-4 h-4 text-sky-600" />
              علامات وتوسيم المحتوى النشطة:
            </span>
            
            {/* Quick Add Tag Form */}
            <form onSubmit={handleCreateNewTag} className="flex items-center gap-2">
              <input
                type="text"
                value={newTagInput}
                onChange={(e) => setNewTagInput(e.target.value)}
                placeholder="+ إضافة وسم جديد"
                className="px-3 py-1 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:ring-2 focus:ring-sky-500 outline-none w-36"
              />
              <button
                type="submit"
                disabled={!newTagInput.trim()}
                className="px-2.5 py-1 bg-sky-600 text-white text-xs font-bold rounded-lg hover:bg-sky-700 disabled:opacity-50 transition"
              >
                إضافة
              </button>
            </form>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <button
              onClick={() => setSelectedTag('all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 border ${
                selectedTag === 'all'
                  ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                  : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
              }`}
            >
              <span>جميع العلامات</span>
              <span className="bg-white/20 text-xs px-1.5 py-0.5 rounded-md">
                {allTagsList.reduce((acc, curr) => acc + curr.count, 0)}
              </span>
            </button>

            {allTagsList.map(({ tag, count }) => {
              const isSelected = selectedTag === tag;
              const isEditing = editingTag === tag;

              if (isEditing) {
                return (
                  <div key={tag} className="flex items-center gap-1 bg-sky-50 border border-sky-300 rounded-xl p-1">
                    <input
                      type="text"
                      value={renameTagInput}
                      onChange={(e) => setRenameTagInput(e.target.value)}
                      className="px-2 py-0.5 text-xs bg-white border border-sky-200 rounded-md outline-none w-24 font-bold"
                      autoFocus
                    />
                    <button
                      onClick={() => handleRenameTag(tag)}
                      className="text-emerald-600 hover:text-emerald-800 p-1"
                      title="حفظ"
                    >
                      <Check className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => setEditingTag(null)}
                      className="text-slate-400 hover:text-slate-600 p-1"
                    >
                      ✕
                    </button>
                  </div>
                );
              }

              return (
                <div
                  key={tag}
                  className={`group relative flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition border cursor-pointer ${
                    isSelected
                      ? 'bg-sky-600 text-white border-sky-600 shadow-xs ring-2 ring-sky-300'
                      : getTagColorClass(tag)
                  }`}
                >
                  <span onClick={() => setSelectedTag(tag)} className="flex items-center gap-1">
                    <span>#{tag}</span>
                    <span className={`text-[10px] px-1.5 py-0.2 rounded-md font-semibold ${
                      isSelected ? 'bg-white/20 text-white' : 'bg-black/10 text-slate-700'
                    }`}>
                      {count}
                    </span>
                  </span>

                  {/* Quick Edit/Delete Tag Actions */}
                  <div className="hidden group-hover:flex items-center gap-1 mr-1 border-r border-slate-300/50 pr-1">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setEditingTag(tag);
                        setRenameTagInput(tag);
                      }}
                      className="text-slate-500 hover:text-sky-700 p-0.5"
                      title="تعديل اسم العلامة"
                    >
                      <Edit3 className="w-3 h-3" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteTag(tag);
                      }}
                      className="text-rose-500 hover:text-rose-700 p-0.5"
                      title="حذف العلامة من كافة العناصر"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              );
            })}

            {allTagsList.length === 0 && (
              <p className="text-xs text-slate-400 italic py-1">
                لا توجد علامات مخصصة بعد. أضف علامة جديدة أو صنف القصائد والملاحظات بالوسوم!
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Batch Actions Bar */}
      {batchMode && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-amber-900 font-bold">
            <CheckSquare className="w-4 h-4 text-amber-600" />
            <span>
              تم تحديد {selectedPoemIds.length} قصيدة و {selectedNoteIds.length} ملاحظة
            </span>
          </div>

          <div className="flex items-center gap-2 w-full md:w-auto">
            <input
              type="text"
              value={batchTagInput}
              onChange={(e) => setBatchTagInput(e.target.value)}
              placeholder="اكتب اسم الوسم المراد إضافته للجماعي..."
              className="px-3 py-1.5 bg-white border border-amber-300 rounded-xl text-xs font-bold outline-none focus:ring-2 focus:ring-amber-500 flex-1 md:w-64"
            />
            <button
              onClick={handleApplyBatchTag}
              disabled={!batchTagInput.trim()}
              className="px-4 py-1.5 bg-amber-600 text-white font-bold text-xs rounded-xl hover:bg-amber-700 disabled:opacity-50 transition"
            >
              تطبيق الوسم
            </button>
          </div>
        </div>
      )}

      {/* Content Grid */}
      <div className="space-y-6">
        
        {/* Poems Section */}
        {contentType !== 'note' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-800 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-amber-600" />
                القصائد الأدبية ({filteredPoems.length})
              </h3>
            </div>

            {filteredPoems.length === 0 ? (
              <div className="bg-white rounded-2xl p-8 border border-dashed border-slate-200 text-center">
                <p className="text-sm text-slate-500">لا توجد قصائد تطابق خيارات التصفية الحالية.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredPoems.map(poem => {
                  const isSelected = selectedPoemIds.includes(poem.id);
                  return (
                    <div
                      key={poem.id}
                      className={`bg-white rounded-2xl p-5 border transition shadow-xs flex flex-col justify-between ${
                        isSelected ? 'border-amber-500 ring-2 ring-amber-200 bg-amber-50/20' : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="space-y-3">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-200">
                              {poem.category}
                            </span>
                            <h4 className="font-bold text-slate-900 text-base mt-1.5">
                              {poem.title}
                            </h4>
                          </div>

                          {batchMode && (
                            <input
                              type="checkbox"
                              checked={isSelected}
                              onChange={() => toggleSelectPoem(poem.id)}
                              className="w-4 h-4 accent-amber-600 cursor-pointer"
                            />
                          )}
                        </div>

                        {poem.description && (
                          <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                            {poem.description}
                          </p>
                        )}

                        {/* First verse preview */}
                        {poem.verses && poem.verses[0] && (
                          <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100 text-xs text-slate-700 text-center font-serif">
                            <span>{poem.verses[0].sadr}</span>
                            <span className="mx-2 text-amber-600 font-bold">...</span>
                            <span>{poem.verses[0].ajuz}</span>
                          </div>
                        )}

                        {/* Tags Badges */}
                        <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-100">
                          {poem.tags && poem.tags.length > 0 ? (
                            poem.tags.map(t => (
                              <span
                                key={t}
                                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[11px] font-bold bg-slate-100 text-slate-700 border border-slate-200"
                              >
                                #{t}
                                <button
                                  onClick={() => handleRemoveTagFromPoem(poem.id, t)}
                                  className="text-slate-400 hover:text-rose-600 text-[10px] mr-0.5"
                                  title="إزالة الوسم"
                                >
                                  ✕
                                </button>
                              </span>
                            ))
                          ) : (
                            <span className="text-[10px] text-slate-400 italic">لا توجد وسوم مخصصة</span>
                          )}
                        </div>
                      </div>

                      {/* Action Bar */}
                      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold">
                        <span className="text-slate-400 font-sans text-[11px]">
                          الشاعر: {poem.poet || 'غير محدد'}
                        </span>

                        {onNavigate && (
                          <button
                            onClick={() => onNavigate('diwan', undefined, poem.id)}
                            className="text-amber-600 hover:text-amber-800 flex items-center gap-1 cursor-pointer"
                          >
                            <span>فتح في الديوان</span>
                            <ArrowUpLeft className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Notes Section */}
        {contentType !== 'poem' && (
          <div className="space-y-3 pt-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-800 flex items-center gap-2">
                <StickyNote className="w-5 h-5 text-sky-600" />
                الملاحظات والخواطر ({filteredNotes.length})
              </h3>
            </div>

            {filteredNotes.length === 0 ? (
              <div className="bg-white rounded-2xl p-8 border border-dashed border-slate-200 text-center">
                <p className="text-sm text-slate-500">لا توجد ملاحظات تطابق خيارات التصفية الحالية.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredNotes.map(note => {
                  const isSelected = selectedNoteIds.includes(note.id);
                  return (
                    <div
                      key={note.id}
                      className={`rounded-2xl p-5 border transition shadow-xs flex flex-col justify-between ${
                        note.color || 'bg-sky-50 border-sky-200'
                      } ${isSelected ? 'ring-2 ring-sky-500' : ''}`}
                    >
                      <div className="space-y-3">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-white/70 text-slate-800 border border-slate-200/50">
                              {note.category}
                            </span>
                            <h4 className="font-bold text-slate-900 text-base mt-1.5">
                              {note.title}
                            </h4>
                          </div>

                          {batchMode && (
                            <input
                              type="checkbox"
                              checked={isSelected}
                              onChange={() => toggleSelectNote(note.id)}
                              className="w-4 h-4 accent-sky-600 cursor-pointer"
                            />
                          )}
                        </div>

                        <p className="text-xs text-slate-700 whitespace-pre-wrap line-clamp-3 leading-relaxed">
                          {note.content}
                        </p>

                        {/* Tags Badges */}
                        <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-900/10">
                          {note.tags && note.tags.length > 0 ? (
                            note.tags.map(t => (
                              <span
                                key={t}
                                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[11px] font-bold bg-white/80 text-slate-800 border border-slate-200/60"
                              >
                                #{t}
                                <button
                                  onClick={() => handleRemoveTagFromNote(note.id, t)}
                                  className="text-slate-400 hover:text-rose-600 text-[10px] mr-0.5"
                                  title="إزالة الوسم"
                                >
                                  ✕
                                </button>
                              </span>
                            ))
                          ) : (
                            <span className="text-[10px] text-slate-400 italic">لا توجد وسوم مخصصة</span>
                          )}
                        </div>
                      </div>

                      {/* Action Bar */}
                      <div className="mt-4 pt-3 border-t border-slate-900/10 flex items-center justify-between text-xs font-bold">
                        <span className="text-slate-500 text-[11px]">
                          {new Date(note.updatedAt).toLocaleDateString('ar-EG')}
                        </span>

                        {onNavigate && (
                          <button
                            onClick={() => onNavigate('planner', 'notes', note.id)}
                            className="text-sky-700 hover:text-sky-900 flex items-center gap-1 cursor-pointer"
                          >
                            <span>فتح الملاحظة</span>
                            <ArrowUpLeft className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

      </div>

    </div>
  );
}
