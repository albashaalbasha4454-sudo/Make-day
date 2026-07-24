import React, { useState } from 'react';
import { SleepLog, SleepScheduleGoal } from '../types';
import { Moon, Sun, Clock, Sparkles, Plus, Trash2, Calendar, Coffee, Tv, Dumbbell, BookOpen, AlertCircle, TrendingUp, CheckCircle, Smartphone } from 'lucide-react';
import { motion } from 'motion/react';
import CopyrightBadge from './CopyrightBadge';

interface SleepManagerProps {
  sleepLogs: SleepLog[];
  setSleepLogs: React.Dispatch<React.SetStateAction<SleepLog[]>>;
  sleepGoal: SleepScheduleGoal;
  setSleepGoal: (goal: SleepScheduleGoal) => void;
  lang?: 'ar' | 'tr';
}

const FA_FACTORS = [
  { id: 'caffeine', label: 'كافيين متأخر ☕', negative: true },
  { id: 'screens', label: 'شاشات قبل النوم 📱', negative: true },
  { id: 'exercise', label: 'تمارين بدنية 🏋️', negative: false },
  { id: 'reading', label: 'قراءة كتاب 📖', negative: false },
  { id: 'dark_room', label: 'غرفة باردة ومظلمة 🌑', negative: false },
  { id: 'overthinking', label: 'تفكير مفرط أو قلق 🧠', negative: true },
  { id: 'heavy_meal', label: 'عشاء ثقيل 🍔', negative: true },
];

export default function SleepManager({ sleepLogs, setSleepLogs, sleepGoal, setSleepGoal, lang = 'ar' }: SleepManagerProps) {
  // Calculator Modes: 'wake' (when to sleep to wake up at X) or 'bedtime' (when to wake if sleep now)
  const [calcMode, setCalcMode] = useState<'wake' | 'sleep'| 'now'>('wake');
  const [targetWakeTime, setTargetWakeTime] = useState('06:00');
  const [targetSleepTime, setTargetSleepTime] = useState('22:00');
  const [calculationResults, setCalculationResults] = useState<{ time: string; cycles: number; hours: number; remark: string }[]>([]);
  
  // Log Form State
  const [logDate, setLogDate] = useState(new Date().toISOString().split('T')[0]);
  const [logSleepTime, setLogSleepTime] = useState('23:00');
  const [logWakeTime, setLogWakeTime] = useState('07:00');
  const [logQuality, setLogQuality] = useState(4);
  const [logFactors, setLogFactors] = useState<string[]>([]);
  const [logNotes, setLogNotes] = useState('');

  // Calculate sleep recommendation
  const calculateSleepCycles = (mode: 'wake' | 'sleep' | 'now') => {
    const results = [];
    const MINUTES_TO_FALL_ASLEEP = 14;

    if (mode === 'wake') {
      // "أريد الاستيقاظ في الساعة X" -> احسب متى يجب أن أنام
      const [h, m] = targetWakeTime.split(':').map(Number);
      const wakeDate = new Date();
      wakeDate.setHours(h, m, 0, 0);

      // Check cycles: 3 cycles (4.5 hrs) to 6 cycles (9 hrs)
      for (let cycles = 6; cycles >= 3; cycles--) {
        const totalMinutes = cycles * 90 + MINUTES_TO_FALL_ASLEEP;
        const sleepTarget = new Date(wakeDate.getTime() - totalMinutes * 60 * 1000);
        
        const sh = String(sleepTarget.getHours()).padStart(2, '0');
        const sm = String(sleepTarget.getMinutes()).padStart(2, '0');
        
        let remark = 'طاقة ممتازة ونوم عميق';
        if (cycles === 6) remark = 'نوم مثالي وتجديد كامل لخلايا المخ (9 ساعات)';
        if (cycles === 5) remark = 'النوم الموصى به لمعظم البالغين (7.5 ساعة)';
        if (cycles === 4) remark = 'الحد الأدنى لنوم صحي متوازن (6 ساعات)';
        if (cycles === 3) remark = 'نوم خفيف - قد تشعر بالخمول (4.5 ساعات)';

        results.push({
          time: `${sh}:${sm}`,
          cycles,
          hours: cycles * 1.5,
          remark
        });
      }
    } else {
      // "سأنام الآن" أو "سأنام في الساعة X" -> احسب متى يجب أن أستيقظ
      let sleepDate = new Date();
      if (mode === 'sleep') {
        const [h, m] = targetSleepTime.split(':').map(Number);
        sleepDate.setHours(h, m, 0, 0);
      }

      // Add 14 minutes for sleep onset
      const baseTime = sleepDate.getTime() + MINUTES_TO_FALL_ASLEEP * 60 * 1000;

      for (let cycles = 3; cycles <= 6; cycles++) {
        const totalMinutes = cycles * 90;
        const wakeTarget = new Date(baseTime + totalMinutes * 60 * 1000);
        
        const wh = String(wakeTarget.getHours()).padStart(2, '0');
        const wm = String(wakeTarget.getMinutes()).padStart(2, '0');
        
        let remark = 'يقظة جيدة';
        if (cycles === 6) remark = 'نوم مثالي مستطاب (9 ساعات)';
        if (cycles === 5) remark = 'ساعات كافية وتجديد نضارة العقل (7.5 ساعة)';
        if (cycles === 4) remark = 'متوسط مناسب لليوم المزدحم (6 ساعات)';
        if (cycles === 3) remark = 'أقل ما يمكن لتفادي الصداع (4.5 ساعات)';

        results.push({
          time: `${wh}:${wm}`,
          cycles,
          hours: cycles * 1.5,
          remark
        });
      }
    }
    setCalculationResults(results);
  };

  // Trigger calculation initially and on change
  React.useEffect(() => {
    calculateSleepCycles(calcMode);
  }, [calcMode, targetWakeTime, targetSleepTime]);

  // Handle Factor Toggle
  const toggleFactor = (fid: string) => {
    if (logFactors.includes(fid)) {
      setLogFactors(logFactors.filter(x => x !== fid));
    } else {
      setLogFactors([...logFactors, fid]);
    }
  };

  // Trigger Log Submission
  const handleAddLog = (e: React.FormEvent) => {
    e.preventDefault();

    // Calculate duration
    let [sh, sm] = logSleepTime.split(':').map(Number);
    let [wh, wm] = logWakeTime.split(':').map(Number);

    let sleepMin = sh * 60 + sm;
    let wakeMin = wh * 60 + wm;

    let diffMin = wakeMin - sleepMin;
    if (diffMin < 0) {
      // Sleep goes past midnight
      diffMin += 24 * 60;
    }

    const duration = parseFloat((diffMin / 60).toFixed(1));

    const newLog: SleepLog = {
      id: Math.random().toString(36).substring(2, 9),
      date: logDate,
      sleepTime: logSleepTime,
      wakeTime: logWakeTime,
      duration,
      quality: logQuality,
      factors: logFactors,
      notes: logNotes
    };

    setSleepLogs([newLog, ...sleepLogs]);

    // reset form (keep factors)
    setLogNotes('');
    setLogFactors([]);
    alert('تم تسجيل جودة نومك وحفظ البيانات في السجل بنجاح!');
  };

  const handleDeleteLog = (id: string) => {
    if (confirm('هل ترغب في حذف سجل هذا اليوم؟')) {
      setSleepLogs(sleepLogs.filter(log => log.id !== id));
    }
  };

  // Statistical calculations
  const totalLogs = sleepLogs.length;
  const avgDuration = totalLogs > 0 ? (sleepLogs.reduce((acc, curr) => acc + curr.duration, 0) / totalLogs).toFixed(1) : '0';
  const avgQuality = totalLogs > 0 ? (sleepLogs.reduce((acc, curr) => acc + curr.quality, 0) / totalLogs).toFixed(1) : '0';

  // Count positive vs negative factors
  const positiveCount = sleepLogs.reduce((count, log) => {
    return count + log.factors.filter(f => {
      const metadata = FA_FACTORS.find(x => x.id === f);
      return metadata && !metadata.negative;
    }).length;
  }, 0);

  const negativeCount = sleepLogs.reduce((count, log) => {
    return count + log.factors.filter(f => {
      const metadata = FA_FACTORS.find(x => x.id === f);
      return metadata && metadata.negative;
    }).length;
  }, 0);

  const [showSleepGuide, setShowSleepGuide] = useState(false);

  return (
    <div id="sleep-manager-root" className="space-y-6">
      
      {/* Dedicated Page Banner for Sleep & Dreams */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-indigo-900/50 rounded-2xl p-5 shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-[10px] bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 px-2.5 py-0.5 rounded-full font-bold">
              {lang === 'ar' ? 'واجهة الصحة العقلية وجودة المنام' : 'Uyku & Rüya Modülü'}
            </span>
            <span className="text-xs text-slate-400 font-mono">حاسبة دورات النوم (90 min Cycles)</span>
          </div>
          <h2 className="text-lg md:text-xl font-bold font-serif text-slate-100 flex items-center gap-2">
            <Moon className="w-5 h-5 text-indigo-400" />
            {lang === 'ar' ? 'سجل جودة النوم والأحلام وحاسبة الـ REM' : 'Uyku Kalitesi, REM Döngüleri ve Rüya Günlüğü'}
          </h2>
          <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
            {lang === 'ar' 
              ? 'واجهة مخصصة لحساب وقت الاستيقاظ/النوم المثالي بحسب دورات الـ REM (90 دقيقة)، تدوين الأحلام، وتقييم المؤثرات اليومية.'
              : 'Uyku döngülerinize göre en ideal uyanma saatini hesaplayın, rüyalarınızı ve uyku verilerinizi kaydedin.'}
          </p>
        </div>

        <button
          onClick={() => setShowSleepGuide(!showSleepGuide)}
          className="px-3.5 py-2 bg-indigo-900/50 hover:bg-indigo-900 border border-indigo-700/50 text-indigo-200 rounded-xl text-xs font-bold transition flex items-center gap-2 cursor-pointer shrink-0"
        >
          <Sparkles className="w-4 h-4 text-indigo-400" />
          <span>{showSleepGuide ? (lang === 'ar' ? 'إغلاق الشروحات' : 'Kılavuzu Kapat') : (lang === 'ar' ? 'شروحات وحاسبة النوم 💡' : 'Uyku Kılavuzu 💡')}</span>
        </button>
      </div>

      {/* Explanatory Guide Card */}
      {showSleepGuide && (
        <div className="bg-indigo-950/40 border border-indigo-800/60 rounded-2xl p-5 text-slate-200 space-y-3 shadow-md text-xs">
          <div className="flex items-center justify-between font-bold border-b border-indigo-800/40 pb-2">
            <span className="text-indigo-300 font-serif text-sm flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-indigo-400" />
              تسهيلات وحساب دورات النوم المثالية:
            </span>
            <span className="text-[10px] bg-indigo-900/80 px-2 py-0.5 rounded text-indigo-300 font-mono">Sleep Science Guide</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="bg-slate-900/60 p-3 rounded-xl border border-indigo-900/40 space-y-1">
              <span className="font-bold text-indigo-400 block font-serif">1. حاسبة دورات النوم (90 دقيقة)</span>
              <p className="text-slate-300 leading-normal text-[11px]">
                تستغرق دورة النوم الكاملة حوالي 90 دقيقة. الاستيقاظ في نهاية الدورة يمنحك شعوراً بالانتعاش وطاقة كاملة دون خمول.
              </p>
            </div>
            <div className="bg-slate-900/60 p-3 rounded-xl border border-indigo-900/40 space-y-1">
              <span className="font-bold text-amber-400 block font-serif">2. تقييم المؤثرات (الكافيين والشارشات)</span>
              <p className="text-slate-300 leading-normal text-[11px]">
                حدد العوامل المؤثرة كالشاشات أو التمارين لمعرفة السبب الحقيقي وراء النوم العميق أو الاستيقاظ المتكرر.
              </p>
            </div>
            <div className="bg-slate-900/60 p-3 rounded-xl border border-indigo-900/40 space-y-1">
              <span className="font-bold text-sky-400 block font-serif">3. مفكرة الأحلام الرمزية</span>
              <p className="text-slate-300 leading-normal text-[11px]">
                تدوين المنام فور الاستيقاظ يحفظ الصور الشعرية والرموز الوجدانية قبل أن تتلاشى من الذاكرة القريبة.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* 1. Header Overview Metrics cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-2xl shadow-sm p-5 border border-slate-950">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs text-slate-300 font-bold">هدف النوم الحالي</p>
              <h3 className="text-lg font-serif font-bold mt-1.5 text-sky-400">
                من {sleepGoal.bedtimeGoal} إلى {sleepGoal.wakeGoal}
              </h3>
            </div>
            <div className="p-2.5 bg-slate-800/80 border border-slate-700/60 rounded-lg text-sky-400">
              <Moon className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between text-xs text-slate-400">
            <span>الهدف: {sleepGoal.remCyclesGoal} دورات كاملة</span>
            <button 
              onClick={() => {
                const b = prompt('أدخل وقت النوم المستهدف (مثال 22:30):', sleepGoal.bedtimeGoal);
                const w = prompt('أدخل وقت الاستيقاظ المستهدف (مثال 06:30):', sleepGoal.wakeGoal);
                if (b && w) setSleepGoal({ bedtimeGoal: b, wakeGoal: w, remCyclesGoal: 5 });
              }}
              className="text-sky-400 hover:underline leading-none font-bold cursor-pointer"
            >
              تعديل الهدف
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-slate-500 font-bold">متوسط ساعات النوم</p>
              <h3 className="text-2xl font-bold text-slate-800 mt-1">{avgDuration} <span className="text-xs text-slate-400 font-mono">ساعة/ليلة</span></h3>
            </div>
            <div className="p-2.5 bg-slate-50 rounded-lg text-slate-700">
              <Clock className="w-5 h-5 text-sky-500" />
            </div>
          </div>
          <p className="text-[11px] text-slate-400 mt-3 flex items-center gap-1">
            <TrendingUp className="w-3 h-3 text-emerald-500" />
            محسوب من آخر {totalLogs} ليلة مسجلة
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-slate-500 font-bold">مؤشر جودة المنام</p>
              <h3 className="text-2xl font-bold text-slate-800 mt-1">{avgQuality} <span className="text-xs text-slate-400 font-mono">نجوم</span></h3>
            </div>
            <div className="p-2.5 bg-slate-50 rounded-lg text-slate-700">
              <Sparkles className="w-5 h-5 text-sky-500" />
            </div>
          </div>
          {/* Stars display */}
          <div className="flex gap-0.5 mt-3 text-sky-500 text-xs">
            {Array.from({ length: 5 }).map((_, i) => (
              <span key={i} className={i < Math.round(Number(avgQuality)) ? 'opacity-100 font-mono' : 'opacity-25 font-mono'}>★</span>
            ))}
            <span className="text-[10px] text-slate-400 mr-2">معدل ممتاز</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-slate-500 font-bold">عوامل السلوك والمحيط</p>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xs bg-emerald-50 text-emerald-800 border border-emerald-100 px-2 py-0.5 rounded-full font-bold">إيجابي: {positiveCount}</span>
                <span className="text-xs bg-rose-50 text-rose-800 border border-rose-100 px-2 py-0.5 rounded-full font-bold">سلبي: {negativeCount}</span>
              </div>
            </div>
            <div className="p-2.5 bg-slate-50 rounded-lg text-slate-700">
              <Smartphone className="w-5 h-5 text-sky-500" />
            </div>
          </div>
          <p className="text-[11px] text-slate-400 mt-3">
            الممارسات الجانبية تؤثر مباشرة على عمق وجودة المنام
          </p>
        </div>

      </div>

      {/* 2. Sleep Calculator Setup (Workspace columns) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Sleep Calculator (7 columns) */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-slate-800 text-base mb-1.5 flex items-center gap-2">
              <Sun className="w-5 h-5 text-sky-500" />
              منسّق مواعيد النوم الذكي (حاسبة الـ REM)
            </h3>
            <p className="text-xs text-slate-500 mb-4 font-medium leading-relaxed">
              تستغرق دورة النوم الطبيعية حوالي 90 دقيقة. الاستيقاظ في نهاية الدورة يحميك من الخمول والام الصداع. نوصي بالنوم من 5 إلى 6 دورات.
            </p>

            {/* Selector Buttons */}
            <div className="flex gap-2 p-1 bg-slate-100 rounded-lg text-xs font-bold mb-4">
              <button
                onClick={() => setCalcMode('wake')}
                className={`flex-1 py-2 text-center rounded-md transition-all cursor-pointer ${calcMode === 'wake' ? 'bg-white text-slate-800 shadow-xs' : 'text-slate-500 hover:text-slate-800'}`}
              >
                أريد الاستيقاظ في وقت محدد
              </button>
              <button
                onClick={() => setCalcMode('sleep')}
                className={`flex-1 py-2 text-center rounded-md transition-all cursor-pointer ${calcMode === 'sleep' ? 'bg-white text-slate-800 shadow-xs' : 'text-slate-500 hover:text-slate-800'}`}
              >
                سأنام في وقت محدد
              </button>
              <button
                onClick={() => {
                  setCalcMode('now');
                  // Update targetSleepTime with current HH:MM
                  const now = new Date();
                  const hh = String(now.getHours()).padStart(2, '0');
                  const mm = String(now.getMinutes()).padStart(2, '0');
                  setTargetSleepTime(`${hh}:${mm}`);
                }}
                className={`flex-1 py-2 text-center rounded-md transition-all cursor-pointer ${calcMode === 'now' ? 'bg-white text-slate-800 shadow-xs' : 'text-slate-500 hover:text-slate-800'}`}
              >
                سأنَام الآن 🌒
              </button>
            </div>

            {/* Variable control inputs */}
            {calcMode === 'wake' && (
              <div className="bg-sky-50/20 border border-sky-200/50 p-4 rounded-xl mb-4 text-xs font-bold flex items-center justify-between">
                <span>أرغب بالاستيقاظ من النوم في الساعة:</span>
                <input
                  type="time"
                  value={targetWakeTime}
                  onChange={(e) => setTargetWakeTime(e.target.value)}
                  className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-800 shadow-xs focus:outline-none focus:border-sky-500"
                />
              </div>
            )}

            {calcMode === 'sleep' && (
              <div className="bg-sky-50/20 border border-sky-200/50 p-4 rounded-xl mb-4 text-xs font-bold flex items-center justify-between">
                <span>أخطط لإطفاء الأنوار والذهاب للنوم في الساعة:</span>
                <input
                  type="time"
                  value={targetSleepTime}
                  onChange={(e) => setTargetSleepTime(e.target.value)}
                  className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-800 shadow-xs focus:outline-none focus:border-sky-500"
                />
              </div>
            )}

            {calcMode === 'now' && (
              <div className="bg-sky-50/20 border border-sky-200/40 p-4 rounded-xl mb-4 text-xs font-bold flex items-center justify-between">
                <span>لحظة إطفاء الأنوار الحالية المحسوبة:</span>
                <span className="text-slate-850 bg-white border border-sky-150 px-3 py-1 rounded text-sm font-mono tracking-wider">
                  {targetSleepTime} (الآن)
                </span>
              </div>
            )}

            {/* Results Grid */}
            <div className="space-y-2">
              <span className="block text-xs font-bold text-slate-500 mb-2">أوقات المواعيد المقترحة والمثالية:</span>
              {calculationResults.map((res, i) => (
                <div key={i} className={`flex items-center justify-between p-3.5 border rounded-xl shadow-xs transition-colors ${i === 1 || i === 2 ? 'bg-sky-50/10 border-sky-300' : 'bg-slate-50/50 border-slate-150 hover:bg-slate-100/50'}`}>
                  <div className="flex items-center gap-3">
                    <div className="text-slate-800 font-bold text-lg font-mono tracking-wider">
                      {res.time}
                    </div>
                    <div>
                      <div className="text-[10px] bg-slate-100 text-slate-650 px-1.5 py-0.5 rounded inline-block font-bold">
                        {res.cycles} دورات ({res.hours} ساعات نوم)
                      </div>
                      <div className="text-[11px] text-slate-450 mt-0.5">{res.remark}</div>
                    </div>
                  </div>
                  
                  {/* Lock buttons */}
                  <button
                    onClick={() => {
                      if (calcMode === 'wake') {
                        setLogSleepTime(res.time);
                        setLogWakeTime(targetWakeTime);
                      } else {
                        setLogSleepTime(targetSleepTime);
                        setLogWakeTime(res.time);
                      }
                      alert(`تم تعيين وقت النوم كـ ${logSleepTime === res.time ? res.time : targetSleepTime} ووقت الاستيقاظ كـ ${logWakeTime === targetWakeTime ? targetWakeTime : res.time} بنجاح في نموذج التسجيل بالجانب!`);
                    }}
                    className="px-2.5 py-1.5 bg-sky-600 hover:bg-sky-700 text-white text-[11px] font-bold rounded-lg transition cursor-pointer"
                  >
                    تطبيق بالمفكرة
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-slate-100 text-[11px] text-slate-400 flex items-center gap-1.5">
            <AlertCircle className="w-4 h-4 text-sky-655 shrink-0" />
            <span>الحسابات تضيف تلقائيّاً 14 دقيقة كمعدل متوسط يلزمه الإنسان الطبيعي ليغط في سبات عميق.</span>
          </div>

        </div>

        {/* Log Sleep Form (5 columns) */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <h3 className="font-bold text-slate-800 text-base mb-1 flex items-center gap-1.5">
            <Moon className="w-5 h-5 text-sky-500" />
            تسجيل ليلة نوم جديدة
          </h3>
          <p className="text-xs text-slate-500 mb-4">وثّق تفاصيل ليلتك لكي نحسب معدل جودة عادات المنام بدقة.</p>

          <form onSubmit={handleAddLog} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-500 mb-1">تاريخ الليلة</label>
                <input
                  type="date"
                  required
                  value={logDate}
                  onChange={(e) => setLogDate(e.target.value)}
                  className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-none focus:border-sky-505 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-500 mb-1">جودة المنام</label>
                <div className="flex gap-1 py-1 text-sky-400 text-sm">
                  {[1, 2, 3, 4, 5].map((stars) => (
                    <button
                      type="button"
                      key={stars}
                      onClick={() => setLogQuality(stars)}
                      className={`text-lg transition cursor-pointer ${logQuality >= stars ? 'opacity-100 scale-110 text-sky-500' : 'opacity-25'}`}
                    >
                      ★
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-500 mb-1">وقت النوم (إطفاء النور)</label>
                <input
                  type="time"
                  required
                  value={logSleepTime}
                  onChange={(e) => setLogSleepTime(e.target.value)}
                  className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-mono text-slate-800 focus:outline-none focus:border-sky-505 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-500 mb-1">وقت الاستيقاظ الفعلي</label>
                <input
                  type="time"
                  required
                  value={logWakeTime}
                  onChange={(e) => setLogWakeTime(e.target.value)}
                  className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-mono text-slate-800 focus:outline-none focus:border-sky-505 focus:bg-white"
                />
              </div>
            </div>

            {/* Factors check List */}
            <div>
              <span className="block text-[11px] font-bold text-slate-500 mb-2">العوامل المؤثرة بالليلة (اضغط للتحديد):</span>
              <div className="flex flex-wrap gap-1.5">
                {FA_FACTORS.map(factor => {
                  const isSelected = logFactors.includes(factor.id);
                  return (
                    <button
                      type="button"
                      key={factor.id}
                      onClick={() => toggleFactor(factor.id)}
                      className={`px-2 py-1 rounded-full text-[10px] font-bold transition-all border cursor-pointer ${
                        isSelected 
                          ? (factor.negative 
                              ? 'bg-rose-50 text-rose-800 border-rose-300' 
                              : 'bg-emerald-50 text-emerald-800 border-emerald-300')
                          : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {factor.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Notes */}
            <div>
              <label className="block text-[11px] font-bold text-slate-500 mb-1">احلامك أو ملاحظات استيقاظك</label>
              <textarea
                value={logNotes}
                onChange={(e) => setLogNotes(e.target.value)}
                placeholder="جميل لو وثقت ما رأيت من أحلام أو طبيعة الاستيقاظ..."
                rows={2}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-none focus:border-sky-500 focus:bg-white"
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full py-2.5 bg-slate-900 hover:bg-slate-850 text-white rounded-lg text-xs font-bold transition shadow-sm cursor-pointer"
            >
              حفظ ليلة المنام في سجلاتي
            </button>
          </form>
        </div>

      </div>

      {/* 3. Sleep Log History list */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
        <div className="flex justify-between items-center mb-4 pb-2 border-b border-slate-100">
          <h4 className="font-bold text-slate-800 text-sm flex items-center gap-1.5">
            <Calendar className="w-4.5 h-4.5 text-sky-600" />
            سجل ليالي النوم السابقة اليومي
          </h4>
          <span className="text-xs text-slate-400">مسجل حاليّاً ({totalLogs}) ليلة</span>
        </div>

        {totalLogs === 0 ? (
          <div className="text-center py-8 text-slate-400 text-xs">
            لا توجد ليالي منام مسجلة. جرب حساب دورة نومك في الأعلى وتسجيل أولى لياليك!
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {sleepLogs.map(log => (
              <div key={log.id} className="bg-slate-50/50 border border-slate-150 rounded-xl p-4 flex flex-col justify-between hover:bg-slate-55 hover:bg-slate-50/80 transition">
                <div>
                  {/* Date and quality */}
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-bold text-slate-700">{log.date}</span>
                    <div className="flex text-sky-400 text-[10px] bg-white border border-sky-100 px-1.5 py-0.2 rounded-full font-serif">
                      {Array.from({ length: log.quality }).map((_, i) => '★')}
                    </div>
                  </div>

                  {/* Sleep Duration and exact time */}
                  <div className="grid grid-cols-3 gap-2 py-1.5 border-y border-slate-100 text-xs text-center mb-2 bg-white rounded">
                    <div>
                      <span className="block text-[9px] text-slate-400 font-bold">وقت النوم</span>
                      <span className="font-mono text-slate-705 text-slate-700 font-bold">{log.sleepTime}</span>
                    </div>
                    <div className="border-x border-slate-100">
                      <span className="block text-[9px] text-slate-400 font-bold">المدة</span>
                      <span className="font-black text-slate-850">{log.duration} س</span>
                    </div>
                    <div>
                      <span className="block text-[9px] text-slate-400 font-bold">الاستيقاظ</span>
                      <span className="font-mono text-slate-705 text-slate-700 font-bold">{log.wakeTime}</span>
                    </div>
                  </div>

                  {/* Logged factors */}
                  {log.factors && log.factors.length > 0 && (
                    <div className="flex flex-wrap gap-1 mb-2">
                      {log.factors.map(f => {
                        const fact = FA_FACTORS.find(x => x.id === f);
                        return (
                          <span key={f} className="text-[9px] bg-slate-100 text-slate-600 px-1.5 py-0.2 rounded-full font-bold">
                            {fact ? fact.label : f}
                          </span>
                        );
                      })}
                    </div>
                  )}

                  {/* Notes */}
                  {log.notes && (
                    <p className="text-[11px] text-slate-500 italic bg-sky-50/20 p-1.5 border border-sky-100/30 rounded">
                      "{log.notes}"
                    </p>
                  )}
                </div>

                {/* Delete button */}
                <div className="mt-3 pt-2 border-t border-slate-100/50 flex justify-end">
                  <button
                    onClick={() => handleDeleteLog(log.id)}
                    className="text-[10px] text-red-500 hover:text-red-700 flex items-center gap-1 leading-none font-bold shadow-xs px-2 py-1 bg-white border border-red-100 hover:bg-red-50 rounded cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                    حذف هذا اليوم
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <CopyrightBadge lang={lang} />

    </div>
  );
}
