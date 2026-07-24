import React, { useState, useEffect } from 'react';
import { Task, Note } from '../types';
import { Plus, Trash2, CheckCircle2, Clock, Calendar, CheckSquare, Tag, Bookmark, Edit, Search, Palette, StickyNote as NoteIcon, Check, Copy, Download, Star, Lock, Unlock, Smile, Compass, Heart, Brain, Sparkles, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import CopyrightBadge from './CopyrightBadge';

export interface DiaryEntry {
  id: string;
  title: string;
  text: string;
  mood: string;
  date: string;
  isPrivate: boolean;
  revealPrivate?: boolean;
}

export interface LifeGoal {
  id: string;
  title: string;
  category: 'spiritual' | 'intellectual' | 'health' | 'financial' | 'personal';
  status: 'pending' | 'completed';
  createdAt: string;
}

interface DayPlannerProps {
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
  notes: Note[];
  setNotes: React.Dispatch<React.SetStateAction<Note[]>>;
  initialSubTab?: 'tasks' | 'notes' | 'day-hours' | 'diary';
  highlightedId?: string | null;
  setHighlightedId?: (id: string | null) => void;
  lang?: 'ar' | 'tr';
}

const NOTE_COLORS = [
  { name: 'رملي غامق 🌱', bg: 'bg-amber-50 border-amber-200', text: 'text-amber-900' },
  { name: 'نعناعي هادئ 🌿', bg: 'bg-emerald-50 border-emerald-200', text: 'text-emerald-900' },
  { name: 'وردي ناعم 🌸', bg: 'bg-rose-50 border-rose-200', text: 'text-rose-900' },
  { name: 'أرجواني دافئ 🍇', bg: 'bg-purple-50 border-purple-200', text: 'text-purple-900' },
  { name: 'بحري صافي 🌊', bg: 'bg-sky-50 border-sky-200', text: 'text-sky-900' },
];

const HOURLY_TEMPLATES = [
  { time: '05:00', label: 'الاستيقاظ وصلاة الفجر' },
  { time: '06:00', label: 'كتابة وأفكار الصباح (دندنة ديوانك)' },
  { time: '07:00', label: 'تجهيز الفطور وبدء اليوم' },
  { time: '08:00', label: 'مهام العمل الأساسية' },
  { time: '10:00', label: 'مراجعة الخطط والمطالعة' },
  { time: '12:00', label: 'راحة وتأمل وصلاة الظهر' },
  { time: '13:00', label: 'المرحلة الثانية للعمل والملفات' },
  { time: '15:00', label: 'صلاة العصر والرياضة/المشي' },
  { time: '17:00', label: 'قراءة وكتابة قصايد لتصفية الذهن' },
  { time: '19:00', label: 'صلاة المغرب وجلوس مع العائلة' },
  { time: '21:00', label: 'العشاء وتصفية مهام الغد' },
  { time: '22:30', label: 'الاستعداد للنوم وإطفاء الشاشات' },
];

export default function DayPlanner({ tasks, setTasks, notes, setNotes, initialSubTab, highlightedId, setHighlightedId, lang = 'ar' }: DayPlannerProps) {
  const [plannerTab, setPlannerTab] = useState<'tasks' | 'notes' | 'day-hours' | 'diary'>('tasks');

  // Diary State
  const [diaryEntries, setDiaryEntries] = useState<DiaryEntry[]>(() => {
    const saved = localStorage.getItem('diwan_and_sleep_diary_entries');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { }
    }
    return [
      {
        id: 'diary-1',
        title: 'بين شطرين وفكرة مباغتة',
        text: 'جلست أرقب الليل وسكون المنام يكتنف المحيط، فخطرت لي فكرة نظم قصيدة على بحر الطويل لتهدئة روع البدن. الكتابة لنفسي قبل النوم ملاذ حقيقي للسكينة والصفاء الروحي والتخلص من الأرق.',
        mood: '🌊 فيض إلهام',
        date: '2026-07-21',
        isPrivate: false
      },
      {
        id: 'diary-2',
        title: 'خلوة السحر والهدوء الجميل',
        text: 'أشعر بانسجام كبير الليلة. إن التخطيط لسوق الكتاب والتأمل الذاتي في هذا السجل اليومي يجعل حياتي أكثر توازناً ونظاماً.',
        mood: '🌙 سكينة',
        date: '2026-07-20',
        isPrivate: true
      }
    ];
  });

  // Life Goals State
  const [lifeGoals, setLifeGoals] = useState<LifeGoal[]>(() => {
    const saved = localStorage.getItem('diwan_and_sleep_life_goals');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { }
    }
    return [
      { id: 'goal-1', title: 'صلاة الفجر في وقتها مع تدبر الأذكار الأثرية', category: 'spiritual', status: 'pending', createdAt: '2026-07-15' },
      { id: 'goal-2', title: 'إتمام مراجعة وتعديل ديوان القصائد الأدبي عروضياً', category: 'intellectual', status: 'pending', createdAt: '2026-07-15' },
      { id: 'goal-3', title: 'الالتزام بدورة نوم صحية 7.5 ساعات يومياً دون منبهات صاخبة', category: 'health', status: 'completed', createdAt: '2026-07-16' },
      { id: 'goal-4', title: 'تنظيم وتنسيق مبيعات سوق الكتب الورقية والأدبية', category: 'financial', status: 'pending', createdAt: '2026-07-17' },
      { id: 'goal-5', title: 'الجلوس مع العائلة بنفوس مطمئنة وهادئة مرتين أسبوعياً', category: 'personal', status: 'completed', createdAt: '2026-07-18' }
    ];
  });

  // Save to LocalStorage
  useEffect(() => {
    localStorage.setItem('diwan_and_sleep_diary_entries', JSON.stringify(diaryEntries));
  }, [diaryEntries]);

  useEffect(() => {
    localStorage.setItem('diwan_and_sleep_life_goals', JSON.stringify(lifeGoals));
  }, [lifeGoals]);

  // Form states for diary and goals
  const [diaryTitle, setDiaryTitle] = useState('');
  const [diaryText, setDiaryText] = useState('');
  const [diaryMood, setDiaryMood] = useState('☀️ صفاء ونشاط');
  const [diaryIsPrivate, setDiaryIsPrivate] = useState(false);

  const [newGoalTitle, setNewGoalTitle] = useState('');
  const [newGoalCategory, setNewGoalCategory] = useState<'spiritual' | 'intellectual' | 'health' | 'financial' | 'personal'>('spiritual');

  // Helpers
  const handleAddDiary = (e: React.FormEvent) => {
    e.preventDefault();
    if (!diaryText.trim()) return;
    const newEntry: DiaryEntry = {
      id: 'diary-' + Math.random().toString(36).substring(2, 9),
      title: diaryTitle.trim() || 'بوح خاطري',
      text: diaryText,
      mood: diaryMood,
      date: new Date().toISOString().split('T')[0],
      isPrivate: diaryIsPrivate
    };
    setDiaryEntries([newEntry, ...diaryEntries]);
    setDiaryTitle('');
    setDiaryText('');
    setDiaryIsPrivate(false);
  };

  const handleDeleteDiary = (id: string) => {
    setDiaryEntries(diaryEntries.filter(entry => entry.id !== id));
  };

  const handleToggleDiaryPrivate = (id: string) => {
    setDiaryEntries(diaryEntries.map(entry => {
      if (entry.id === id) {
        return { ...entry, revealPrivate: !entry.revealPrivate };
      }
      return entry;
    }));
  };

  const handleAddLifeGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGoalTitle.trim()) return;
    const newGoal: LifeGoal = {
      id: 'goal-' + Math.random().toString(36).substring(2, 9),
      title: newGoalTitle.trim(),
      category: newGoalCategory,
      status: 'pending',
      createdAt: new Date().toISOString().split('T')[0]
    };
    setLifeGoals([...lifeGoals, newGoal]);
    setNewGoalTitle('');
  };

  const handleToggleLifeGoal = (id: string) => {
    setLifeGoals(lifeGoals.map(g => {
      if (g.id === id) {
        return { ...g, status: g.status === 'completed' ? 'pending' : 'completed' };
      }
      return g;
    }));
  };

  const handleDeleteLifeGoal = (id: string) => {
    setLifeGoals(lifeGoals.filter(g => g.id !== id));
  };

  // Synchronize dynamic tab selection from parent
  useEffect(() => {
    if (initialSubTab) {
      setPlannerTab(initialSubTab);
    }
  }, [initialSubTab]);

  // Handle dynamic element highlight scroll navigation
  useEffect(() => {
    if (highlightedId) {
      setTimeout(() => {
        const element = document.getElementById(plannerTab === 'tasks' ? `task-${highlightedId}` : `note-${highlightedId}`);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 200);
    }
  }, [highlightedId, plannerTab]);

  // Local state for hourly activities (saved in LocalStorage dynamically as a component state)
  const [hourlyActivities, setHourlyActivities] = useState<{ [time: string]: { label: string; done: boolean } }>(() => {
    const saved = localStorage.getItem('diwan_hourly_activities_log');
    if (saved) {
      try { return JSON.parse(saved); } catch(e) { }
    }
    // Default fallback
    const init: { [time: string]: { label: string; done: boolean } } = {};
    HOURLY_TEMPLATES.forEach(t => {
      init[t.time] = { label: t.label, done: false };
    });
    return init;
  });

  const saveHourlyActivities = (updated: typeof hourlyActivities) => {
    setHourlyActivities(updated);
    localStorage.setItem('diwan_hourly_activities_log', JSON.stringify(updated));
  };

  // Task form state
  const [taskTitle, setTaskTitle] = useState('');
  const [taskDesc, setTaskDesc] = useState('');
  const [taskPriority, setTaskPriority] = useState<Task['priority']>('important_not_urgent');
  const [taskCategory, setTaskCategory] = useState<'personal' | 'work' | 'poems' | 'other'>('personal');
  const [taskDate, setTaskDate] = useState(new Date().toISOString().split('T')[0]);
  const [taskTime, setTaskTime] = useState('09:00');

  // Notes form state
  const [noteTitle, setNoteTitle] = useState('');
  const [noteContent, setNoteContent] = useState('');
  const [noteCategory, setNoteCategory] = useState('خواطر عامة');
  const [noteColor, setNoteColor] = useState(NOTE_COLORS[0].bg);
  const [noteSearch, setNoteSearch] = useState('');
  const [noteTags, setNoteTags] = useState<string[]>([]);
  const [noteTagInput, setNoteTagInput] = useState('');
  const [selectedNoteTagFilter, setSelectedNoteTagFilter] = useState<string>('all');

  // Add Task
  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskTitle.trim()) return;

    const newTask: Task = {
      id: Math.random().toString(36).substring(2, 9),
      title: taskTitle,
      description: taskDesc,
      priority: taskPriority,
      status: 'todo',
      category: taskCategory,
      dueDate: taskDate,
      dueTime: taskTime
    };

    setTasks([newTask, ...tasks]);
    setTaskTitle('');
    setTaskDesc('');
  };

  // Toggle Task Status
  const handleToggleTask = (id: string) => {
    setTasks(tasks.map(t => {
      if (t.id === id) {
        const nextStatus = t.status === 'completed' ? 'todo' : 'completed';
        return { ...t, status: nextStatus };
      }
      return t;
    }));
  };

  // Delete Task
  const handleDeleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  // Add Note
  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteTitle.trim() && !noteContent.trim()) return;

    const newNote: Note = {
      id: Math.random().toString(36).substring(2, 9),
      title: noteTitle || 'ملاحظة دون عنوان',
      content: noteContent,
      category: noteCategory,
      tags: noteTags,
      color: noteColor,
      updatedAt: new Date().toISOString()
    };

    setNotes([newNote, ...notes]);
    setNoteTitle('');
    setNoteContent('');
    setNoteTags([]);
    setNoteTagInput('');
  };

  // Delete Note
  const handleDeleteNote = (id: string) => {
    if (confirm('هل ترغب في حذف هذه الملاحظة نهائياً؟')) {
      setNotes(notes.filter(n => n.id !== id));
    }
  };

  // Edit Hourly Activity Label
  const handleUpdateHourlyLabel = (time: string, text: string) => {
    const updated = { ...hourlyActivities, [time]: { ...hourlyActivities[time], label: text } };
    saveHourlyActivities(updated);
  };

  // Toggle Hourly Checked state
  const handleToggleHourlyDone = (time: string) => {
    const updated = { ...hourlyActivities, [time]: { ...hourlyActivities[time], done: !hourlyActivities[time].done } };
    saveHourlyActivities(updated);
  };

  // Clear hourly schedule
  const handleResetHourly = () => {
    if (confirm('هل ترغب في تصفير جدول المهام اليومية والبدء من جديد بالخطة النموذجية؟')) {
      const init: typeof hourlyActivities = {};
      HOURLY_TEMPLATES.forEach(t => {
        init[t.time] = { label: t.label, done: false };
      });
      saveHourlyActivities(init);
    }
  };

  // Filter notes
  const filteredNotes = notes.filter(n => {
    const matchesSearch = n.title.toLowerCase().includes(noteSearch.toLowerCase()) || 
      n.content.toLowerCase().includes(noteSearch.toLowerCase()) ||
      n.category.toLowerCase().includes(noteSearch.toLowerCase()) ||
      (n.tags && n.tags.some(t => t.toLowerCase().includes(noteSearch.toLowerCase())));

    const matchesTag = selectedNoteTagFilter === 'all' || (n.tags && n.tags.includes(selectedNoteTagFilter));

    return matchesSearch && matchesTag;
  });

  const [showPlannerGuide, setShowPlannerGuide] = useState(false);

  return (
    <div id="day-planner-root" className="space-y-6">
      
      {/* Dedicated Page Banner for Day Planner & Notes */}
      <div className="bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-900 border border-emerald-900/50 rounded-2xl p-5 shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2.5 py-0.5 rounded-full font-bold">
              {lang === 'ar' ? 'منظم الوقت والأولويات اليومية' : 'Günlük Planlayıcı & Notlar'}
            </span>
            <span className="text-xs text-slate-400 font-mono">مصفوفة أيزنهاور + الخواطر الملونة</span>
          </div>
          <h2 className="text-lg md:text-xl font-bold font-serif text-slate-100 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-emerald-400" />
            {lang === 'ar' ? 'المخطط اليومي والملاحظات ومسجل الساعات' : 'Günlük Planlayıcı, Saat Takibi ve Fikir Ajandası'}
          </h2>
          <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
            {lang === 'ar' 
              ? 'واجهة مخصصة لتنظيم المهام بحسب الأولوية (مهم/عاجل)، تسجيل ساعات اليوم الـ 24، وتدوين الخواطر والملاحظات الملهمة.'
              : 'Görevlerinizi önem ve aciliyet derecesine göre gruplayın, saatlik aktivitelerinizi ve notlarınızı yönetin.'}
          </p>
        </div>

        <button
          onClick={() => setShowPlannerGuide(!showPlannerGuide)}
          className="px-3.5 py-2 bg-emerald-900/50 hover:bg-emerald-900 border border-emerald-700/50 text-emerald-200 rounded-xl text-xs font-bold transition flex items-center gap-2 cursor-pointer shrink-0"
        >
          <Info className="w-4 h-4 text-emerald-400" />
          <span>{showPlannerGuide ? (lang === 'ar' ? 'إغلاق الشروحات' : 'Kılavuzu Kapat') : (lang === 'ar' ? 'شروحات ونماذج التنظيم 💡' : 'Planlama Kılavuzu 💡')}</span>
        </button>
      </div>

      {/* Explanatory Guide Card */}
      {showPlannerGuide && (
        <div className="bg-emerald-950/40 border border-emerald-800/60 rounded-2xl p-5 text-slate-200 space-y-3 shadow-md text-xs">
          <div className="flex items-center justify-between font-bold border-b border-emerald-800/40 pb-2">
            <span className="text-emerald-300 font-serif text-sm flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              تسهيلات وخطوات تنظيم اليوم والخواطر:
            </span>
            <span className="text-[10px] bg-emerald-900/80 px-2 py-0.5 rounded text-emerald-300 font-mono">Planner Guide</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="bg-slate-900/60 p-3 rounded-xl border border-emerald-900/40 space-y-1">
              <span className="font-bold text-emerald-400 block font-serif">1. جدول المهام وأولويات العمل</span>
              <p className="text-slate-300 leading-normal text-[11px]">
                حدد أولوية المهمة (عالية، متوسطة، منخفضة)، واختبر تصفية "مكتملة" أو "قيد التنفيذ" مع خيار تحديد تاريخ الإنجاز.
              </p>
            </div>
            <div className="bg-slate-900/60 p-3 rounded-xl border border-emerald-900/40 space-y-1">
              <span className="font-bold text-amber-400 block font-serif">2. سجل الساعات اليومية (24h Log)</span>
              <p className="text-slate-300 leading-normal text-[11px]">
                سجل النشاط الفعلي لكل ساعة في يومك (قراءة، كتابة، اجتماع، نوم) لمتابعة استهلاك الوقت بدقة متناهية.
              </p>
            </div>
            <div className="bg-slate-900/60 p-3 rounded-xl border border-emerald-900/40 space-y-1">
              <span className="font-bold text-sky-400 block font-serif">3. دفتر الخواطر والوسوم الملونة</span>
              <p className="text-slate-300 leading-normal text-[11px]">
                دون أفكارك المفاجئة، اختر لوناً مهدئاً كالأصفر أو الأزرق السماوي، وأضف وسوماً مثل #أفكار_جديدة لسهولة البحث.
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      
      {/* Sidebar selection tabs (3 columns) */}
      <div className="lg:col-span-3 bg-white rounded-2xl border border-slate-200 p-4 flex flex-col gap-4 h-fit">
        <h3 className="font-bold text-slate-800 text-sm pb-2.5 border-b border-slate-100 flex items-center gap-2">
          <Clock className="w-5 h-5 text-sky-500" />
          البوصلة والمنظم اليومي
        </h3>

        <div className="flex flex-col gap-1 text-sm font-bold font-sans">
          <button
            onClick={() => setPlannerTab('tasks')}
            className={`w-full text-right px-3.5 py-2.5 rounded-xl transition flex justify-between items-center cursor-pointer ${
              plannerTab === 'tasks' 
                ? 'bg-sky-600 text-white shadow-xs' 
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <span>جدول المهام اليومية</span>
            <span className={`text-[10px] px-2 py-0.5 rounded-full ${plannerTab === 'tasks' ? 'bg-sky-700 text-white' : 'bg-slate-100 text-slate-500'}`}>
              {tasks.filter(t => t.status !== 'completed').length} نشطة
            </span>
          </button>

          <button
            onClick={() => setPlannerTab('day-hours')}
            className={`w-full text-right px-3.5 py-2.5 rounded-xl transition flex justify-between items-center cursor-pointer ${
              plannerTab === 'day-hours' 
                ? 'bg-sky-600 text-white shadow-xs' 
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <span>تنظيم اليوم بالساعات</span>
            <span className={`text-[10px] px-2 py-0.5 rounded-full ${plannerTab === 'day-hours' ? 'bg-sky-700 text-white' : 'bg-slate-100 text-slate-500'}`}>
              {(Object.values(hourlyActivities) as Array<{ label: string; done: boolean }>).filter(v => v.done).length}/{Object.keys(hourlyActivities).length} منجز
            </span>
          </button>

          <button
            onClick={() => setPlannerTab('notes')}
            className={`w-full text-right px-3.5 py-2.5 rounded-xl transition flex justify-between items-center cursor-pointer ${
              plannerTab === 'notes' 
                ? 'bg-sky-600 text-white shadow-xs' 
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <span>مفكرة الخواطر واليوميات</span>
            <span className={`text-[10px] px-2 py-0.5 rounded-full ${plannerTab === 'notes' ? 'bg-sky-700 text-white' : 'bg-slate-100 text-slate-550'}`}>
              {notes.length}
            </span>
          </button>

          <button
            onClick={() => setPlannerTab('diary')}
            className={`w-full text-right px-3.5 py-2.5 rounded-xl transition flex justify-between items-center cursor-pointer ${
              plannerTab === 'diary' 
                ? 'bg-amber-600 text-white shadow-xs' 
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-pulse shrink-0" />
              <span>أكتب لنفسي (ملاذي الخاص)</span>
            </span>
            <span className={`text-[10px] px-2 py-0.5 rounded-full ${plannerTab === 'diary' ? 'bg-amber-700 text-white' : 'bg-amber-100 text-amber-600'}`}>
              {diaryEntries.length}
            </span>
          </button>
        </div>

        <div className="p-3.5 bg-sky-50/20 border border-sky-100 rounded-xl mt-4">
          <h4 className="text-xs font-bold text-sky-900 mb-1 flex items-center gap-1">
            <Star className="w-3.5 h-3.5 text-sky-500 fill-sky-200" />
            حكمة الترتيب واليوم الحكيم
          </h4>
          <p className="text-[10.5px] text-slate-600 leading-relaxed font-serif">
            "من مأثور الحكماء أن تنظيم الوقت يطلق العنان للبيان، وبقدر تدبيرك ليومك ينبسط ديوانك للخواطر والقوافي العذبة."
          </p>
        </div>
      </div>

      {/* Main Workspace (9 columns) */}
      <div className="lg:col-span-9">
        
        {/* 1. Tasks Management tab */}
        {plannerTab === 'tasks' && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            
            {/* Form Column */}
            <div className="md:col-span-5 bg-white border border-stone-200 rounded-2xl shadow-sm p-5 self-start">
              <h4 className="font-bold text-stone-800 text-sm mb-3 pb-2 border-b border-stone-100">إضافة مهمة جديدة</h4>
              <form onSubmit={handleAddTask} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-stone-500 mb-1">عنوان المهمة *</label>
                  <input
                    type="text"
                    required
                    value={taskTitle}
                    onChange={(e) => setTaskTitle(e.target.value)}
                    placeholder="مثال: مراجعة دندنة أبيات المعلقة"
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-lg text-xs focus:outline-none focus:border-amber-500 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-500 mb-1">وصف أو تفاصيل إضافية</label>
                  <textarea
                    value={taskDesc}
                    onChange={(e) => setTaskDesc(e.target.value)}
                    placeholder="تفاصيل تساعد على الإنجاز السريع..."
                    rows={2}
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-lg text-xs focus:outline-none focus:border-amber-500 focus:bg-white"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-stone-500 mb-1">المستوى والأهمية المهنية</label>
                    <select
                      value={taskPriority}
                      onChange={(e: any) => setTaskPriority(e.target.value)}
                      className="w-full px-2.5 py-1.5 bg-stone-50 border border-stone-200 rounded-lg text-xs focus:outline-none focus:border-amber-500 focus:bg-white font-bold text-stone-700"
                    >
                      <option value="urgent_fast">واجب وبسرعة ⚡</option>
                      <option value="urgent_slow">واجب وبطيء 🐢</option>
                      <option value="important_urgent">مهم عاجل 🚨</option>
                      <option value="important_not_urgent">مهم غير عاجل 📅</option>
                      <option value="urgent_important">عاجل مهم 🔥</option>
                      <option value="urgent_not_important">عاجل غير مهم 📣</option>
                      <option value="high">عالية / قصوى 🔴</option>
                      <option value="medium">متوسطة الأهمية 🟡</option>
                      <option value="low">عادية / لاحقاً 🟢</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-500 mb-1">تصنيف المهمة</label>
                    <select
                      value={taskCategory}
                      onChange={(e: any) => setTaskCategory(e.target.value)}
                      className="w-full px-2.5 py-1.5 bg-stone-50 border border-stone-200 rounded-lg text-xs focus:outline-none focus:border-amber-500 focus:bg-white"
                    >
                      <option value="personal">خاص وشخصي</option>
                      <option value="work">العمل والمسؤوليات</option>
                      <option value="poems">ديوان الشعر والأبيات</option>
                      <option value="other">أعمال أخرى</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-stone-500 mb-1">تاريخ الاستحقاق</label>
                    <input
                      type="date"
                      value={taskDate}
                      onChange={(e) => setTaskDate(e.target.value)}
                      className="w-full px-2.5 py-1.5 bg-stone-50 border border-stone-200 rounded-lg text-xs focus:outline-none focus:border-amber-500 focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-500 mb-1">وقت التنفيذ</label>
                    <input
                      type="time"
                      value={taskTime}
                      onChange={(e) => setTaskTime(e.target.value)}
                      className="w-full px-2.5 py-1.5 bg-stone-50 border border-stone-200 rounded-lg text-xs focus:outline-none focus:border-amber-500 focus:bg-white"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-2 bg-amber-700 hover:bg-amber-800 text-white rounded-lg text-xs font-bold shadow-sm transition cursor-pointer"
                >
                  حفظ المهمة في الجدول
                </button>
              </form>
            </div>

            {/* List Column */}
            <div className="md:col-span-7 bg-white border border-stone-200 rounded-2xl shadow-sm p-5 flex flex-col justify-between min-h-[480px]">
              <div>
                <h4 className="font-bold text-stone-850 text-sm mb-3 pb-2 border-b border-stone-100 flex items-center justify-between">
                  <span>قائمة المهام وحالتها</span>
                  <span className="text-xs text-stone-400 font-medium">مرتبة حسب الأهمية القصوى</span>
                </h4>

                <div className="space-y-2.5 max-h-[400px] overflow-y-auto pr-1">
                  {tasks.length === 0 ? (
                    <div className="text-center py-16 text-stone-400 text-xs">
                      <CheckSquare className="w-10 h-10 mx-auto opacity-20 mb-2" />
                      لا توجد مهام مسجلة حتى الآن.
                    </div>
                  ) : (
                    // Sort tasks: custom scores first, then status (active first)
                    [...tasks]
                      .sort((a,b) => {
                        const score: { [key: string]: number } = {
                          urgent_fast: 10,
                          urgent_important: 9,
                          important_urgent: 8,
                          urgent_slow: 7,
                          important_not_urgent: 6,
                          urgent_not_important: 5,
                          high: 4,
                          medium: 3,
                          low: 2,
                        };
                        const scoreA = score[a.priority] || 1;
                        const scoreB = score[b.priority] || 1;
                        return scoreB - scoreA;
                      })
                      .sort((a, b) => (a.status === 'completed' ? 1 : -1))
                      .map(task => (
                        <div 
                          key={task.id} 
                          id={`task-${task.id}`}
                          className={`p-3 rounded-xl border flex items-start gap-3 transition-all ${
                            highlightedId === task.id
                              ? 'bg-amber-100 border-amber-400 ring-2 ring-amber-250'
                              : task.status === 'completed' 
                              ? 'bg-stone-50/70 border-stone-150 opacity-60' 
                              : 'bg-white border-stone-200 hover:border-amber-350 hover:border-amber-300'
                          }`}
                        >
                          <button
                            onClick={() => handleToggleTask(task.id)}
                            className="p-0.5 rounded-full text-stone-400 hover:text-amber-700 transition-colors mt-0.5"
                          >
                            <CheckCircle2 className={`w-5 h-5 ${task.status === 'completed' ? 'text-emerald-600 fill-emerald-50' : 'text-stone-300'}`} />
                          </button>

                          <div className="flex-1 text-right">
                            <h5 className={`text-xs font-bold text-stone-800 ${task.status === 'completed' ? 'line-through text-stone-450' : ''}`}>
                              {task.title}
                            </h5>
                            {task.description && (
                              <p className="text-[11px] text-stone-450 mt-1">{task.description}</p>
                            )}

                            {/* Tags meta info */}
                            <div className="flex flex-wrap gap-1.5 mt-2 text-[10px] font-bold">
                              {task.priority === 'urgent_fast' && (
                                <span className="bg-rose-50 text-rose-800 border border-rose-200 px-2 py-0.2 rounded-md">واجب وبسرعة ⚡</span>
                              )}
                              {task.priority === 'urgent_slow' && (
                                <span className="bg-orange-50 text-orange-800 border border-orange-200 px-2 py-0.2 rounded-md">واجب وبطيء 🐢</span>
                              )}
                              {task.priority === 'important_urgent' && (
                                <span className="bg-red-55 bg-rose-50 text-rose-700 border border-rose-200 px-2 py-0.2 rounded-md">مهم وعاجل 🚨</span>
                              )}
                              {task.priority === 'important_not_urgent' && (
                                <span className="bg-sky-50 text-sky-800 border border-sky-150 px-2 py-0.2 rounded-md">مهم وغير عاجل 📅</span>
                              )}
                              {task.priority === 'urgent_important' && (
                                <span className="bg-red-50 text-red-700 border border-red-200 px-2 py-0.2 rounded-md">عاجل ومهم 🔥</span>
                              )}
                              {task.priority === 'urgent_not_important' && (
                                <span className="bg-amber-50 text-amber-800 border border-amber-200 px-2 py-0.2 rounded-md">عاجل وغير مهم 📣</span>
                              )}
                              {task.priority === 'high' && (
                                <span className="bg-red-50 text-red-700 border border-red-200 px-2 py-0.2 rounded-md">عاجل جداً 🔥</span>
                              )}
                              {task.priority === 'medium' && (
                                <span className="bg-amber-50 text-amber-800 border border-amber-200 px-2 py-0.2 rounded-md">أهمية متوسطة</span>
                              )}
                              {task.priority === 'low' && (
                                <span className="bg-emerald-50 text-emerald-800 border border-emerald-100 px-2 py-0.2 rounded-md">عادية / لاحقاً</span>
                              )}

                              <span className="bg-stone-100 text-stone-605 px-2 py-0.2 rounded-md">
                                {task.category === 'poems' ? '📖 ديوان الشعر' : task.category === 'work' ? '💼 العمل' : '👥 شخصي'}
                              </span>

                              {(task.dueDate || task.dueTime) && (
                                <span className="text-stone-400 flex items-center gap-0.5 ml-auto font-mono">
                                  <Clock className="w-3 h-3" />
                                  {task.dueDate} {task.dueTime ? `@ ${task.dueTime}` : ''}
                                </span>
                              )}
                            </div>
                          </div>

                          <button
                            onClick={() => handleDeleteTask(task.id)}
                            className="p-1 text-stone-400 hover:text-red-500 rounded hover:bg-stone-50 transition"
                            title="حذف هذه المهمة"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))
                  )}
                </div>
              </div>

              {/* Progress counter */}
              <div className="mt-4 pt-3 border-t border-stone-100 text-xs text-stone-500 flex justify-between items-center bg-stone-50 px-3 py-2 rounded-xl">
                <span>تكتمل المهام وتصفى القلوب!</span>
                <span className="font-bold text-stone-800">
                  تم إنجاز {tasks.filter(t => t.status === 'completed').length} من أصل {tasks.length} مهام مضافة
                </span>
              </div>
            </div>

          </div>
        )}

        {/* 2. Daily Hourly Timeline scheduler tab */}
        {plannerTab === 'day-hours' && (
          <div className="bg-white border border-stone-200 rounded-2xl shadow-sm p-5 md:p-6">
            <div className="flex justify-between items-center mb-4 pb-2 border-b border-stone-100">
              <div>
                <h4 className="font-bold text-stone-800 text-sm">مخطط الساعات والتدبير الميقاتي لليوم</h4>
                <p className="text-xs text-stone-400 mt-0.5">اكتب ودير خطتك لليوم ساعة بساعة بمرونة تامة للوصول إلى أعلى إنتاجية.</p>
              </div>
              <button
                type="button"
                onClick={handleResetHourly}
                className="px-3 py-1.5 border border-stone-200 hover:bg-stone-50 hover:border-amber-400 text-stone-700 text-xs font-bold rounded-lg transition"
              >
                إعادة ضبط الخطة الافتراضية
              </button>
            </div>

            <div className="divide-y divide-slate-100 max-h-[550px] overflow-y-auto pr-2">
              {(Object.entries(hourlyActivities) as [string, { label: string; done: boolean }][])
                .sort((a,b) => a[0].localeCompare(b[0]))
                .map(([time, val]) => (
                  <div key={time} className={`py-4 flex gap-4 items-center transition ${val.done ? 'bg-slate-50/40 opacity-70' : ''}`}>
                    
                    {/* Time badge */}
                    <div className="w-16 md:w-20 font-mono text-center shrink-0">
                      <span className="text-xs font-black bg-slate-100 text-slate-700 px-2.5 py-1 rounded-lg border border-slate-200 shadow-xs tracking-wider">
                        {time}
                      </span>
                    </div>

                    {/* Accomplish checkbox toggle */}
                    <button
                      onClick={() => handleToggleHourlyDone(time)}
                      className={`p-1 rounded-md transition cursor-pointer ${val.done ? 'text-emerald-700 hover:text-emerald-800' : 'text-slate-300 hover:text-slate-500'}`}
                      title={val.done ? "تراجع" : "اكتمل"}
                    >
                      <CheckCircle2 className={`w-5.5 h-5.5 ${val.done ? 'fill-emerald-50 text-emerald-600' : ''}`} />
                    </button>

                    {/* Inline Content Edit input value */}
                    <div className="flex-1">
                      <input
                        type="text"
                        value={val.label}
                        onChange={(e) => handleUpdateHourlyLabel(time, e.target.value)}
                        placeholder="ماذا يشتمل هذا الوقت من مهام؟"
                        className={`w-full py-1 px-2.5 bg-transparent border-b border-transparent hover:border-slate-200 focus:border-sky-500 focus:bg-sky-50/5 text-xs font-sans text-slate-800 focus:outline-none transition ${val.done ? 'line-through text-slate-400' : 'font-semibold'}`}
                      />
                    </div>

                    {/* Quick suggestion hint picker */}
                    <div className="hidden md:block">
                      <select
                        onChange={(e) => handleUpdateHourlyLabel(time, e.target.value)}
                        value=""
                        className="text-[10px] bg-stone-50 border border-stone-200 rounded px-1.5 py-0.5 text-stone-550 focus:outline-none hover:bg-stone-100 transition"
                      >
                        <option value="" disabled>اقتراحات 💡</option>
                        <option value="قراءة ومطالعة ومكث على الكتب والمخطوطات 📖">مطالعة شعرية</option>
                        <option value="استحضار فكرة لقصيدة جديدة والتدوين في الديوان 🖊️">دندنة جديدة</option>
                        <option value="جلسة هادئة لتأمل النفس وصياغة أفكار الأمس 🕯️">تأمل هادئ</option>
                        <option value="إدارة واستيراد ملفات العمل ومتابعة الرسائل 💻">فرز ملفات</option>
                        <option value="نوم عميق ومريح واستعداد للمنام السلس 🌒">الذهاب للنوم</option>
                      </select>
                    </div>

                  </div>
                ))}
            </div>
            
            <div className="mt-5 text-[11px] text-stone-400 border-t border-stone-100 pt-3 flex justify-between items-center">
              <span>جميع إدخالات خطتك بالساعات يتم حفظها تلقائيّاً في متصفحك بشكل فوري وآمن.</span>
              <span className="font-bold underline text-stone-500">منظم موازنة اليوميات</span>
            </div>
          </div>
        )}

        {/* 3. Color coded Notes and Diaries tab */}
        {plannerTab === 'notes' && (
          <div className="space-y-6">
            
            {/* Form */}
            <div className="bg-white border border-stone-200 rounded-2xl shadow-sm p-5 md:p-6">
              <h4 className="font-bold text-stone-800 text-sm mb-3">تدوين خاطرة أو تدوينة رشيقة</h4>
              <form onSubmit={handleAddNote} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-stone-500 mb-1">عنوان الملاحظة/الخاطرة</label>
                    <input
                      type="text"
                      value={noteTitle}
                      onChange={(e) => setNoteTitle(e.target.value)}
                      placeholder="عنوان يعبر عن مضمون الفكرة..."
                      className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-lg text-xs focus:outline-none focus:border-amber-500 focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-500 mb-1">التبويب</label>
                    <input
                      type="text"
                      value={noteCategory}
                      onChange={(e) => setNoteCategory(e.target.value)}
                      placeholder="مثال: مسودة قصيدة، يوميات، أفكار الصباح"
                      className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-lg text-xs focus:outline-none focus:border-amber-500 focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-500 mb-1">محتوى تفاصيل الخاطرة / التدوين المسود *</label>
                  <textarea
                    required
                    value={noteContent}
                    onChange={(e) => setNoteContent(e.target.value)}
                    placeholder="ابدأ بالكتابة هنا بطلاقة تامة، يمكنك صياغة أبيات كمسودة، أو حفظ أفكار ليلتك..."
                    rows={4}
                    className="w-full px-3 py-2.5 bg-stone-50 border border-stone-200 rounded-lg text-xs focus:outline-none focus:border-amber-500 focus:bg-white leading-relaxed font-serif"
                  />
                </div>

                {/* Note Tags Field */}
                <div>
                  <label className="block text-xs font-bold text-stone-500 mb-1 flex justify-between items-center">
                    <span>الوسوم والعلامات (ملاحظات)</span>
                    <span className="text-[10px] text-stone-400 font-normal">اضغط Enter أو اختر</span>
                  </label>
                  <div className="flex flex-wrap items-center gap-1.5 p-2 bg-stone-50 border border-stone-200 rounded-lg min-h-[38px]">
                    {noteTags.map((t, idx) => (
                      <span key={idx} className="inline-flex items-center gap-1 bg-amber-100 text-amber-900 border border-amber-200 px-2 py-0.5 rounded-full text-xs font-bold">
                        #{t}
                        <button type="button" onClick={() => setNoteTags(noteTags.filter((_, i) => i !== idx))} className="text-amber-700 hover:text-rose-600 mr-0.5">✕</button>
                      </span>
                    ))}
                    <input
                      type="text"
                      value={noteTagInput}
                      onChange={(e) => setNoteTagInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ',') {
                          e.preventDefault();
                          const clean = noteTagInput.trim().replace(/^#/, '');
                          if (clean && !noteTags.includes(clean)) {
                            setNoteTags([...noteTags, clean]);
                            setNoteTagInput('');
                          }
                        }
                      }}
                      placeholder={noteTags.length === 0 ? "اضف وسم (مثال: أفكار، إلهام، مهم)" : "إضافة وسم..."}
                      className="flex-1 bg-transparent border-none text-xs outline-none min-w-[120px]"
                    />
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
                  {/* Select Theme Color */}
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-stone-500 font-bold">لون خلفية كارت الخاطرة:</span>
                    <div className="flex gap-1.5">
                      {NOTE_COLORS.map(col => (
                        <button
                          type="button"
                          key={col.bg}
                          onClick={() => setNoteColor(col.bg)}
                          className={`w-6 h-6 rounded-full border transition-transform ${col.bg} ${noteColor === col.bg ? 'scale-125 border-amber-550 ring-2 ring-amber-200' : 'border-stone-300'}`}
                          title={col.name}
                        />
                      ))}
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="px-4 py-2 bg-amber-700 hover:bg-amber-800 text-white text-xs font-bold rounded-lg transition shadow-sm cursor-pointer"
                  >
                    حفظ الخاطرة لليوميات
                  </button>
                </div>
              </form>
            </div>

            {/* List and Search */}
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                <h4 className="font-bold text-stone-800 text-sm">مستودع الملاحظات واليوميات السابقة</h4>
                
                {/* Search notes */}
                <div className="relative w-full sm:w-64">
                  <input
                    type="text"
                    placeholder="ابحث في فكر أو يومية..."
                    value={noteSearch}
                    onChange={(e) => setNoteSearch(e.target.value)}
                    className="w-full pl-8 pr-3 py-1.5 bg-white border border-stone-200 rounded-lg text-xs focus:outline-none focus:border-amber-500 focus:bg-white"
                  />
                  <Search className="w-3.5 h-3.5 text-stone-400 absolute left-2.5 top-2.25" />
                </div>
              </div>

              {/* Note Tags Filter Bar */}
              {(() => {
                const allNoteTags = Array.from(new Set(notes.flatMap(n => n.tags || [])));
                if (allNoteTags.length === 0) return null;
                return (
                  <div className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-4 text-xs">
                    <span className="text-stone-400 font-bold shrink-0">تصفية الوسوم:</span>
                    <button
                      onClick={() => setSelectedNoteTagFilter('all')}
                      className={`px-2.5 py-0.5 rounded-full font-bold transition border ${
                        selectedNoteTagFilter === 'all'
                          ? 'bg-amber-800 text-white border-amber-800'
                          : 'bg-white text-stone-600 border-stone-200 hover:bg-stone-50'
                      }`}
                    >
                      الكل
                    </button>
                    {allNoteTags.map(tag => (
                      <button
                        key={tag}
                        onClick={() => setSelectedNoteTagFilter(tag)}
                        className={`px-2.5 py-0.5 rounded-full font-bold transition border ${
                          selectedNoteTagFilter === tag
                            ? 'bg-amber-600 text-white border-amber-600'
                            : 'bg-amber-50 text-amber-900 border-amber-200 hover:bg-amber-100'
                        }`}
                      >
                        #{tag}
                      </button>
                    ))}
                  </div>
                );
              })()}

              {filteredNotes.length === 0 ? (
                <div className="bg-white border border-stone-200 rounded-2xl py-12 text-center text-stone-400 text-xs shadow-sm">
                  لا توجد خواطر مطابقة للبحث أو الملاحظة مضافة بعد.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredNotes.map(note => (
                    <div 
                      key={note.id} 
                      id={`note-${note.id}`}
                      className={`p-5 rounded-2xl border flex flex-col justify-between shadow-xs transition-all hover:scale-[1.01] ${
                        highlightedId === note.id
                          ? 'border-amber-400 bg-amber-100 ring-2 ring-amber-250 text-amber-950'
                          : note.color
                      }`}
                    >
                      <div>
                        {/* Note header metadata */}
                        <div className="flex justify-between items-start mb-2.5">
                          <span className="text-[10px] bg-stone-900/5 text-stone-700 px-2 py-0.5 rounded-full font-bold">
                            #{note.category}
                          </span>
                          <span className="text-[10px] text-stone-500 font-mono">
                            {new Date(note.updatedAt).toLocaleDateString('ar-EG')}
                          </span>
                        </div>

                        <h5 className="font-bold text-sm text-stone-900 pb-1.5 border-b border-black/5 mb-3 leading-relaxed">
                          {note.title}
                        </h5>

                        <p className="text-xs text-stone-800 whitespace-pre-wrap leading-relaxed font-serif">
                          {note.content}
                        </p>

                        {/* Note Tag Badges */}
                        {note.tags && note.tags.length > 0 && (
                          <div className="flex flex-wrap gap-1 mt-3 pt-2 border-t border-black/5">
                            {note.tags.map(t => (
                              <span key={t} className="text-[9px] bg-amber-200/60 text-amber-900 border border-amber-300/60 px-1.5 py-0.2 rounded font-bold">
                                #{t}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Footer Actions */}
                      <div className="mt-5 pt-3 border-t border-black/5 flex justify-end gap-2 text-xs font-bold text-stone-600">
                        {/* Copy button */}
                        <button
                          onClick={() => {
                            navigator.clipboard.writeText(`${note.title}\n----------------\n${note.content}`);
                            alert('تم نسخ محتوى الخاطرة إلى الحافظة بنجاح!');
                          }}
                          className="p-1 hover:bg-black/5 rounded text-stone-600"
                          title="نسخ النص"
                        >
                          <Copy className="w-3.5 h-3.5" />
                        </button>

                        {/* Download button */}
                        <button
                          onClick={() => {
                            const blob = new Blob([`${note.title}\n\n${note.content}`], { type: 'text/plain;charset=utf-8' });
                            const url = URL.createObjectURL(blob);
                            const link = document.createElement('a');
                            link.href = url;
                            link.download = `${note.title || 'khatera'}.txt`;
                            link.click();
                            URL.revokeObjectURL(url);
                          }}
                          className="p-1 hover:bg-black/5 rounded text-stone-600"
                          title="تحميل كملف نصي"
                        >
                          <Download className="w-3.5 h-3.5" />
                        </button>

                        <button
                          onClick={() => handleDeleteNote(note.id)}
                          className="p-1 hover:bg-red-50 text-red-650 rounded"
                          title="حذف الخاطرة"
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
        )}

        {/* 4. Complete Sanctuary & Life Goals Organizer tab */}
        {plannerTab === 'diary' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" dir="rtl">
            
            {/* Left Column: Intimate Writing Sanctuary */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Write Something for Myself Form */}
              <div className="bg-gradient-to-br from-amber-50/60 to-orange-50/20 border border-amber-200 rounded-2xl shadow-xs p-5 md:p-6">
                <div className="flex justify-between items-center mb-3 pb-2 border-b border-amber-200/50">
                  <h4 className="font-serif font-black text-stone-900 text-sm flex items-center gap-2">
                    <Edit className="w-4 h-4 text-amber-600" />
                    <span>أكتب لنفسي.. زاوية البوح الذاتي والملاذ السري</span>
                  </h4>
                  <span className="text-[10px] text-amber-800 bg-amber-100 px-2 py-0.5 rounded-full font-bold">زاوية الخصوصية الكاملة 🔒</span>
                </div>

                <form onSubmit={handleAddDiary} className="space-y-4">
                  <div>
                    <label className="block text-[11px] font-bold text-stone-600 mb-1">مفتاح/عنوان للبوح (اختياري):</label>
                    <input
                      type="text"
                      value={diaryTitle}
                      onChange={(e) => setDiaryTitle(e.target.value)}
                      placeholder="مثال: حديث منتصف الليل، سكينة الفجر، إلهام عابر..."
                      className="w-full px-3 py-2 bg-white/80 border border-amber-200 rounded-xl text-xs focus:outline-none focus:border-amber-500 focus:bg-white placeholder:text-stone-400 font-medium"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-stone-600 mb-1">ماذا يدور بخلدي وبدني الآن؟ *</label>
                    <textarea
                      required
                      value={diaryText}
                      onChange={(e) => setDiaryText(e.target.value)}
                      placeholder="تحدث بصدق تام لنفسك.. مذكراتك، شكواك، مشاعرك، خططك التي ترغب في إبقائها سريّة ومحمية من عيون الآخرين..."
                      rows={5}
                      className="w-full px-3 py-2.5 bg-white/80 border border-amber-200 rounded-xl text-xs focus:outline-none focus:border-amber-500 focus:bg-white leading-relaxed font-serif"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Mood Selector */}
                    <div>
                      <label className="block text-[11px] font-bold text-stone-600 mb-1.5">مؤشر الصفاء والوجدان الذاتي لليوم:</label>
                      <div className="flex flex-wrap gap-1.5">
                        {['☀️ صفاء ونشاط', '🌙 سكينة', '🌊 فيض إلهام', '🌧️ أرق وقلق', '✨ شغف ووهج'].map(m => (
                          <button
                            type="button"
                            key={m}
                            onClick={() => setDiaryMood(m)}
                            className={`px-2.5 py-1.5 rounded-lg text-[10.5px] font-bold border transition duration-200 cursor-pointer ${
                              diaryMood === m 
                                ? 'bg-amber-600 text-white border-amber-600' 
                                : 'bg-white text-stone-600 border-stone-200 hover:bg-amber-50/40'
                            }`}
                          >
                            {m}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Privacy Shield Toggle */}
                    <div className="flex flex-col justify-end">
                      <div className="bg-white/50 border border-amber-200/60 p-3 rounded-xl flex items-center justify-between">
                        <div>
                          <span className="text-[11px] font-black text-stone-800 block">تفعيل درع الخصوصية 🛡️</span>
                          <span className="text-[9.5px] text-stone-450 block">طمس المحتوى بغشاوة، انقر للقراءة</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setDiaryIsPrivate(!diaryIsPrivate)}
                          className={`w-10 h-6 flex items-center rounded-full p-0.5 transition-colors cursor-pointer ${diaryIsPrivate ? 'bg-amber-600' : 'bg-stone-300'}`}
                        >
                          <div className={`bg-white w-5 h-5 rounded-full shadow-md transform transition-transform ${diaryIsPrivate ? '-translate-x-4' : 'translate-x-0'}`} />
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end pt-2">
                    <button
                      type="submit"
                      className="px-5 py-2.5 bg-amber-700 hover:bg-amber-800 text-white text-xs font-black rounded-xl shadow-md transition duration-150 cursor-pointer flex items-center gap-1.5"
                    >
                      <Plus className="w-4 h-4" />
                      حفظ في السجل السري 🔒
                    </button>
                  </div>
                </form>
              </div>

              {/* Diary Entries List */}
              <div className="space-y-4">
                <span className="text-xs font-black text-slate-800 block border-r-2 border-amber-500 pr-2">دفتر اعترافاتي وبوحي الذاتي الأخير</span>

                {diaryEntries.length === 0 ? (
                  <div className="text-center py-10 bg-white border border-stone-200 rounded-2xl">
                    <Smile className="w-9 h-9 text-amber-500/50 mx-auto mb-2" />
                    <p className="text-xs text-stone-455 font-serif">ملاذك السري أبيض ونقي.. لا توجد قيود مكتوبة بعد.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {diaryEntries.map(entry => (
                      <div
                        key={entry.id}
                        className={`bg-white border border-stone-200 rounded-2xl p-5 shadow-xs transition duration-300 ${
                          entry.isPrivate ? 'border-amber-100/80 bg-gradient-to-b from-white to-amber-50/5' : ''
                        }`}
                      >
                        <div className="flex justify-between items-start border-b border-stone-100 pb-2 mb-3">
                          <div>
                            <div className="flex items-center gap-1.5">
                              {entry.isPrivate && <Lock className="w-3.5 h-3.5 text-amber-600" />}
                              <h5 className="font-serif font-black text-stone-900 text-xs">{entry.title}</h5>
                            </div>
                            <span className="text-[10px] bg-amber-100 text-amber-900 px-2 py-0.5 rounded-md font-bold mt-1.5 inline-block">
                              {entry.mood}
                            </span>
                          </div>
                          <div className="text-left">
                            <span className="text-[10px] text-stone-400 font-mono block">{entry.date}</span>
                            {entry.isPrivate && (
                              <button
                                onClick={() => handleToggleDiaryPrivate(entry.id)}
                                className="text-[10px] text-amber-700 hover:underline mt-1 font-bold cursor-pointer"
                              >
                                {entry.revealPrivate ? 'قفل الغشاوة 🔒' : 'إزالة الغشاوة 👀'}
                              </button>
                            )}
                          </div>
                        </div>

                        {/* Text block with private blur support */}
                        <div 
                          onClick={() => { if (entry.isPrivate && !entry.revealPrivate) handleToggleDiaryPrivate(entry.id); }}
                          className={`relative ${entry.isPrivate && !entry.revealPrivate ? 'cursor-pointer' : ''}`}
                        >
                          <p className={`text-xs text-stone-800 leading-relaxed font-serif whitespace-pre-wrap transition duration-300 ${
                            entry.isPrivate && !entry.revealPrivate ? 'blur-md select-none opacity-40' : ''
                          }`}>
                            {entry.text}
                          </p>

                          {entry.isPrivate && !entry.revealPrivate && (
                            <div className="absolute inset-0 flex flex-col items-center justify-center text-center bg-black/5 rounded-xl border border-dashed border-amber-250 p-2">
                              <Lock className="w-5 h-5 text-amber-700 mb-1" />
                              <span className="text-[10.5px] font-black text-amber-900">هذا البوح مشفر ومطلي بالغشاوة للحفاظ على سرّيتك</span>
                              <span className="text-[9px] text-stone-500 mt-0.5">(انقر أو اضغط بالأعلى لإزالته وعرض محتواه)</span>
                            </div>
                          )}
                        </div>

                        {/* Footer Controls */}
                        <div className="mt-4 pt-3 border-t border-stone-100 flex justify-end gap-2 text-stone-400">
                          <button
                            onClick={() => {
                              navigator.clipboard.writeText(`${entry.title}\n----------------\n${entry.text}`);
                              alert('تم نسخ البوح السري إلى الحافظة!');
                            }}
                            className="p-1 hover:bg-slate-100 rounded text-slate-500 cursor-pointer"
                            title="نسخ النص"
                          >
                            <Copy className="w-3.5 h-3.5" />
                          </button>

                          <button
                            onClick={() => handleDeleteDiary(entry.id)}
                            className="p-1 hover:bg-rose-50 text-rose-600 rounded cursor-pointer"
                            title="حذف نهائي"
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

            {/* Right Column: Life Balance Wheel & Routine Tracker */}
            <div className="lg:col-span-5 space-y-6">
              
              {/* Progress Indicator Card */}
              <div className="bg-slate-900 text-white rounded-2xl p-5 shadow-sm space-y-3.5">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-black flex items-center gap-1.5 font-serif text-slate-100">
                    <Compass className="w-5 h-5 text-amber-500 animate-spin animate-duration-3000" />
                    مؤشر التوازن والانسجام الشامل للحياة
                  </span>
                  <span className="text-xs font-bold text-amber-400 font-mono">
                    {lifeGoals.length > 0 
                      ? Math.round((lifeGoals.filter(g => g.status === 'completed').length / lifeGoals.length) * 100) 
                      : 0}% منجز
                  </span>
                </div>

                {/* Progress bar */}
                <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden">
                  <div 
                    className="bg-amber-500 h-full rounded-full transition-all duration-500" 
                    style={{ width: `${lifeGoals.length > 0 ? (lifeGoals.filter(g => g.status === 'completed').length / lifeGoals.length) * 100 : 0}%` }}
                  />
                </div>

                <p className="text-[11px] text-slate-400 leading-relaxed font-serif">
                  يتأسس رغد العيش وهدوء البدن على التوازن الدائم في كافة مجالات الحياة. قسّم مسارات يومك، وأنجز أهدافك لبناء روتين أدبي وصحي وروحاني مثالي!
                </p>
              </div>

              {/* Add New Life Goal form */}
              <div className="bg-white border border-stone-200 rounded-2xl p-5 shadow-xs space-y-4">
                <span className="text-xs font-black text-slate-850 block border-r-2 border-sky-500 pr-2">تحديث خطوط حياتي وإضافة هدف/عادة</span>
                
                <form onSubmit={handleAddLifeGoal} className="space-y-3.5">
                  <div>
                    <label className="block text-[10.5px] font-bold text-stone-500 mb-1">الهدف أو العادة الروتينية:</label>
                    <input
                      type="text"
                      value={newGoalTitle}
                      onChange={(e) => setNewGoalTitle(e.target.value)}
                      required
                      placeholder="مثال: قراءة 20 صفحة من كتاب أدبي..."
                      className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs focus:outline-none focus:border-sky-500 focus:bg-white text-slate-800"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[10.5px] font-bold text-stone-500 mb-1">مسار التوازن:</label>
                      <select
                        value={newGoalCategory}
                        onChange={(e) => setNewGoalCategory(e.target.value as any)}
                        className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs focus:outline-none focus:bg-white text-slate-800 font-bold"
                      >
                        <option value="spiritual">🕋 الجانب الروحي</option>
                        <option value="intellectual">📚 الجانب الفكري</option>
                        <option value="health">🌙 الجانب الصحي</option>
                        <option value="financial">💼 الجانب المالي</option>
                        <option value="personal">👥 الجانب الشخصي</option>
                      </select>
                    </div>

                    <div className="flex items-end">
                      <button
                        type="submit"
                        className="w-full py-2 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-xs font-black transition cursor-pointer flex items-center justify-center gap-1"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        إضافة الهدف
                      </button>
                    </div>
                  </div>
                </form>
              </div>

              {/* Life Goals categories boards */}
              <div className="space-y-4">
                <span className="text-xs font-black text-slate-800 block border-r-2 border-purple-500 pr-2">مسارات وعجلة الحياة الخمسة</span>

                {(['spiritual', 'intellectual', 'health', 'financial', 'personal'] as const).map(cat => {
                  const catGoals = lifeGoals.filter(g => g.category === cat);
                  const titleMap = {
                    spiritual: { title: 'الجانب الروحي والعبادات', color: 'border-rose-200 bg-rose-50/20 text-rose-800', icon: <Heart className="w-4 h-4 text-rose-600" /> },
                    intellectual: { title: 'الجانب الفكري والأدبي والاستماع', color: 'border-indigo-200 bg-indigo-50/20 text-indigo-800', icon: <Brain className="w-4 h-4 text-indigo-600" /> },
                    health: { title: 'الجانب الصحي والبدني والنوم', color: 'border-purple-200 bg-purple-50/20 text-purple-800', icon: <Compass className="w-4 h-4 text-purple-600" /> },
                    financial: { title: 'الجانب المالي والعملي والتبادل', color: 'border-emerald-200 bg-emerald-50/20 text-emerald-800', icon: <CheckSquare className="w-4 h-4 text-emerald-600" /> },
                    personal: { title: 'الجانب الشخصي والاجتماعي والعائلي', color: 'border-sky-200 bg-sky-50/20 text-sky-800', icon: <Smile className="w-4 h-4 text-sky-600" /> }
                  };
                  const details = titleMap[cat];

                  return (
                    <div key={cat} className="bg-white border border-stone-200 rounded-2xl p-4 shadow-2xs space-y-2">
                      <div className="flex justify-between items-center border-b border-stone-100 pb-1.5 mb-1">
                        <span className="text-[11px] font-black flex items-center gap-1.5 text-stone-800">
                          {details.icon}
                          {details.title}
                        </span>
                        <span className="text-[10px] font-bold text-stone-400 font-mono">
                          ({catGoals.filter(g => g.status === 'completed').length}/{catGoals.length})
                        </span>
                      </div>

                      {catGoals.length === 0 ? (
                        <span className="text-[10px] text-stone-400 font-serif italic block text-right pr-5">لا توجد مستهدفات في هذا المسار حالياً.</span>
                      ) : (
                        <div className="space-y-1.5">
                          {catGoals.map(goal => (
                            <div 
                              key={goal.id} 
                              className={`flex justify-between items-center p-2 rounded-xl border text-[11px] transition-colors ${
                                goal.status === 'completed' 
                                  ? 'bg-emerald-50/30 border-emerald-100 opacity-70' 
                                  : 'bg-stone-50/40 border-stone-150'
                              }`}
                            >
                              <div className="flex items-center gap-2 min-w-0">
                                <button
                                  type="button"
                                  onClick={() => handleToggleLifeGoal(goal.id)}
                                  className={`p-0.5 rounded-full transition-colors cursor-pointer ${
                                    goal.status === 'completed' ? 'text-emerald-600' : 'text-stone-300 hover:text-stone-500'
                                  }`}
                                  title={goal.status === 'completed' ? 'وضع كغير منجز' : 'وضع كمنجز'}
                                >
                                  <CheckCircle2 className={`w-4 h-4 ${goal.status === 'completed' ? 'fill-emerald-50 text-emerald-600' : ''}`} />
                                </button>
                                <span className={`font-medium truncate text-stone-800 ${goal.status === 'completed' ? 'line-through text-stone-400' : ''}`}>
                                  {goal.title}
                                </span>
                              </div>

                              <button
                                type="button"
                                onClick={() => handleDeleteLifeGoal(goal.id)}
                                className="p-1 text-stone-300 hover:text-rose-600 rounded transition cursor-pointer shrink-0"
                                title="حذف الهدف"
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

            </div>

          </div>
        )}

      </div>
      </div>

      <CopyrightBadge lang={lang} />

    </div>
  );
}
