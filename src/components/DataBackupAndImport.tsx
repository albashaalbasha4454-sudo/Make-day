import React, { useState, useRef, useEffect } from 'react';
import { Poem, SleepLog, SleepScheduleGoal, Task, Note, BackupData, Verse, BookProduct, BookOrder } from '../types';
import { Download, Upload, FileText, AlertCircle, RefreshCw, FolderOpen, ShieldCheck, Check, Info, Cloud, CloudRain, CloudLightning, HardDrive, Key, Settings, ArrowLeftRight, Trash2 } from 'lucide-react';

interface DataBackupAndImportProps {
  poems: Poem[];
  setPoems: React.Dispatch<React.SetStateAction<Poem[]>>;
  sleepLogs: SleepLog[];
  setSleepLogs: React.Dispatch<React.SetStateAction<SleepLog[]>>;
  sleepGoal: SleepScheduleGoal;
  setSleepGoal: (goal: SleepScheduleGoal) => void;
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
  notes: Note[];
  setNotes: React.Dispatch<React.SetStateAction<Note[]>>;
  products: BookProduct[];
  setProducts: React.Dispatch<React.SetStateAction<BookProduct[]>>;
  orders: BookOrder[];
  setOrders: React.Dispatch<React.SetStateAction<BookOrder[]>>;
}

// Prefilled SPA mock/default credentials. Fully customizable by user.
const DEFAULT_GD_CLIENT_ID = '652318023978-example.apps.googleusercontent.com';
const DEFAULT_DBX_CLIENT_ID = 'example-dropbox-app';

export default function DataBackupAndImport({
  poems, setPoems,
  sleepLogs, setSleepLogs,
  sleepGoal, setSleepGoal,
  tasks, setTasks,
  notes, setNotes,
  products, setProducts,
  orders, setOrders
}: DataBackupAndImportProps) {
  const [dragActive, setDragActive] = useState(false);
  const [importReport, setImportReport] = useState<string | null>(null);
  const [importStatus, setImportStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [searchFilter, setSearchFilter] = useState('');

  // Cloud API Integration States
  const [gdriveToken, setGdriveToken] = useState<string | null>(() => localStorage.getItem('diwan_gdrive_token'));
  const [gdriveClientId, setGdriveClientId] = useState<string>(() => localStorage.getItem('diwan_gdrive_client_id') || DEFAULT_GD_CLIENT_ID);
  
  const [dropboxToken, setDropboxToken] = useState<string | null>(() => localStorage.getItem('diwan_dropbox_token'));
  const [dropboxClientId, setDropboxClientId] = useState<string>(() => localStorage.getItem('diwan_dropbox_client_id') || DEFAULT_DBX_CLIENT_ID);
  
  const [showConfig, setShowConfig] = useState(false);
  const [cloudLoading, setCloudLoading] = useState(false);
  const [gdriveFiles, setGdriveFiles] = useState<Array<{ id: string; name: string; createdTime?: string }>>([]);
  const [dropboxFiles, setDropboxFiles] = useState<Array<{ path: string; name: string }>>([]);

  // Check URL Hash for OAuth Redirect tokens
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const params = new URLSearchParams(hash.substring(1));
      const token = params.get('access_token');
      const state = params.get('state');

      if (token) {
        if (state === 'dropbox') {
          setDropboxToken(token);
          localStorage.setItem('diwan_dropbox_token', token);
          setImportStatus('success');
          setImportReport('تم الاتصال بحسابك في Dropbox بنجاح! يمكنك الآن تصدير واستيراد بياناتك سحابيّاً.');
        } else {
          setGdriveToken(token);
          localStorage.setItem('diwan_gdrive_token', token);
          setImportStatus('success');
          setImportReport('تم الاتصال بحسابك في Google Drive بنجاح! يمكنك الآن تصدير واستيراد بياناتك سحابيّاً.');
        }
        // Remove hash from address bar for beauty
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      }
    }
  }, []);

  // Save config IDs
  const handleSaveConfig = () => {
    localStorage.setItem('diwan_gdrive_client_id', gdriveClientId);
    localStorage.setItem('diwan_dropbox_client_id', dropboxClientId);
    setImportStatus('success');
    setImportReport('تم حفظ معايير الاتصال والمفاتيح الخاصة بنجاح!');
  };

  // Google Drive OAuth Implicit Grand link
  const handleConnectGDrive = () => {
    const redirectUri = window.location.origin + window.location.pathname;
    const url = `https://accounts.google.com/o/oauth2/v2/auth?` +
      `client_id=${encodeURIComponent(gdriveClientId)}` +
      `&redirect_uri=${encodeURIComponent(redirectUri)}` +
      `&response_type=token` +
      `&scope=${encodeURIComponent('https://www.googleapis.com/auth/drive.file')}` +
      `&state=gdrive`;
      
    // Opening a popup or redirecting
    window.location.href = url;
  };

  // Dropbox OAuth Implicit Grand link
  const handleConnectDropbox = () => {
    const redirectUri = window.location.origin + window.location.pathname;
    const url = `https://www.dropbox.com/oauth2/authorize?` +
      `client_id=${encodeURIComponent(dropboxClientId)}` +
      `&redirect_uri=${encodeURIComponent(redirectUri)}` +
      `&response_type=token` +
      `&state=dropbox`;
      
    window.location.href = url;
  };

  // Disconnect Cloud connectors
  const handleDisconnect = (service: 'gdrive' | 'dropbox') => {
    if (service === 'gdrive') {
      setGdriveToken(null);
      localStorage.removeItem('diwan_gdrive_token');
      setGdriveFiles([]);
    } else {
      setDropboxToken(null);
      localStorage.removeItem('diwan_dropbox_token');
      setDropboxFiles([]);
    }
    setImportStatus('success');
    setImportReport(`تم إلغاء ربط مخزنك في ${service === 'gdrive' ? 'Google Drive' : 'Dropbox'} بأمان وسلام.`);
  };

  // Fetch GDrive files list
  const handleListGDriveFiles = async () => {
    if (!gdriveToken) return;
    setCloudLoading(true);
    setImportReport(null);
    try {
      const response = await fetch(
        `https://www.googleapis.com/drive/v3/files?q=name contains 'diwan_and_sleep' or name contains 'backup' or mimeType = 'application/json' or name contains '.txt'&fields=files(id, name, createdTime)`,
        {
          headers: {
            'Authorization': `Bearer ${gdriveToken}`
          }
        }
      );
      if (!response.ok) {
        throw new Error('يرجى التحقق من صلاحية الجلسة أو إعادة تسجيل الدخول المعتمد للـ API.');
      }
      const data = await response.json();
      setGdriveFiles(data.files || []);
      setImportStatus('success');
      setImportReport(`تم جلب مستندات وملفات النسخ في Google Drive بنجاح! إجمالي النسخ الموجودة: ${data.files?.length || 0}`);
    } catch (err: any) {
      setImportStatus('error');
      setImportReport(`تعذر جلب ملفات Google Drive: ${err.message || err}`);
    } finally {
      setCloudLoading(false);
    }
  };

  // Export/upload state to GDrive
  const handleGDriveExport = async () => {
    if (!gdriveToken) return;
    setCloudLoading(true);
    setImportReport(null);

    const backupObj: BackupData = {
      poems,
      sleepLogs,
      sleepGoal,
      tasks,
      notes,
      products,
      orders
    };

    const dateStr = new Date().toISOString().split('T')[0];
    const fileName = `diwan_and_sleep_backup_${dateStr}.json`;

    // Construct request according to Google Drive multipart upload requirements
    const metadata = {
      name: fileName,
      mimeType: 'application/json'
    };

    const boundary = 'foo_bar_boundary';
    const delimiter = `\r\n--${boundary}\r\n`;
    const closeDelimiter = `\r\n--${boundary}--`;

    const body =
      delimiter +
      'Content-Type: application/json; charset=UTF-8\r\n\r\n' +
      JSON.stringify(metadata) +
      delimiter +
      'Content-Type: application/json\r\n\r\n' +
      JSON.stringify(backupObj, null, 2) +
      closeDelimiter;

    try {
      const response = await fetch(
        'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart',
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${gdriveToken}`,
            'Content-Type': `multipart/related; boundary=${boundary}`
          },
          body: body
        }
      );

      if (!response.ok) throw new Error('فشلت عملية الرفع السحابي. تصريح الوصول قد انتهى.');

      const fileData = await response.json();
      setImportStatus('success');
      setImportReport(`تم بنجاح رفع وتزامن نسختك الاحتياطية الشاملة إلى حسابك في Google Drive! اسم الملف السحابي: "${fileName}" (المعرف: ${fileData.id})`);
      handleListGDriveFiles(); // refresh list
    } catch (err: any) {
      setImportStatus('error');
      setImportReport(`تعذر إرسال الملف السحابي إلى Google Drive: ${err.message || err}`);
    } finally {
      setCloudLoading(false);
    }
  };

  // Import specific file from GDrive
  const handleGDriveImport = async (fileId: string) => {
    if (!gdriveToken) return;
    setCloudLoading(true);
    setImportReport(null);
    try {
      // Find filename
      const fileInfo = gdriveFiles.find(f => f.id === fileId);
      const isJson = fileInfo?.name.endsWith('.json');

      const response = await fetch(
        `https://www.googleapis.com/drive/v3/files/${fileId}?alt=media`,
        {
          headers: {
            'Authorization': `Bearer ${gdriveToken}`
          }
        }
      );

      if (!response.ok) throw new Error('فشل تحميل الملف السحابي.');

      if (isJson) {
        const parsed: Partial<BackupData> = await response.json();
        restoreState(parsed);
      } else {
        // Plain text poem
        const textContent = await response.text();
        importTxtPoem(textContent, fileInfo?.name || 'قصيدة مستوردة من السحاب');
      }
    } catch (err: any) {
      setImportStatus('error');
      setImportReport(`فشل استيراد الملف السحابي: ${err.message || err}`);
    } finally {
      setCloudLoading(false);
    }
  };

  // List Dropbox Files
  const handleListDropboxFiles = async () => {
    if (!dropboxToken) return;
    setCloudLoading(true);
    setImportReport(null);
    try {
      const response = await fetch(
        'https://api.dropboxapi.com/2/files/list_folder',
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${dropboxToken}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            path: '',
            recursive: false,
            include_media_info: false,
            include_deleted: false,
            include_mounted_folders: true
          })
        }
      );

      if (!response.ok) throw new Error('فشلت جلسة Dropbox. يرجى توثيق الاتصال مجدداً.');
      const data = await response.json();
      
      const filtered = (data.entries || []).map((entry: any) => ({
        path: entry.path_lower,
        name: entry.name
      }));

      setDropboxFiles(filtered);
      setImportStatus('success');
      setImportReport(`تم قراءة مجلد السجل والنسخ بـ Dropbox للديوان بنجاح! عدد الملفات المتوفرة: ${filtered.length}`);
    } catch (err: any) {
      setImportStatus('error');
      setImportReport(`تعذر استعراض مجلدات Dropbox الخاص بك: ${err.message || err}`);
    } finally {
      setCloudLoading(false);
    }
  };

  // Export backup file into Dropbox
  const handleDropboxExport = async () => {
    if (!dropboxToken) return;
    setCloudLoading(true);
    setImportReport(null);

    const backupObj: BackupData = {
      poems,
      sleepLogs,
      sleepGoal,
      tasks,
      notes,
      products,
      orders
    };

    const dateStr = new Date().toISOString().split('T')[0];
    const path = `/diwan_and_sleep_backup_${dateStr}.json`;

    try {
      const response = await fetch(
        'https://content.dropboxapi.com/2/files/upload',
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${dropboxToken}`,
            'Dropbox-API-Arg': JSON.stringify({
              path: path,
              mode: 'overwrite',
              autorename: true,
              mute: false
            }),
            'Content-Type': 'application/octet-stream'
          },
          body: JSON.stringify(backupObj, null, 2)
        }
      );

      if (!response.ok) throw new Error('فشل الاتصال بـ Dropbox API لنقل محتويات النسخ الاحتياطي.');
      const resData = await response.json();
      
      setImportStatus('success');
      setImportReport(`تم بنجاح حفظ وتصدير نسختك الاحتياطية الشاملة إلى سحابة Dropbox! المسار السحابي للملف: "${resData.path_display}"`);
      handleListDropboxFiles(); // Update list
    } catch (err: any) {
      setImportStatus('error');
      setImportReport(`فشل تصدير ملف Dropbox: ${err.message || err}`);
    } finally {
      setCloudLoading(false);
    }
  };

  // Download and import specific backup from Dropbox
  const handleDropboxImport = async (filePath: string) => {
    if (!dropboxToken) return;
    setCloudLoading(true);
    setImportReport(null);
    try {
      const isJson = filePath.endsWith('.json');

      const response = await fetch(
        'https://content.dropboxapi.com/2/files/download',
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${dropboxToken}`,
            'Dropbox-API-Arg': JSON.stringify({
              path: filePath
            })
          }
        }
      );

      if (!response.ok) throw new Error('فشل جلب وتنزيل ملف النسخة الخاص بك من سحابة Dropbox.');

      if (isJson) {
        const parsed: Partial<BackupData> = await response.json();
        restoreState(parsed);
      } else {
        const textContent = await response.text();
        const baseName = filePath.split('/').pop() || 'مستوردة سحابياً';
        importTxtPoem(textContent, baseName);
      }
    } catch (err: any) {
      setImportStatus('error');
      setImportReport(`تعذر استيراد الملف من Dropbox: ${err.message || err}`);
    } finally {
      setCloudLoading(false);
    }
  };

  // Common state restorator
  const restoreState = (parsed: Partial<BackupData>) => {
    let poemsAdded = 0;
    let sleepAdded = 0;
    let tasksAdded = 0;
    let notesAdded = 0;
    let productsAdded = 0;
    let ordersAdded = 0;

    if (parsed.poems && Array.isArray(parsed.poems)) {
      setPoems(prev => {
        const existingIds = new Set(prev.map(p => p.id));
        const newItems = parsed.poems!.filter(p => !existingIds.has(p.id));
        poemsAdded = newItems.length;
        return [...newItems, ...prev];
      });
    }

    if (parsed.sleepLogs && Array.isArray(parsed.sleepLogs)) {
      setSleepLogs(prev => {
        const existingIds = new Set(prev.map(l => l.id));
        const newItems = parsed.sleepLogs!.filter(l => !existingIds.has(l.id));
        sleepAdded = newItems.length;
        return [...newItems, ...prev];
      });
    }

    if (parsed.sleepGoal) {
      setSleepGoal(parsed.sleepGoal);
    }

    if (parsed.tasks && Array.isArray(parsed.tasks)) {
      setTasks(prev => {
        const existingIds = new Set(prev.map(t => t.id));
        const newItems = parsed.tasks!.filter(t => !existingIds.has(t.id));
        tasksAdded = newItems.length;
        return [...newItems, ...prev];
      });
    }

    if (parsed.notes && Array.isArray(parsed.notes)) {
      setNotes(prev => {
        const existingIds = new Set(prev.map(n => n.id));
        const newItems = parsed.notes!.filter(n => !existingIds.has(n.id));
        notesAdded = newItems.length;
        return [...newItems, ...prev];
      });
    }

    if (parsed.products && Array.isArray(parsed.products)) {
      setProducts(prev => {
        const existingIds = new Set(prev.map(p => p.id));
        const newItems = parsed.products!.filter(p => !existingIds.has(p.id));
        productsAdded = newItems.length;
        return [...newItems, ...prev];
      });
    }

    if (parsed.orders && Array.isArray(parsed.orders)) {
      setOrders(prev => {
        const existingIds = new Set(prev.map(o => o.id));
        const newItems = parsed.orders!.filter(o => !existingIds.has(o.id));
        ordersAdded = newItems.length;
        return [...newItems, ...prev];
      });
    }

    setImportStatus('success');
    setImportReport(`تم بنجاح نخل وتأمين واستيراد نسختك الاحتياطية السحابية الشاملة! تم دمج الآتي:
    - ${poemsAdded} قصيدة عربية فريدة في الديوان.
    - ${sleepAdded} سجل ليالي وساعات النوم الموازية.
    - ${tasksAdded} مهمة منسقة وجديدة بجدول الأعمال اليومية.
    - ${notesAdded} خواطر وسجلات مضافة بالدفتر.
    - ${productsAdded} كتاب جديد مدرج بالرفوف.
    - ${ordersAdded} صفقات وطلبيات جارية بالسوق.`);
  };

  // Convert plain text verses
  const importTxtPoem = (content: string, fileName: string) => {
    const lines = content.split('\n').map(l => l.trim()).filter(l => l.length > 0);
    const parsedVerses: Verse[] = [];
    
    let titleCandidate = fileName.replace('.txt', '');

    lines.forEach((line, i) => {
      let sadr = '';
      let ajuz = '';

      if (line.includes('...')) {
        const parts = line.split('...');
        sadr = parts[0]?.trim() || '';
        ajuz = parts[1]?.trim() || '';
      } else if (line.includes('\t')) {
        const parts = line.split('\t');
        sadr = parts[0]?.trim() || '';
        ajuz = parts[1]?.trim() || '';
      } else if (line.includes('   ')) {
        const parts = line.split('   ');
        sadr = parts[0]?.trim() || '';
        ajuz = parts[1]?.trim() || '';
      } else if (line.includes('*')) {
        const parts = line.split('*');
        sadr = parts[0]?.trim() || '';
        ajuz = parts[1]?.trim() || '';
      } else {
        sadr = line;
        ajuz = '(أكمل العجز)';
      }

      parsedVerses.push({
        id: Math.random().toString(36).substring(2, 9) + '-' + i,
        sadr,
        ajuz,
        order: i + 1
      });
    });

    const newlyImportedPoem: Poem = {
      id: Math.random().toString(36).substring(2, 9),
      title: titleCandidate,
      description: 'مستوردة من مستندات التخزين السحابي بأبيات الصدر والعجز الموزونة.',
      category: 'عام',
      poet: 'مجهول (سحابي)',
      verses: parsedVerses,
      alignmentStyle: 'centered',
      fontFamily: 'Amiri',
      fontSize: 'lg',
      borderColor: 'border-amber-700/30',
      createdAt: new Date().toISOString()
    };

    setPoems([newlyImportedPoem, ...poems]);
    setImportStatus('success');
    setImportReport(`تم بنجاح تحليل واستيراد ملف القصيدة النصية من السحاب!
    - عنوان القصيدة: "${titleCandidate}"
    - مجموع الأبيات: ${parsedVerses.length} بيت مدمج.`);
  };

  // Download local state as file
  const handleExportBackup = () => {
    const backupObj: BackupData = {
      poems,
      sleepLogs,
      sleepGoal,
      tasks,
      notes,
      products,
      orders
    };

    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(backupObj, null, 2));
    const downloadAnchor = document.createElement('a');
    const dateStr = new Date().toISOString().split('T')[0];
    
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `نسخة_احتياطية_الديوان_والمنام_${dateStr}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();

    setImportStatus('success');
    setImportReport('تم تصدير ملف النسخة الاحتياطية الشاملة لجميع بياناتك بنجاح! يمكنك الاحتفاظ به على جهازك لاسترجاعه لاحقاً.');
  };

  // Process uploaded local file
  const processFile = (file: File) => {
    const reader = new FileReader();
    const isJson = file.name.endsWith('.json');
    const isTxt = file.name.endsWith('.txt');

    if (!isJson && !isTxt) {
      setImportStatus('error');
      setImportReport('صيغة الملف غير مدعومة! يرجى رفع ملف بصيغة .json للنسخ الاحتياطي، أو ملف .txt للقصائد النصية.');
      return;
    }

    reader.onload = (e) => {
      const content = e.target?.result as string;
      if (!content) return;

      if (isJson) {
        try {
          const parsed: Partial<BackupData> = JSON.parse(content);
          restoreState(parsed);
        } catch (error) {
          setImportStatus('error');
          setImportReport('فشل في معالجة ملف النسخ الاحتياطي! تأكد من أن الملف بصيغة JSON صحيحة وغير تالفة.');
        }
      } else if (isTxt) {
        importTxtPoem(content, file.name);
      }
    };

    reader.readAsText(file);
  };

  // Drag handlers
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const [showBackupGuide, setShowBackupGuide] = useState(false);

  return (
    <div id="backup-and-import-root" className="space-y-6" dir="rtl">
      
      {/* Top Banner & Cloud Storage Summary */}
      <div className="bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-900 text-white rounded-3xl p-6 shadow-xl border border-emerald-800/40 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-500/10 via-transparent to-transparent pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-emerald-500/20 text-emerald-300 text-xs font-bold px-3 py-1 rounded-full border border-emerald-400/30 flex items-center gap-1.5">
                <Cloud className="w-3.5 h-3.5 text-emerald-400" />
                مركز النسخ الاحتياطي والمزامن السحابية
              </span>
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">
              حفظ واسترجاع البيانات والربط مع Google Drive و Dropbox
            </h2>
            <p className="text-emerald-200/80 text-sm mt-1 max-w-2xl">
              احمِ كل قصائدك وسجلات نومك ومهامك بإنشاء نسخة احتياطية فورية أو ربطها مباشرة بسحابتك الخاصة بكل سهولة ويسر.
            </p>
          </div>

          <button
            onClick={() => setShowBackupGuide(!showBackupGuide)}
            className="px-3.5 py-2 bg-emerald-900/60 hover:bg-emerald-900 border border-emerald-700/60 text-emerald-200 rounded-xl text-xs font-bold transition flex items-center gap-2 cursor-pointer shrink-0"
          >
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>{showBackupGuide ? 'إغلاق الشروحات' : 'دليل النسخ والاستعادة 💡'}</span>
          </button>
        </div>
      </div>

      {/* Explanatory Guide Card */}
      {showBackupGuide && (
        <div className="bg-emerald-950/40 border border-emerald-800/60 rounded-2xl p-5 text-slate-200 space-y-3 shadow-md text-xs">
          <div className="flex items-center justify-between font-bold border-b border-emerald-800/40 pb-2">
            <span className="text-emerald-300 font-serif text-sm flex items-center gap-1.5">
              <Cloud className="w-4 h-4 text-emerald-400" />
              تسهيلات وطريقة النسخ الاحتياطي والاستعادة السحابية:
            </span>
            <span className="text-[10px] bg-emerald-900/80 px-2 py-0.5 rounded text-emerald-300 font-mono">Backup Guide</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="bg-slate-900/60 p-3 rounded-xl border border-emerald-900/40 space-y-1">
              <span className="font-bold text-emerald-400 block font-serif">1. التصدير الفوري المحلي (JSON)</span>
              <p className="text-slate-300 leading-normal text-[11px]">
                احفظ جميع بياناتك (قصائد، نوم، مهام، كتب) في ملف محلي واحد آمن على جهازك بنقرة زر واحدة.
              </p>
            </div>
            <div className="bg-slate-900/60 p-3 rounded-xl border border-emerald-900/40 space-y-1">
              <span className="font-bold text-amber-400 block font-serif">2. استيراد الملفات بالنقر أو السحب</span>
              <p className="text-slate-300 leading-normal text-[11px]">
                اسحب ملفات النسخ الاحتياطي JSON أو الملفات النصية TXT لدمجها تلقائياً مع بياناتك دون تكرار.
              </p>
            </div>
            <div className="bg-slate-900/60 p-3 rounded-xl border border-emerald-900/40 space-y-1">
              <span className="font-bold text-sky-400 block font-serif">3. المزامنة الذكية مع Google Drive & Dropbox</span>
              <p className="text-slate-300 leading-normal text-[11px]">
                ربط حسابات التخزين السحابي الخاصة بك لتصفح واستيراد نسخك الاحتياطية مباشرة عبر الإنترنت.
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      
      {/* 1. Downloader / Backup package Panel (5 columns) */}
      <div className="lg:col-span-4 bg-white border border-stone-200 rounded-2xl shadow-sm p-6 flex flex-col justify-between">
        <div>
          <h3 className="font-bold text-stone-855 text-stone-800 text-base mb-1.5 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-700" />
            حفظ النسخ الاحتياطية الشاملة
          </h3>
          <p className="text-xs text-stone-500 mb-4 leading-relaxed font-sans">
            من الجيد دائماً ترحيل وحفظ بياناتك بشكل منتظم لتفادي ضياع قصائد الأبيات أو مفكرتك. يتيح لك الزر بالأسفل تحميل نسخة احتياطية مباشرة على قرصك التخزيني.
          </p>

          <div className="bg-stone-50/50 border border-stone-150 rounded-xl p-4 mb-6 space-y-2 text-xs font-bold text-stone-700 font-sans">
            <span className="block text-stone-400 text-[10px] pb-1 border-b border-stone-100 mb-1">محتويات النسخة المحزّمة حاليّاً:</span>
            <div className="flex justify-between">
              <span>أشعار وقصائد ديوانك:</span>
              <span className="text-amber-800 font-mono">{poems.length} قصيدة</span>
            </div>
            <div className="flex justify-between">
              <span>سجلات ليالي النوم المفصّلة:</span>
              <span className="text-emerald-800 font-mono">{sleepLogs.length} ليلة</span>
            </div>
            <div className="flex justify-between">
              <span>قائمة المهام والواجبات اليومية:</span>
              <span className="text-rose-800 font-mono">{tasks.length} مهمة</span>
            </div>
            <div className="flex justify-between">
              <span>الملاحظات والخوّاطر المحفوظة:</span>
              <span className="text-indigo-800 font-mono">{notes.length} مسودة</span>
            </div>
            <div className="flex justify-between">
              <span>الكتب والطلبات بالمتجر:</span>
              <span className="text-sky-700 font-mono">{products.length} كتابًا / {orders.length} طلبية</span>
            </div>
          </div>
        </div>

        <button
          onClick={handleExportBackup}
          className="w-full flex items-center justify-center gap-2 py-3 bg-emerald-750 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold shadow-xs transition duration-200 cursor-pointer"
        >
          <Download className="w-4 h-4" />
          تحميل وتصدير للقرص المحلي (.json)
        </button>
      </div>

      {/* 2. Drag & Drop File Importer (4 columns) */}
      <div className="lg:col-span-4 bg-white border border-stone-200 rounded-2xl shadow-sm p-6 flex flex-col justify-between min-h-[350px]">
        <div>
          <h3 className="font-bold text-stone-850 text-stone-800 text-base mb-1.5 flex items-center gap-2">
            <Upload className="w-5 h-5 text-amber-700" />
            استيراد ملفات محليّة
          </h3>
          <p className="text-xs text-stone-500 mb-4 leading-relaxed font-sans">
            اسحب ملفات النسخة الاحتياطية (`.json`) لتنزيلها بالكامل، أو ارفع مسودة قصيدة نصية (`.txt`) ليقوم البرنامج بفرزها وتنسيق صدرها وعجزها فوراً.
          </p>

          <input
            type="file"
            ref={fileInputRef}
            onChange={(e) => e.target.files && e.target.files[0] && processFile(e.target.files[0])}
            accept=".json,.txt"
            className="hidden"
          />

          <div
            onDragEnter={handleDrag}
            onDragOver={handleDrag}
            onDragLeave={handleDrag}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`border-2 border-dashed rounded-xl p-6 flex flex-col items-center justify-center text-center cursor-pointer transition-all h-36 md:h-40 ${
              dragActive 
                ? 'border-amber-500 bg-amber-50/20' 
                : 'border-stone-250 hover:border-amber-400 bg-stone-50/40 hover:bg-amber-50/5'
            }`}
          >
            <FolderOpen className={`w-8 h-8 mb-2 ${dragActive ? 'text-amber-500 animate-bounce' : 'text-stone-455 text-stone-400'}`} />
            <p className="text-xs font-bold text-stone-800 mb-1">
              انقر أو اسحب الملفات هنا
            </p>
            <p className="text-[10px] text-stone-400">
              يقبل ملفات النسخ الشاملة والقصائد المكتوبة
            </p>
          </div>
        </div>

        {importReport && !cloudLoading && (
          <div className={`mt-3 p-3 border rounded-xl flex items-start gap-2 text-[11px] ${
            importStatus === 'success' 
              ? 'bg-emerald-50 text-emerald-950 border-emerald-250' 
              : 'bg-red-50 text-red-950 border-red-200'
          }`}>
            <Info className="w-4 h-4 text-slate-600 shrink-0 mt-0.5" />
            <div className="whitespace-pre-wrap leading-relaxed font-semibold flex-1">
              {importReport}
            </div>
            <button onClick={() => setImportReport(null)} className="text-stone-400 hover:text-stone-605 text-[10px]">✕</button>
          </div>
        )}
      </div>

      {/* 3. Cloud Synchronization Board (4 columns) */}
      <div className="lg:col-span-4 bg-white border border-stone-250 border-stone-200 rounded-2xl shadow-sm p-6 flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-center mb-1.5 border-b border-slate-100 pb-2">
            <h3 className="font-bold text-stone-850 text-stone-800 text-base flex items-center gap-2">
              <Cloud className="w-5 h-5 text-sky-655 text-sky-600" />
              النسخ الاحتياطي السحابي
            </h3>
            <button
              onClick={() => setShowConfig(!showConfig)}
              className="p-1 text-slate-500 hover:bg-slate-100 rounded-lg"
              title="خصائص الاتصال بالـ API"
            >
              <Settings className="w-4 h-4 text-slate-400" />
            </button>
          </div>

          <p className="text-xs text-stone-500 mb-3 leading-relaxed font-sans font-light">
            اربط مستودعك الآمن مباشرة بـ Google Drive أو Dropbox للتزامن والحفظ التلقائي أو استرجاع قصائدك ومدوناتك.
          </p>

          {/* Config form expandable */}
          {showConfig && (
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 mb-3 text-xs space-y-2 font-sans-important">
              <span className="block font-bold text-slate-600 text-[10px]">مفاتيح توثيق الاتصال بالعملاء (Implicit Flow):</span>
              <div>
                <label className="block text-[9px] text-slate-500">Google Client ID:</label>
                <input
                  type="text"
                  value={gdriveClientId}
                  onChange={(e) => setGdriveClientId(e.target.value)}
                  className="w-full px-2 py-1 bg-white border border-slate-200 rounded font-mono text-[9px] mt-0.5"
                />
              </div>
              <div>
                <label className="block text-[9px] text-slate-500">Dropbox App Key:</label>
                <input
                  type="text"
                  value={dropboxClientId}
                  onChange={(e) => setDropboxClientId(e.target.value)}
                  className="w-full px-2 py-1 bg-white border border-slate-200 rounded font-mono text-[9px] mt-0.5"
                />
              </div>
              <button
                onClick={handleSaveConfig}
                className="w-full py-1 bg-slate-900 border border-slate-900 hover:bg-slate-800 text-white rounded text-[10px] font-bold"
              >
                تطبيق وحفظ الإعدادات
              </button>
            </div>
          )}

          {/* Active Cloud Connections list */}
          <div className="space-y-3">
            
            {/* Google Drive Status & Trigger */}
            <div className="border border-slate-150 p-3 rounded-xl bg-slate-50/40">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold flex items-center gap-1">
                  <span className={`w-2 h-2 rounded-full ${gdriveToken ? 'bg-emerald-500' : 'bg-slate-350'}`} />
                  Google Drive
                </span>
                
                {gdriveToken ? (
                  <div className="flex gap-1">
                    <button
                      onClick={handleGDriveExport}
                      disabled={cloudLoading}
                      className="px-2 py-1 text-[11px] bg-slate-100 hover:bg-slate-200 rounded font-semibold text-sky-750 cursor-pointer"
                    >
                      مزامنة ورفع
                    </button>
                    <button
                      onClick={handleListGDriveFiles}
                      disabled={cloudLoading}
                      className="px-2 py-1 text-[11px] bg-slate-100 hover:bg-slate-200 rounded font-semibold text-slate-600 cursor-pointer"
                    >
                      استعراض
                    </button>
                    <button
                      onClick={() => handleDisconnect('gdrive')}
                      className="px-1.5 py-1 text-[11px] text-red-500 hover:bg-red-50 rounded"
                      title="قطع الاتصال"
                    >
                      ✕
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={handleConnectGDrive}
                    className="px-2 py-1 bg-slate-900 text-slate-105 border border-slate-900 font-bold hover:bg-slate-800 text-[10px] text-white rounded"
                  >
                    ربط وتخويل لـ GDrive
                  </button>
                )}
              </div>

              {/* GDrive file list dropdown */}
              {gdriveFiles.length > 0 && (
                <div className="mt-2.5 pt-2.5 border-t border-slate-200/50">
                  <span className="block text-[9px] text-slate-400 font-bold mb-1">اختر ملفاً لاستعادته من سحابة Google:</span>
                  <select
                    onChange={(e) => e.target.value && handleGDriveImport(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded p-1 text-[10px] text-slate-705 font-mono"
                  >
                    <option value="">-- اختر ملفاً للاستيراد --</option>
                    {gdriveFiles.map(file => (
                      <option key={file.id} value={file.id}>
                        {file.name} ({new Date(file.createdTime || '').toLocaleDateString('ar-EG', {month: 'numeric', day: 'numeric'})})
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            {/* Dropbox Status & Trigger */}
            <div className="border border-slate-150 p-3 rounded-xl bg-slate-50/40">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold flex items-center gap-1">
                  <span className={`w-2 h-2 rounded-full ${dropboxToken ? 'bg-emerald-500' : 'bg-slate-350'}`} />
                  Dropbox API
                </span>

                {dropboxToken ? (
                  <div className="flex gap-1">
                    <button
                      onClick={handleDropboxExport}
                      disabled={cloudLoading}
                      className="px-2 py-1 text-[11px] bg-slate-100 hover:bg-slate-200 rounded font-semibold text-sky-755 cursor-pointer"
                    >
                      مزامنة ورفع
                    </button>
                    <button
                      onClick={handleListDropboxFiles}
                      disabled={cloudLoading}
                      className="px-2 py-1 text-[11px] bg-slate-100 hover:bg-slate-200 rounded font-semibold text-slate-600 cursor-pointer"
                    >
                      استعراض
                    </button>
                    <button
                      onClick={() => handleDisconnect('dropbox')}
                      className="px-1.5 py-1 text-[11px] text-red-500 hover:bg-red-50 rounded"
                    >
                      ✕
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={handleConnectDropbox}
                    className="px-2 py-1 bg-slate-900 border border-slate-900 text-slate-105 font-bold hover:bg-slate-800 text-[10px] text-white rounded"
                  >
                    ربط وتخويل لـ Dropbox
                  </button>
                )}
              </div>

              {/* Dropbox file select */}
              {dropboxFiles.length > 0 && (
                <div className="mt-2.5 pt-2.5 border-t border-slate-200/50">
                  <span className="block text-[9px] text-slate-400 font-bold mb-1">اختر ملفاً لاستعادته من سحابة Dropbox:</span>
                  <select
                    onChange={(e) => e.target.value && handleDropboxImport(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded p-1 text-[10px] text-slate-705 font-mono"
                  >
                    <option value="">-- اختر ملفاً للاستيراد --</option>
                    {dropboxFiles.map(file => (
                      <option key={file.path} value={file.path}>
                        {file.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Loading Spinner during cloud processes */}
        {cloudLoading && (
          <div className="flex items-center justify-center gap-1.5 text-xs text-amber-800 py-2 border-t border-slate-100 mt-2 font-semibold">
            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
            <span>يجري تفعيل وإجراء الإجراء السحابي الآن...</span>
          </div>
        )}
      </div>

      {/* 4. Global Deletion & Advanced Control Panel */}
      <div className="lg:col-span-12 bg-white border border-rose-200 rounded-2xl shadow-sm p-5 md:p-6 space-y-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-rose-100 pb-4">
          <div>
            <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
              <Trash2 className="w-5 h-5 text-rose-600 animate-pulse animate-duration-1000" />
              <span>لوحة الممحاة الشاملة والتحكم المتقدم بالبيانات</span>
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              أنت المتحكم المطلق! يمكنك تصفية وحذف أي عنصر مضاف للمنصة (أشعار، سجلات نوم، مهام، مذكرات، منتجات، أو طلبيات مبيعات) أو مسح البيانات نهائياً.
            </p>
          </div>
          
          <div>
            <button
              onClick={() => {
                if (confirm('هل ترغب فعلاً في حذف كافة بيانات الموقع وتصفيرها بالكامل؟ هذا الإجراء فوري ولا يمكن التراجع عنه.')) {
                  setPoems([]);
                  setSleepLogs([]);
                  setTasks([]);
                  setNotes([]);
                  setProducts([]);
                  setOrders([]);
                  localStorage.clear();
                  alert('تم إبادة كافة محتويات الموقع بالكامل وتصفيره بنجاح!');
                }
              }}
              className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-black shadow-md transition duration-200 cursor-pointer flex items-center gap-1.5"
            >
              <Trash2 className="w-4 h-4" />
              إبادة كافة البيانات وتصفير الموقع 🔥
            </button>
          </div>
        </div>

        {/* Quick modules clear badges */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
          <div className="p-3 bg-sky-50/40 border border-sky-100 rounded-xl text-center space-y-1">
            <span className="text-[10px] text-slate-400 font-bold block">ديوان القصائد</span>
            <span className="text-sm font-black text-sky-700 block">{poems.length} قصيدة</span>
            <button
              onClick={() => { if (confirm('هل تود حذف كل قصائد الديوان بالكامل؟')) setPoems([]); }}
              className="text-[9.5px] font-black text-rose-600 hover:underline block mx-auto pt-1 cursor-pointer"
            >
              تصفير الوحدة ✕
            </button>
          </div>
          
          <div className="p-3 bg-purple-50/40 border border-purple-100 rounded-xl text-center space-y-1">
            <span className="text-[10px] text-slate-400 font-bold block">سجلات النوم</span>
            <span className="text-sm font-black text-purple-700 block">{sleepLogs.length} ليلة</span>
            <button
              onClick={() => { if (confirm('هل تود حذف كل سجلات ليالي النوم بالكامل؟')) setSleepLogs([]); }}
              className="text-[9.5px] font-black text-rose-600 hover:underline block mx-auto pt-1 cursor-pointer"
            >
              تصفير الوحدة ✕
            </button>
          </div>

          <div className="p-3 bg-emerald-50/40 border border-emerald-100 rounded-xl text-center space-y-1">
            <span className="text-[10px] text-slate-400 font-bold block">المهام اليومية</span>
            <span className="text-sm font-black text-emerald-700 block">{tasks.length} مهمة</span>
            <button
              onClick={() => { if (confirm('هل تود تصفير كافة مهام وجدول اليوم الشامل؟')) setTasks([]); }}
              className="text-[9.5px] font-black text-rose-600 hover:underline block mx-auto pt-1 cursor-pointer"
            >
              تصفير الوحدة ✕
            </button>
          </div>

          <div className="p-3 bg-amber-50/40 border border-amber-100 rounded-xl text-center space-y-1">
            <span className="text-[10px] text-slate-400 font-bold block">الخواطر والمفكرة</span>
            <span className="text-sm font-black text-amber-700 block">{notes.length} خاطرة</span>
            <button
              onClick={() => { if (confirm('هل تود تصفير كافة الخواطر واليوميات بالكامل؟')) setNotes([]); }}
              className="text-[9.5px] font-black text-rose-600 hover:underline block mx-auto pt-1 cursor-pointer"
            >
              تصفير الوحدة ✕
            </button>
          </div>

          <div className="p-3 bg-pink-50/40 border border-pink-100 rounded-xl text-center space-y-1">
            <span className="text-[10px] text-slate-400 font-bold block">كتب سوق الكتاب</span>
            <span className="text-sm font-black text-pink-700 block">{products.length} كتابًا</span>
            <button
              onClick={() => { if (confirm('هل تود حذف كافة المنتجات والكتب من السوق؟')) setProducts([]); }}
              className="text-[9.5px] font-black text-rose-600 hover:underline block mx-auto pt-1 cursor-pointer"
            >
              تصفير الوحدة ✕
            </button>
          </div>

          <div className="p-3 bg-indigo-50/40 border border-indigo-100 rounded-xl text-center space-y-1">
            <span className="text-[10px] text-slate-400 font-bold block">طلبات الشراء</span>
            <span className="text-sm font-black text-indigo-700 block">{orders.length} طلبية</span>
            <button
              onClick={() => { if (confirm('هل تود تصفير سجلات مبيعات سوق الكتاب بالكامل؟')) setOrders([]); }}
              className="text-[9.5px] font-black text-rose-600 hover:underline block mx-auto pt-1 cursor-pointer"
            >
              تصفير الوحدة ✕
            </button>
          </div>
        </div>

        {/* Detailed items management list */}
        <div className="border border-slate-200 rounded-xl overflow-hidden bg-slate-50/30">
          <div className="bg-slate-100 p-3 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-slate-250">
            <span className="text-xs font-black text-slate-800 font-serif">البحث المفصل لحذف أي عنصر بعينه على الفور:</span>
            <input
              type="text"
              placeholder="ابحث بالعنوان، الكاتب، المحتوى، التاريخ أو التفاصيل..."
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              className="bg-white border border-slate-300 rounded-xl px-3 py-1.5 text-xs text-slate-800 w-full sm:w-80 font-medium focus:ring-1 focus:ring-rose-500 focus:outline-none"
            />
          </div>

          <div className="max-h-[340px] overflow-y-auto divide-y divide-slate-150 p-1.5 space-y-1 scrollbar-thin">
            {/* Poems Rendering */}
            {poems.filter(p => !searchFilter || p.title.toLowerCase().includes(searchFilter.toLowerCase()) || p.poet.toLowerCase().includes(searchFilter.toLowerCase()) || (p.category && p.category.toLowerCase().includes(searchFilter.toLowerCase()))).map(item => (
              <div key={item.id} className="flex justify-between items-center p-2 hover:bg-rose-500/5 rounded-lg transition text-xs">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="px-1.5 py-0.5 bg-sky-100 text-sky-800 text-[9px] font-bold rounded-md shrink-0">📖 قصيدة</span>
                  <span className="font-serif font-black text-slate-850 truncate">{item.title}</span>
                  <span className="text-slate-400 text-[10px] truncate hidden md:inline">للشاعر {item.poet} ({item.category})</span>
                </div>
                <button
                  onClick={() => { if (confirm(`حذف قصيدة "${item.title}" نهائياً؟`)) setPoems(poems.filter(p => p.id !== item.id)); }}
                  className="p-1 text-rose-500 hover:bg-rose-50 rounded shrink-0 cursor-pointer"
                  title="حذف نهائي"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}

            {/* Sleep Logs Rendering */}
            {sleepLogs.filter(s => !searchFilter || s.date.includes(searchFilter) || (s.notes && s.notes.toLowerCase().includes(searchFilter.toLowerCase()))).map(item => (
              <div key={item.id} className="flex justify-between items-center p-2 hover:bg-rose-500/5 rounded-lg transition text-xs">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="px-1.5 py-0.5 bg-purple-100 text-purple-800 text-[9px] font-bold rounded-md shrink-0">🌙 نوم</span>
                  <span className="font-mono font-bold text-slate-800 shrink-0">{item.date}</span>
                  <span className="text-slate-400 text-[10px] truncate">المدة: {item.duration} س (التقييم: {item.quality}★)</span>
                </div>
                <button
                  onClick={() => { if (confirm(`حذف سجل ليلة ${item.date}؟`)) setSleepLogs(sleepLogs.filter(s => s.id !== item.id)); }}
                  className="p-1 text-rose-500 hover:bg-rose-50 rounded shrink-0 cursor-pointer"
                  title="حذف نهائي"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}

            {/* Tasks Rendering */}
            {tasks.filter(t => !searchFilter || t.title.toLowerCase().includes(searchFilter.toLowerCase()) || (t.description && t.description.toLowerCase().includes(searchFilter.toLowerCase()))).map(item => (
              <div key={item.id} className="flex justify-between items-center p-2 hover:bg-rose-500/5 rounded-lg transition text-xs">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="px-1.5 py-0.5 bg-emerald-100 text-emerald-800 text-[9px] font-bold rounded-md shrink-0">📋 مهمة</span>
                  <span className="font-bold text-slate-800 truncate">{item.title}</span>
                  <span className="text-slate-400 text-[10px] truncate hidden sm:inline">| الاستحقاق: {item.dueDate} ({item.priority})</span>
                </div>
                <button
                  onClick={() => { if (confirm(`حذف المهمة "${item.title}"؟`)) setTasks(tasks.filter(t => t.id !== item.id)); }}
                  className="p-1 text-rose-500 hover:bg-rose-50 rounded shrink-0 cursor-pointer"
                  title="حذف نهائي"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}

            {/* Notes Rendering */}
            {notes.filter(n => !searchFilter || n.title.toLowerCase().includes(searchFilter.toLowerCase()) || n.content.toLowerCase().includes(searchFilter.toLowerCase())).map(item => (
              <div key={item.id} className="flex justify-between items-center p-2 hover:bg-rose-500/5 rounded-lg transition text-xs">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="px-1.5 py-0.5 bg-amber-100 text-amber-800 text-[9px] font-bold rounded-md shrink-0">✍️ خاطرة</span>
                  <span className="font-bold text-slate-800 truncate">{item.title}</span>
                  <span className="text-slate-400 text-[10px] truncate">| {item.category}</span>
                </div>
                <button
                  onClick={() => { if (confirm(`حذف الخاطرة "${item.title}"؟`)) setNotes(notes.filter(n => n.id !== item.id)); }}
                  className="p-1 text-rose-500 hover:bg-rose-50 rounded shrink-0 cursor-pointer"
                  title="حذف نهائي"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}

            {/* Products Rendering */}
            {products.filter(p => !searchFilter || p.title.toLowerCase().includes(searchFilter.toLowerCase()) || p.author.toLowerCase().includes(searchFilter.toLowerCase())).map(item => (
              <div key={item.id} className="flex justify-between items-center p-2 hover:bg-rose-500/5 rounded-lg transition text-xs">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="px-1.5 py-0.5 bg-pink-100 text-pink-800 text-[9px] font-bold rounded-md shrink-0">📚 كتاب</span>
                  <span className="font-serif font-black text-slate-800 truncate">{item.title}</span>
                  <span className="text-slate-400 text-[10px] truncate hidden sm:inline">للأديب {item.author} ({item.price} ليرة)</span>
                </div>
                <button
                  onClick={() => { if (confirm(`حذف كتاب "${item.title}" من السوق؟`)) setProducts(products.filter(p => p.id !== item.id)); }}
                  className="p-1 text-rose-500 hover:bg-rose-50 rounded shrink-0 cursor-pointer"
                  title="حذف نهائي"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}

            {/* Orders Rendering */}
            {orders.filter(o => !searchFilter || o.customerName.toLowerCase().includes(searchFilter.toLowerCase()) || o.status.toLowerCase().includes(searchFilter.toLowerCase())).map(item => (
              <div key={item.id} className="flex justify-between items-center p-2 hover:bg-rose-500/5 rounded-lg transition text-xs">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="px-1.5 py-0.5 bg-indigo-100 text-indigo-800 text-[9px] font-bold rounded-md shrink-0">🧾 طلبية</span>
                  <span className="font-bold text-slate-800 truncate">{item.customerName}</span>
                  <span className="text-slate-400 text-[10px] shrink-0">({item.totalAmount} ليرة) - {item.status}</span>
                </div>
                <button
                  onClick={() => { if (confirm(`حذف طلبية العميل "${item.customerName}" نهائياً؟`)) setOrders(orders.filter(o => o.id !== item.id)); }}
                  className="p-1 text-rose-500 hover:bg-rose-50 rounded shrink-0 cursor-pointer"
                  title="حذف نهائي"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}

            {poems.length === 0 && sleepLogs.length === 0 && tasks.length === 0 && notes.length === 0 && products.length === 0 && orders.length === 0 && (
              <div className="text-center py-8 text-slate-400 font-serif italic text-xs">
                جميع الوحدات مصفّرة وخالية من أي سجلات حالياً!
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Guide details bottom banner */}
      <div className="lg:col-span-12 bg-amber-50/40 border border-amber-250 rounded-2xl p-5 flex items-start gap-4">
        <div className="p-2 bg-amber-100 rounded-xl text-amber-700 shrink-0">
          <Info className="w-5 h-5" />
        </div>
        <div className="text-right">
          <h4 className="font-bold text-stone-850 text-xs mb-1.5 font-sans">دليل صياغة ملفات القصائد وملاحظات السحاب:</h4>
          <ul className="list-disc list-inside text-[11px] text-stone-605 space-y-1 pr-1 font-serif">
            <li>البرنامج يدعم الاستيراد التلقائي للبيانات الشاملة أو القصائد الفردية كملفات `.txt` عادية.</li>
            <li>لأننا نقدر الحماية الكاملة لخصوصيتك، فإن جميع تخويلات السحاب (Access Tokens) والمفاتيح التي تدرجها تُحفظ **محليّاً وجانبيّاً في متصفحك فقط** ولا يتم مشاركتها أو معالجتها بأي خادم وسيط.</li>
            <li>تأكد من سماح متصفحك بالـ Popups والنوافذ المنبثقة لإكمال تخويل Google Drive أو Dropbox بنجاح في الإطار التجريبي.</li>
          </ul>
        </div>
      </div>

      </div>
    </div>
  );
}
