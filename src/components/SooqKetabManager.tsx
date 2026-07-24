import React, { useState, useEffect } from 'react';
import { BookProduct, BookOrder, BookOrderItem } from '../types';
import { 
  Plus, 
  Trash2, 
  Edit, 
  Search, 
  ShoppingBag, 
  DollarSign, 
  AlertCircle, 
  CheckCircle2, 
  Truck, 
  Package, 
  User, 
  Phone, 
  Clock, 
  Tag, 
  TrendingUp, 
  ArrowLeft, 
  FileText, 
  Check, 
  BookOpen, 
  X,
  TrendingDown,
  CreditCard,
  PlusCircle,
  BarChart3,
  Coins
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import CopyrightBadge from './CopyrightBadge';

interface SooqKetabManagerProps {
  products: BookProduct[];
  setProducts: React.Dispatch<React.SetStateAction<BookProduct[]>>;
  orders: BookOrder[];
  setOrders: React.Dispatch<React.SetStateAction<BookOrder[]>>;
  lang?: 'ar' | 'tr';
}

const CATEGORIES = ['كل التصانيف', 'دواوين الشعر', 'فلسفة وأدب', 'تاريخ وتراث', 'دراسات برؤية حديثة', 'أدوات ومخطوطات'];
const STATUS_OPTIONS = [
  { value: 'all', label: 'كل المعاملات' },
  { value: 'pending', label: 'قيد الانتظار ⏳', color: 'bg-amber-50 text-amber-800 border-amber-200' },
  { value: 'processing', label: 'تحت التجهيز ⚙️', color: 'bg-blue-50 text-blue-800 border-blue-200' },
  { value: 'shipped', label: 'تم الشحن 🚚', color: 'bg-indigo-50 text-indigo-800 border-indigo-200' },
  { value: 'completed', label: 'مكتمل بنجاح  ', color: 'bg-emerald-50 text-emerald-800 border-emerald-200' },
  { value: 'cancelled', label: 'ملغي ❌', color: 'bg-rose-50 text-rose-850 border-rose-200' }
];

const COVER_COLORS = [
  'bg-emerald-750 text-emerald-100 border-emerald-800',
  'bg-slate-750 text-slate-100 border-slate-900',
  'bg-amber-750 text-amber-100 border-amber-800',
  'bg-indigo-750 text-indigo-100 border-indigo-800',
  'bg-rose-750 text-rose-100 border-rose-800',
  'bg-sky-750 text-sky-100 border-sky-800',
];

export default function SooqKetabManager({ products, setProducts, orders, setOrders, lang = 'ar' }: SooqKetabManagerProps) {
  // Sidebar Tabs inside Sooq Ketab Panel
  const [managerTab, setManagerTab] = useState<'overview' | 'products' | 'orders' | 'ledger'>('overview');

  // Ledger / Accounting state variables
  const [expenses, setExpenses] = useState<{ id: string; description: string; amount: number; date: string; category: string }[]>(() => {
    const saved = localStorage.getItem('diwan_sooq_expenses');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return [
      { id: 'exp-1', description: 'ورق طباعة أندلسي ممتاز ومحابر صبغية تخصصية', amount: 150.0, date: '2026-07-15', category: 'تشغيل وتوريد' },
      { id: 'exp-2', description: 'تغليف وتجليد دواوين ملكية بنقش كوفي عريق', amount: 85.0, date: '2026-07-18', category: 'تصنيع وتجليد' },
      { id: 'exp-3', description: 'كرتون شحن مغلف بعلامة الديوان التجارية للطلبات', amount: 45.0, date: '2026-07-19', category: 'توزيع وشحن' },
    ];
  });

  // Expense form states
  const [expDesc, setExpDesc] = useState('');
  const [expAmount, setExpAmount] = useState('');
  const [expCategory, setExpCategory] = useState('تشغيل وتوريد');
  const [expDate, setExpDate] = useState(new Date().toISOString().split('T')[0]);
  const [isAddingExpense, setIsAddingExpense] = useState(false);

  useEffect(() => {
    localStorage.setItem('diwan_sooq_expenses', JSON.stringify(expenses));
  }, [expenses]);

  // Products filters & UI states
  const [productSearch, setProductSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('كل التصانيف');
  const [editingProduct, setEditingProduct] = useState<BookProduct | null>(null);
  const [isAddingProduct, setIsAddingProduct] = useState(false);

  // New Product form state
  const [prodTitle, setProdTitle] = useState('');
  const [prodAuthor, setProdAuthor] = useState('');
  const [prodPrice, setProdPrice] = useState('');
  const [prodCategory, setProdCategory] = useState('');
  const [prodStock, setProdStock] = useState('');
  const [prodDesc, setProdDesc] = useState('');
  const [prodCoverColor, setProdCoverColor] = useState(COVER_COLORS[0]);

  // Orders filters & UI states
  const [orderSearch, setOrderSearch] = useState('');
  const [selectedOrderStatus, setSelectedOrderStatus] = useState('all');
  const [isAddingOrder, setIsAddingOrder] = useState(false);
  const [selectedOrderDetails, setSelectedOrderDetails] = useState<BookOrder | null>(null);

  // New Order form state
  const [ordCustomerName, setOrdCustomerName] = useState('');
  const [ordCustomerPhone, setOrdCustomerPhone] = useState('');
  const [ordNotes, setOrdNotes] = useState('');
  const [ordIsShipping, setOrdIsShipping] = useState(false);
  const [ordShippingFees, setOrdShippingFees] = useState('');
  const [ordItems, setOrdItems] = useState<{ productId: string; quantity: number }[]>([
    { productId: '', quantity: 1 }
  ]);

  // Handle Add Product submission
  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prodTitle || !prodAuthor || !prodPrice || !prodStock) return;

    if (editingProduct) {
      // Update existing
      setProducts(prev => prev.map(p => p.id === editingProduct.id ? {
        ...p,
        title: prodTitle,
        author: prodAuthor,
        price: parseFloat(prodPrice),
        category: prodCategory,
        stock: parseInt(prodStock),
        description: prodDesc,
        coverColor: prodCoverColor
      } : p));
      setEditingProduct(null);
    } else {
      // Create new
      const newProd: BookProduct = {
        id: `prod-${Date.now()}`,
        title: prodTitle,
        author: prodAuthor,
        price: parseFloat(prodPrice),
        category: prodCategory,
        stock: parseInt(prodStock),
        description: prodDesc,
        coverColor: prodCoverColor,
        createdAt: new Date().toISOString()
      };
      setProducts(prev => [newProd, ...prev]);
      setIsAddingProduct(false);
    }

    // Reset Form Fields
    resetProductForm();
  };

  const handleEditProductClick = (prod: BookProduct) => {
    setEditingProduct(prod);
    setProdTitle(prod.title);
    setProdAuthor(prod.author);
    setProdPrice(prod.price.toString());
    setProdCategory(prod.category);
    setProdStock(prod.stock.toString());
    setProdDesc(prod.description || '');
    setProdCoverColor(prod.coverColor || COVER_COLORS[0]);
    setIsAddingProduct(true);
  };

  const handleDeleteProduct = (id: string) => {
    if (confirm('هل ترغب حقاً في حذف هذا الكتاب من فهرس المعروضات بسوق الكتاب؟')) {
      setProducts(prev => prev.filter(p => p.id !== id));
    }
  };

  const resetProductForm = () => {
    setProdTitle('');
    setProdAuthor('');
    setProdPrice('');
    setProdCategory('دواوين الشعر');
    setProdStock('');
    setProdDesc('');
    setProdCoverColor(COVER_COLORS[Math.floor(Math.random() * COVER_COLORS.length)]);
  };

  // Helper info calculations
  const totalBookCount = products.length;
  const lowStockProducts = products.filter(p => p.stock <= 3);
  const totalSalesRevenue = orders
    .filter(o => o.status === 'completed' || o.status === 'shipped')
    .reduce((sum, o) => sum + o.totalAmount, 0);

  const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  const netProfitLoss = totalSalesRevenue - totalExpenses;

  const activeOrdersCount = orders.filter(o => ['pending', 'processing', 'shipped'].includes(o.status)).length;
  const completedOrdersCount = orders.filter(o => o.status === 'completed').length;

  // Handle Add custom items in order creation form closeups
  const addOrderItemRow = () => {
    setOrdItems(prev => [...prev, { productId: '', quantity: 1 }]);
  };

  const removeOrderItemRow = (index: number) => {
    setOrdItems(prev => prev.filter((_, i) => i !== index));
  };

  const handleOrderItemChange = (index: number, field: 'productId' | 'quantity', value: string) => {
    setOrdItems(prev => prev.map((item, i) => {
      if (i === index) {
        if (field === 'productId') {
          return { ...item, productId: value };
        } else {
          return { ...item, quantity: Math.max(1, parseInt(value) || 1) };
        }
      }
      return item;
    }));
  };

  // Calculate potential order total amount on the fly
  const calculateOnTheFlyTotal = () => {
    return ordItems.reduce((sum, item) => {
      const match = products.find(p => p.id === item.productId);
      return sum + (match ? match.price * item.quantity : 0);
    }, 0);
  };

  // Handle submit order form
  const handleSaveOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ordCustomerName) return;

    // Filter out row configurations with missing books
    const validRows = ordItems.filter(item => item.productId !== '');
    if (validRows.length === 0) {
      alert('الرجاء تحديد كتاب واحد على الأقل لإرسال الطلبية.');
      return;
    }

    // Verify stock availability
    let stockViolation = false;
    let violationMessage = '';

    validRows.forEach(item => {
      const prod = products.find(p => p.id === item.productId);
      if (prod && prod.stock < item.quantity) {
        stockViolation = true;
        violationMessage += `\n• كتاب "${prod.title}" الكمية المطلوبة (${item.quantity}) تتخطى المخزون المتوفر لدينا (${prod.stock})`;
      }
    });

    if (stockViolation) {
      alert(`عذراً، تعذر تسجيل الطلبية لعدم كفاية المخزون:${violationMessage}`);
      return;
    }

    // Construct final items array with price snapshot
    const finalItems: BookOrderItem[] = validRows.map(item => {
      const matchedProd = products.find(p => p.id === item.productId)!;
      return {
        productId: item.productId,
        quantity: item.quantity,
        priceAtOrder: matchedProd.price,
        titleSnapshot: matchedProd.title
      };
    });

    const shippingAmount = ordIsShipping ? parseFloat(ordShippingFees) || 0 : 0;
    const totalCalculated = finalItems.reduce((s, it) => s + (it.priceAtOrder * it.quantity), 0) + shippingAmount;

    const newOrder: BookOrder = {
      id: `ord-${Date.now()}`,
      customerName: ordCustomerName,
      customerPhone: ordCustomerPhone || undefined,
      items: finalItems,
      totalAmount: totalCalculated,
      status: 'pending',
      orderDate: new Date().toISOString().split('T')[0],
      notes: ordNotes || undefined,
      isShipping: ordIsShipping,
      shippingFees: ordIsShipping ? shippingAmount : undefined
    };

    // Update orders
    setOrders(prev => [newOrder, ...prev]);

    // Reduce standard product stock levels
    setProducts(prev => prev.map(p => {
      const orderedMatch = finalItems.find(item => item.productId === p.id);
      if (orderedMatch) {
        return {
          ...p,
          stock: Math.max(0, p.stock - orderedMatch.quantity)
        };
      }
      return p;
    }));

    // Reset Form
    setOrdCustomerName('');
    setOrdCustomerPhone('');
    setOrdNotes('');
    setOrdIsShipping(false);
    setOrdShippingFees('');
    setOrdItems([{ productId: '', quantity: 1 }]);
    setIsAddingOrder(false);
  };

  // Update order status and adjust stock if transitioning to/from cancelled
  const handleUpdateOrderStatus = (orderId: string, newStatus: BookOrder['status']) => {
    const originalOrder = orders.find(o => o.id === orderId);
    if (!originalOrder) return;

    const oldStatus = originalOrder.status;
    if (oldStatus === newStatus) return;

    // Adjust products stock if status transitions to cancelled, or recovers from cancelled
    if (newStatus === 'cancelled' && oldStatus !== 'cancelled') {
      // Re-add stock back
      setProducts(prev => prev.map(p => {
        const itemMatch = originalOrder.items.find(item => item.productId === p.id);
        if (itemMatch) {
          return { ...p, stock: p.stock + itemMatch.quantity };
        }
        return p;
      }));
    } else if (oldStatus === 'cancelled' && newStatus !== 'cancelled') {
      // Check if we have enough stock to reopen this order
      let tempStockViolation = false;
      originalOrder.items.forEach(item => {
        const prod = products.find(p => p.id === item.productId);
        if (prod && prod.stock < item.quantity) {
          tempStockViolation = true;
        }
      });

      if (tempStockViolation) {
        alert('عذراً، لم تنجح استعادة الطلب نظراً لضعف مستويات المخزون الحالية لبعض الكتب المدرجة بالطلب.');
        return;
      }

      // Deduct stock levels again
      setProducts(prev => prev.map(p => {
        const itemMatch = originalOrder.items.find(item => item.productId === p.id);
        if (itemMatch) {
          return { ...p, stock: Math.max(0, p.stock - itemMatch.quantity) };
        }
        return p;
      }));
    }

    // Update Status inside DB state
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
    
    // Auto sync current opened details panel
    if (selectedOrderDetails?.id === orderId) {
      setSelectedOrderDetails(prev => prev ? { ...prev, status: newStatus } : null);
    }
  };

  const handleDeleteOrder = (orderId: string) => {
    if (confirm('تنبيه: هل أنت متأكد من رغبتك في مسح هذا الطلب نهائياً من سجل الصفقات؟')) {
      const targetOrder = orders.find(o => o.id === orderId);
      // If deleting an order that isn't cancelled, we might want to ask or just keep it
      setOrders(prev => prev.filter(o => o.id !== orderId));
      if (selectedOrderDetails?.id === orderId) {
        setSelectedOrderDetails(null);
      }
    }
  };

  // Filter book products list
  const filteredProducts = products.filter(prod => {
    const matchesSearch = prod.title.toLowerCase().includes(productSearch.toLowerCase()) || 
                          prod.author.toLowerCase().includes(productSearch.toLowerCase()) ||
                          (prod.description && prod.description.toLowerCase().includes(productSearch.toLowerCase()));
    
    const matchesCategory = selectedCategory === 'كل التصانيف' || prod.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Filter Book Orders list
  const filteredOrders = orders.filter(ord => {
    const matchesSearch = ord.customerName.toLowerCase().includes(orderSearch.toLowerCase()) ||
                          (ord.customerPhone && ord.customerPhone.includes(orderSearch)) ||
                          ord.id.toLowerCase().includes(orderSearch.toLowerCase());
    
    const matchesStatus = selectedOrderStatus === 'all' || ord.status === selectedOrderStatus;
    return matchesSearch && matchesStatus;
  });

  const getStatusLabelColor = (status: BookOrder['status']) => {
    return STATUS_OPTIONS.find(opt => opt.value === status)?.color || '';
  };

  const getStatusText = (status: BookOrder['status']) => {
    const foundStatus = STATUS_OPTIONS.find(opt => opt.value === status);
    return foundStatus ? foundStatus.label : status;
  };

  const handleAddExpenseSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!expDesc.trim() || !expAmount) return;
    const newExp = {
      id: `exp-${Date.now()}`,
      description: expDesc.trim(),
      amount: parseFloat(expAmount),
      date: expDate || new Date().toISOString().split('T')[0],
      category: expCategory
    };
    setExpenses(prev => [newExp, ...prev]);
    setExpDesc('');
    setExpAmount('');
    setIsAddingExpense(false);
  };

  const handleDeleteExpense = (id: string) => {
    if (confirm('هل ترغب في حذف هذا المصروف نهائياً من دفتر الحسابات؟')) {
      setExpenses(prev => prev.filter(e => e.id !== id));
    }
  };

  const [showSooqGuide, setShowSooqGuide] = useState(false);

  return (
    <div id="sooq-ketab-root" className="space-y-6">
      
      {/* Dedicated Page Banner for Book Market & Publishing Store */}
      <div className="bg-gradient-to-r from-slate-900 via-amber-950 to-slate-900 border border-amber-900/50 rounded-2xl p-5 shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-[10px] bg-amber-500/20 text-amber-300 border border-amber-500/30 px-2.5 py-0.5 rounded-full font-bold">
              {lang === 'ar' ? 'منصة سوق الكتاب والتوزيع التجاري' : 'Kitap Pazarı & Dağıtım'}
            </span>
            <span className="text-xs text-slate-400 font-mono">دواوين + كتب + دفتر الحسابات</span>
          </div>
          <h2 className="text-lg md:text-xl font-bold font-serif text-slate-100 flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-amber-400" />
            {lang === 'ar' ? 'سوق الكتاب والمعارض وإدارة المبيعات والمخزون' : 'Kitap Pazarı, Sipariş Yönetimi ve Defteri'}
          </h2>
          <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
            {lang === 'ar' 
              ? 'واجهة مخصصة لعرض المنتجات الأدبية والدواوين، تسجيل طلبات الشراء، تتبع الشحن، وحساب صافي الأرباح في دفتر المصروفات.'
              : 'Kitaplarınızı ve şiir antolojilerinizi sergileyin, siparişleri takip edin ve kar-zarar hesabını yönetin.'}
          </p>
        </div>

        <button
          onClick={() => setShowSooqGuide(!showSooqGuide)}
          className="px-3.5 py-2 bg-amber-900/50 hover:bg-amber-900 border border-amber-700/50 text-amber-200 rounded-xl text-xs font-bold transition flex items-center gap-2 cursor-pointer shrink-0"
        >
          <Coins className="w-4 h-4 text-amber-400" />
          <span>{showSooqGuide ? (lang === 'ar' ? 'إغلاق الشروحات' : 'Kılavuzu Kapat') : (lang === 'ar' ? 'شروحات وتسهيلات السوق 💡' : 'Pazar Kılavuzu 💡')}</span>
        </button>
      </div>

      {/* Explanatory Guide Card */}
      {showSooqGuide && (
        <div className="bg-amber-950/40 border border-amber-800/60 rounded-2xl p-5 text-slate-200 space-y-3 shadow-md text-xs">
          <div className="flex items-center justify-between font-bold border-b border-amber-800/40 pb-2">
            <span className="text-amber-300 font-serif text-sm flex items-center gap-1.5">
              <Coins className="w-4 h-4 text-amber-400" />
              تسهيلات وخطوات سوق وتوزيع الكتب:
            </span>
            <span className="text-[10px] bg-amber-900/80 px-2 py-0.5 rounded text-amber-300 font-mono">Sooq Guide</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="bg-slate-900/60 p-3 rounded-xl border border-amber-900/40 space-y-1">
              <span className="font-bold text-amber-400 block font-serif">1. إضافة المنتج وتحديد خامة التجليد</span>
              <p className="text-slate-300 leading-normal text-[11px]">
                أضف ديواناً أو كتاباً تحديد غلاف ورقي أو جلد أندلسي ملكي فاخر، حدد السعر وعدد النسخ المتوفرة بالمخزن.
              </p>
            </div>
            <div className="bg-slate-900/60 p-3 rounded-xl border border-amber-900/40 space-y-1">
              <span className="font-bold text-emerald-400 block font-serif">2. إضافة وإدارة طلبات الشراء والتأكيد</span>
              <p className="text-slate-300 leading-normal text-[11px]">
                سجل طلبات القراء (قيد الانتظار، جاري الشحن، مكتمل)، وسيقوم النظام بتحديث كميات المخزون فوراً تلقائياً.
              </p>
            </div>
            <div className="bg-slate-900/60 p-3 rounded-xl border border-amber-900/40 space-y-1">
              <span className="font-bold text-sky-400 block font-serif">3. دفتر الحسابات والأرباح الصافية</span>
              <p className="text-slate-300 leading-normal text-[11px]">
                أدخل تكاليف الشحن والطباعة لمقارنتها بإجمالي مبيعات الكتب وحساب الأرباح الصافية لنشاطك الأدبي والتجاري.
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      
      {/* 1. Sidebar selection tabs (3 columns) */}
      <div className="lg:col-span-3 bg-white rounded-2xl border border-slate-200 p-4 flex flex-col gap-4 h-fit">
        <h3 className="font-serif font-black text-slate-800 text-sm pb-2.5 border-b border-slate-100 flex items-center gap-2">
          <ShoppingBag className="w-5 h-5 text-sky-500" />
          مدير سوق الكتاب والمطبعة
        </h3>

        <div className="flex flex-col gap-1 text-sm font-bold font-sans">
          <button
            onClick={() => { setManagerTab('overview'); setIsAddingProduct(false); setIsAddingOrder(false); }}
            className={`w-full text-right px-3.5 py-2.5 rounded-xl transition flex justify-between items-center cursor-pointer ${
              managerTab === 'overview' 
                ? 'bg-sky-600 text-white shadow-xs' 
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <span>لوحة المؤشرات والتحليل</span>
            <TrendingUp className="w-4 h-4 text-sky-200" />
          </button>

          <button
            onClick={() => { setManagerTab('products'); setIsAddingProduct(false); }}
            className={`w-full text-right px-3.5 py-2.5 rounded-xl transition flex justify-between items-center cursor-pointer ${
              managerTab === 'products' 
                ? 'bg-sky-600 text-white shadow-xs' 
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <span>مكتبة ومخزن المطبوعات</span>
            <span className={`text-[10px] px-2 py-0.5 rounded-full ${managerTab === 'products' ? 'bg-sky-750 text-white' : 'bg-slate-100 text-slate-550'}`}>
              {products.length} كتاب
            </span>
          </button>

          <button
            onClick={() => { setManagerTab('orders'); setIsAddingOrder(false); }}
            className={`w-full text-right px-3.5 py-2.5 rounded-xl transition flex justify-between items-center cursor-pointer ${
              managerTab === 'orders' 
                ? 'bg-sky-600 text-white shadow-xs' 
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <span>سجل المعاملات والطلبيات</span>
            <span className={`text-[10px] px-2 py-0.5 rounded-full ${managerTab === 'orders' ? 'bg-sky-750 text-white' : 'bg-slate-100 text-slate-550'}`}>
              {orders.length} طلب
            </span>
          </button>

          <button
            onClick={() => { setManagerTab('ledger'); setIsAddingExpense(false); }}
            className={`w-full text-right px-3.5 py-2.5 rounded-xl transition flex justify-between items-center cursor-pointer ${
              managerTab === 'ledger' 
                ? 'bg-emerald-600 text-white shadow-xs' 
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <span className="flex items-center gap-1.5">
              <span>دفتر الحسابات والمالية</span>
              <span className="bg-emerald-100/20 text-emerald-300 px-1.5 py-0.5 rounded text-[9px] font-bold">نشط</span>
            </span>
            <Coins className="w-4 h-4 text-emerald-400" />
          </button>
        </div>

        {/* Informative advice on publisher stats */}
        <div className="p-3.5 bg-sky-50/10 border border-sky-100 rounded-xl mt-4">
          <h4 className="text-xs font-bold text-sky-900 mb-1 flex items-center gap-1">
            <BookOpen className="w-3.5 h-3.5 text-sky-500" />
            فلسفة سوق المطبوعات
          </h4>
          <p className="text-[10.5px] text-slate-600 leading-relaxed font-serif">
            "ربط دواوين الفكر والشعر بمطبعتك الخاصة وسوقك الأدبي يمنحك التوازن بين الإبداع والنشر، صفقاتك اليومية تصب مباشرة لدعم حكمة اليوم وتنمية البدن وعمق المنام."
          </p>
        </div>
      </div>

      {/* 2. Main Workspace Display Area (9 columns) */}
      <div className="lg:col-span-9 space-y-6">

        {/* TAB 1: OVERVIEW & DASHBOARD */}
        {managerTab === 'overview' && (
          <div className="space-y-6">
            
            {/* Business Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              
              <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-xs text-slate-400 font-bold">المبيعات المحقّقة</p>
                    <h3 className="text-xl font-bold font-mono text-emerald-700 mt-1">{totalSalesRevenue.toFixed(1)} <span className="text-[10px] font-sans text-slate-400 font-bold">ر.س</span></h3>
                  </div>
                  <div className="p-2.5 bg-emerald-50 rounded-xl text-emerald-600">
                    <DollarSign className="w-5 h-5" />
                  </div>
                </div>
                <p className="text-[10px] text-slate-400 mt-2">محسوبة من الصفقات المشحونة والمكتملة</p>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-xs text-slate-400 font-bold">العناوين المعروضة</p>
                    <h3 className="text-xl font-bold text-slate-800 mt-1">{totalBookCount} <span className="text-[10px] text-slate-400 font-bold">مؤلّف</span></h3>
                  </div>
                  <div className="p-2.5 bg-sky-50 rounded-xl text-sky-600">
                    <BookOpen className="w-5 h-5" />
                  </div>
                </div>
                <p className="text-[10px] text-slate-400 mt-2">العناوين المضافة داخل فهرس المعرض</p>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-xs text-slate-400 font-bold">طلبيات نشطة</p>
                    <h3 className="text-xl font-bold font-mono text-sky-700 mt-1">{activeOrdersCount} <span className="text-[10px] font-sans text-slate-400 font-bold">قيد التنفيذ</span></h3>
                  </div>
                  <div className="p-2.5 bg-sky-50 rounded-xl text-sky-600">
                    <Truck className="w-5 h-5" />
                  </div>
                </div>
                <p className="text-[10px] text-slate-400 mt-2">بانتظار التحضير أو التجهيز أو النقل</p>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-xs text-slate-400 font-bold">طلبات مكتملة</p>
                    <h3 className="text-xl font-bold font-mono text-indigo-700 mt-1">{completedOrdersCount} <span className="text-[10px] font-sans text-slate-400 font-bold">ناجحة</span></h3>
                  </div>
                  <div className="p-2.5 bg-indigo-50 rounded-xl text-indigo-600">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                </div>
                <p className="text-[10px] text-slate-400 mt-2">تم تسليمها للعميل وتم اقتطاع المبلغ</p>
              </div>

            </div>

            {/* Warning Alert Banner for Low Stock Products */}
            {lowStockProducts.length > 0 ? (
              <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-amber-900">تنبيه مستويات خزن حيوية منخفضة!</h4>
                  <p className="text-xs text-slate-600 mt-1">توجد بعض منتجات الكتب التي يقل رصيد مخزنها عن 3 نسخ. يُنصح بإعادة طباعتها أو توريدها لتلبية الطلبات التلقائية المرتفعة:</p>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {lowStockProducts.map(p => (
                      <span key={p.id} className="text-[10px] px-2 py-0.5 bg-white border border-amber-200 rounded-full text-amber-850 font-bold font-mono">
                        {p.title} ({p.stock === 0 ? 'نفذ المخزون !' : `${p.stock} نسخ`})
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-4 bg-emerald-50/40 border border-emerald-100 rounded-2xl flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-emerald-900">حالة المخازن سليمة ومستقرة</h4>
                  <p className="text-xs text-slate-600">جميع المؤلفات والمطبوعات بسوق الكتاب المعروض متوفرة بكميات كافية لتغطية حجم التوزيع الحالي.</p>
                </div>
              </div>
            )}

            {/* Quick Stats split layouts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Recent Orders Overview */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6">
                <div className="flex justify-between items-center mb-4 pb-2 border-b border-slate-100">
                  <h3 className="text-sm font-bold text-slate-800 flex items-center gap-1.5 font-serif">
                    <TrendingUp className="w-4 h-4 text-sky-500" />
                    أحدث الطلبيات والصفقات
                  </h3>
                  <button 
                    onClick={() => setManagerTab('orders')} 
                    className="text-[11px] text-sky-600 hover:text-sky-700 font-bold flex items-center gap-0.5"
                  >
                    عرض كل المعاملات <ArrowLeft className="w-3 h-3" />
                  </button>
                </div>

                {orders.length === 0 ? (
                  <div className="py-8 text-center text-slate-450 text-xs">
                    لم يجر تسجيل أي معاملات بيع أو توريد حتى الآن.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {orders.slice(0, 5).map(ord => (
                      <div key={ord.id} className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex justify-between items-center text-xs">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-slate-800 text-xs">{ord.customerName}</span>
                            <span className={`text-[9px] px-1.5 py-0.5 rounded-full border font-bold ${getStatusLabelColor(ord.status)}`}>
                              {getStatusText(ord.status)}
                            </span>
                          </div>
                          <div className="text-[10px] text-slate-500 mt-1">
                            {ord.items.length} كتب • {ord.orderDate}
                          </div>
                        </div>
                        <div className="text-left">
                          <span className="font-bold font-mono text-slate-800">{ord.totalAmount.toFixed(1)} ر.س</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Best Books Showcase */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6">
                <div className="flex justify-between items-center mb-4 pb-2 border-b border-slate-100">
                  <h3 className="text-sm font-bold text-slate-800 flex items-center gap-1.5 font-serif">
                    <Package className="w-4 h-4 text-sky-500" />
                    الكتب والمطبوعات الأعلى رواجاً
                  </h3>
                  <button 
                    onClick={() => setManagerTab('products')} 
                    className="text-[11px] text-sky-600 hover:text-sky-700 font-bold flex items-center gap-0.5"
                  >
                    إدارة المخزن بالكامل <ArrowLeft className="w-3 h-3" />
                  </button>
                </div>

                {products.length === 0 ? (
                  <div className="py-8 text-center text-slate-450 text-xs">
                    لا توجد كتب دلالية مسجلة بالفهرس. تصفح تفاصيل المخزن لإضافة كتاب.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {products.slice(0, 5).map(p => (
                      <div key={p.id} className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex justify-between items-center text-xs">
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-10 rounded shrink-0 border flex items-center justify-center font-serif text-[10px] font-black shadow-xs ${p.coverColor || 'bg-slate-750 text-slate-100'}`}>
                            ك
                          </div>
                          <div>
                            <span className="font-bold text-slate-800 block">{p.title}</span>
                            <span className="text-[10px] text-slate-500">{p.author}</span>
                          </div>
                        </div>
                        <div className="text-left font-mono text-xs">
                          <span className="font-bold block text-slate-800">{p.price.toFixed(1)} ر.س</span>
                          <span className={`text-[10px] font-bold ${p.stock <= 3 ? 'text-amber-600' : 'text-slate-450'}`}>المخزن: {p.stock}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

              </div>

            </div>

          </div>
        )}

        {/* TAB 2: PRODUCTS STOCK & DIALOG */}
        {managerTab === 'products' && (
          <div className="space-y-6">

            {/* Toolbar search & filters */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-4 flex flex-col md:flex-row gap-4 items-center justify-between">
              
              <div className="relative w-full md:w-72">
                <Search className="absolute right-3.5 top-2.5 w-4.5 h-4.5 text-slate-400" />
                <input
                  type="text"
                  placeholder="ابحث عن عنوان كتاب أو مؤلف..."
                  value={productSearch}
                  onChange={(e) => setProductSearch(e.target.value)}
                  className="w-full pl-4 pr-10 py-1.8 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-sky-500 focus:bg-white font-serif"
                />
              </div>

              <div className="flex flex-wrap gap-1 w-full md:w-auto">
                {CATEGORIES.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border cursor-pointer ${
                      selectedCategory === cat
                        ? 'bg-sky-600 text-white border-sky-600'
                        : 'bg-slate-55 bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <button
                onClick={() => { resetProductForm(); setIsAddingProduct(true); setEditingProduct(null); }}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold rounded-xl shadow-xs flex items-center gap-1.5 cursor-pointer shrink-0"
              >
                <Plus className="w-4 h-4" />
                كتاب جديد
              </button>

            </div>

            {/* Add / Edit Product overlay inline form */}
            <AnimatePresence>
              {isAddingProduct && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 overflow-hidden"
                >
                  <div className="flex justify-between items-center mb-4 pb-2 border-b border-slate-100">
                    <h3 className="font-bold text-slate-850 text-sm font-serif">
                      {editingProduct ? 'تحديث بيانات مصنف أدبي' : 'تسجيل كتاب جديد بفهرس مبيعات سوق الكتاب'}
                    </h3>
                    <button 
                      onClick={() => setIsAddingProduct(false)} 
                      className="p-1 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <form onSubmit={handleSaveProduct} className="space-y-4 text-xs font-sans">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-550 mb-1">اسم الكتاب / المطبوعة *</label>
                        <input
                          type="text"
                          required
                          value={prodTitle}
                          onChange={(e) => setProdTitle(e.target.value)}
                          placeholder="مثال: الشـوق الكامن ببحور الكامل"
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-serif focus:outline-none focus:border-sky-500 focus:bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-slate-550 mb-1">المؤلف والكاتب *</label>
                        <input
                          type="text"
                          required
                          value={prodAuthor}
                          onChange={(e) => setProdAuthor(e.target.value)}
                          placeholder="مثال: أبو العتاهية البستاني"
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-serif focus:outline-none focus:border-sky-500 focus:bg-white"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-550 mb-1">سعر المبيع بالمعرض (ر.س) *</label>
                        <input
                          type="number"
                          step="0.01"
                          required
                          value={prodPrice}
                          onChange={(e) => setProdPrice(e.target.value)}
                          placeholder="مثال: 75.00"
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-mono focus:outline-none focus:border-sky-500 focus:bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-slate-550 mb-1">الكمية المتوفرة بالمستودع *</label>
                        <input
                          type="number"
                          required
                          value={prodStock}
                          onChange={(e) => setProdStock(e.target.value)}
                          placeholder="مثال: 20"
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-mono focus:outline-none focus:border-sky-500 focus:bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-slate-550 mb-1">تصنيف وفئة الكتاب *</label>
                        <input
                          type="text"
                          required
                          value={prodCategory}
                          onChange={(e) => setProdCategory(e.target.value)}
                          placeholder="مثال: فخر، دواوين الشعر، فلسفة..."
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-serif focus:outline-none focus:border-sky-500 focus:bg-white"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-550 mb-1">اختيار غطاء وثوب الغلاف للبيع البصري</label>
                      <div className="flex gap-2 py-1">
                        {COVER_COLORS.map(col => (
                          <button
                            type="button"
                            key={col}
                            onClick={() => setProdCoverColor(col)}
                            className={`w-7 h-9 rounded border flex items-center justify-center transition shadow-xs ${col} ${
                              prodCoverColor === col ? 'ring-2 ring-sky-500 ring-offset-2 scale-108' : 'opacity-85 hover:opacity-100'
                            }`}
                          >
                            ك
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-550 mb-1">أبرز المحتويات والنبذة الوصفية عن الكتاب</label>
                      <textarea
                        value={prodDesc}
                        onChange={(e) => setProdDesc(e.target.value)}
                        placeholder="نبذة تشمل اسم المطبعة، تاريخ المراجعة، الفئة المستهدفة..."
                        rows={2.5}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-serif focus:outline-none focus:border-sky-500 focus:bg-white"
                      />
                    </div>

                    <div className="flex justify-end gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => setIsAddingProduct(false)}
                        className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-lg cursor-pointer"
                      >
                        إلغاء التعديل
                      </button>
                      <button
                        type="submit"
                        className="px-5 py-2 bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold rounded-lg shadow-xs cursor-pointer"
                      >
                        {editingProduct ? 'حفظ التحديثات' : 'إدراج بالمعرض'}
                      </button>
                    </div>

                  </form>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Products grid show */}
            {filteredProducts.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-10 text-center text-slate-500 text-xs font-serif">
                <BookOpen className="w-10 h-10 text-sky-400 mx-auto mb-3 opacity-60" />
                لا توجد عناوين كتب مطابقة لطلبات وخيارات الفهرسة الحالية بسوق الكتاب.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredProducts.map(prod => (
                  <div key={prod.id} className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5 flex gap-4 hover:border-slate-330 transition-all duration-200">
                    
                    {/* Visual representation of Book cover */}
                    <div className={`w-20 h-28 rounded-lg border flex flex-col justify-between p-2 shrink-0 shadow-sm ${prod.coverColor || 'bg-slate-750 text-slate-150 border-slate-900'}`}>
                      <span className="text-[9px] font-sans font-bold leading-tight line-clamp-1 opacity-75">{prod.category}</span>
                      <div className="text-center font-serif text-lg font-black tracking-widest my-auto line-clamp-2">۞</div>
                      <span className="text-[8px] font-mono font-bold tracking-tight text-center truncate block uppercase leading-none">مطبوعات</span>
                    </div>

                    {/* Book Metadata details */}
                    <div className="flex-1 flex flex-col justify-between min-w-0">
                      <div>
                        <div className="flex justify-between items-start gap-1">
                          <h4 className="font-serif font-black text-slate-850 text-sm leading-snug line-clamp-1">{prod.title}</h4>
                          <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full font-bold shrink-0">{prod.category}</span>
                        </div>
                        <p className="text-[11px] text-slate-400 font-bold mt-0.5 truncate">{prod.author}</p>
                        <p className="text-[10.5px] text-slate-550 font-serif line-clamp-2 mt-1.5 leading-relaxed">{prod.description || 'لا توجد مراجعات أو نبذة سريعة مضافة لهذا العدد المطبوع بمكاتبنا.'}</p>
                      </div>

                      <div className="mt-3 pt-3 border-t border-slate-100 flex items-end justify-between">
                        <div>
                          <span className="text-[10px] text-slate-400 block font-bold leading-none">السعر الفردي</span>
                          <span className="text-sm font-bold font-mono text-slate-800 leading-none mt-1.5 block">{prod.price.toFixed(1)} ر.س</span>
                        </div>

                        <div>
                          <span className="text-[10px] text-slate-400 block font-bold leading-none text-left">مجموع القطع</span>
                          <span className={`text-xs font-mono font-bold mt-1.5 inline-block px-2 py-0.5 rounded ${
                            prod.stock === 0 
                              ? 'bg-rose-50 text-rose-800 border border-rose-100'
                              : prod.stock <= 3 
                                ? 'bg-amber-50 text-amber-850 border border-amber-100'
                                : 'bg-emerald-50 text-emerald-800 border border-emerald-100'
                          }`}>
                            {prod.stock === 0 ? 'نفذ !' : `${prod.stock} نسخ`}
                          </span>
                        </div>

                        <div className="flex gap-1">
                          <button
                            onClick={() => handleEditProductClick(prod)}
                            title="تعديل تفاصيل المصنف"
                            className="p-1.5 bg-slate-50 hover:bg-sky-50 text-slate-500 hover:text-sky-600 border border-slate-150 rounded-lg transition"
                          >
                            <Edit className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteProduct(prod.id)}
                            title="حذف المصنف"
                            className="p-1.5 bg-slate-50 hover:bg-rose-50 text-slate-550 hover:text-rose-700 border border-slate-150 rounded-lg transition"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                    </div>

                  </div>
                ))}
              </div>
            )}

          </div>
        )}

        {/* TAB 3: BOOK ORDERS LIST & INVOICING */}
        {managerTab === 'orders' && (
          <div className="space-y-6">

            {/* Dashboard tool bar controls */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-4 flex flex-col md:flex-row gap-4 items-center justify-between">
              
              <div className="relative w-full md:w-64">
                <Search className="absolute right-3.5 top-2.5 w-4.5 h-4.5 text-slate-400" />
                <input
                  type="text"
                  placeholder="ابحث باسم العميل أو رمز الطلب..."
                  value={orderSearch}
                  onChange={(e) => setOrderSearch(e.target.value)}
                  className="w-full pl-4 pr-10 py-1.8 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-sky-500 focus:bg-white font-serif"
                />
              </div>

              <div className="flex flex-wrap gap-1 w-full md:w-auto">
                {STATUS_OPTIONS.map(opt => (
                  <button
                    key={opt.value}
                    onClick={() => setSelectedOrderStatus(opt.value)}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all border cursor-pointer ${
                      selectedOrderStatus === opt.value
                        ? 'bg-sky-600 text-white border-sky-600'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {opt.label.split(' ')[0]} {/* simplified for small margins */}
                  </button>
                ))}
              </div>

              <button
                onClick={() => { setIsAddingOrder(true); setOrdItems([{ productId: '', quantity: 1 }]); }}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold rounded-xl shadow-xs flex items-center gap-1.5 cursor-pointer shrink-0"
              >
                <Plus className="w-4 h-4" />
                تسجيل طلبية جديدة
              </button>

            </div>

            {/* Inline dialog-form to register a new order */}
            <AnimatePresence>
              {isAddingOrder && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 overflow-hidden"
                >
                  <div className="flex justify-between items-center mb-4 pb-2 border-b border-slate-100">
                    <h3 className="font-bold text-slate-850 text-sm font-serif flex items-center gap-2">
                      <ShoppingBag className="w-5 h-5 text-sky-500" />
                      إرسال وتوثيق طلبية جديدة بالدفتر
                    </h3>
                    <button 
                      onClick={() => setIsAddingOrder(false)} 
                      className="p-1 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <form onSubmit={handleSaveOrder} className="space-y-4 text-xs font-sans">
                    
                    {/* Customer info fields */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-550 mb-1">الاسم الثلاثي للعميل *</label>
                        <div className="relative">
                          <User className="absolute right-3 top-2.5 w-4 h-4 text-slate-400" />
                          <input
                            type="text"
                            required
                            value={ordCustomerName}
                            onChange={(e) => setOrdCustomerName(e.target.value)}
                            placeholder="مثال: ذو النون المصري البغدادي"
                            className="w-full pl-3 pr-9 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-serif focus:outline-none focus:border-sky-500 focus:bg-white"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-slate-550 mb-1">رقم الجوال للاتصال والمتابعة *</label>
                        <div className="relative">
                          <Phone className="absolute right-3 top-2.5 w-4 h-4 text-slate-400" />
                          <input
                            type="text"
                            required
                            value={ordCustomerPhone}
                            onChange={(e) => setOrdCustomerPhone(e.target.value)}
                            placeholder="مثال: +966551234567"
                            className="w-full pl-3 pr-9 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-mono focus:outline-none focus:border-sky-500 focus:bg-white"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Shipping toggle and Shipping Fees empty input field */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-3 bg-slate-50 rounded-xl border border-slate-150">
                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          id="ordIsShipping"
                          checked={ordIsShipping}
                          onChange={(e) => setOrdIsShipping(e.target.checked)}
                          className="w-4 h-4 text-sky-600 border-slate-300 rounded focus:ring-sky-500 cursor-pointer"
                        />
                        <label htmlFor="ordIsShipping" className="text-xs font-bold text-slate-700 cursor-pointer">
                          هذه الطلبية تتطلب شحن وتوصيل للمنزل 🚚
                        </label>
                      </div>

                      {ordIsShipping && (
                        <div>
                          <label className="block text-[10px] font-bold text-slate-500 mb-1">أجور وتكاليف الشحن (اتركها فارغة أو أدخل قيمة) *</label>
                          <input
                            type="number"
                            required
                            value={ordShippingFees}
                            onChange={(e) => setOrdShippingFees(e.target.value)}
                            placeholder="أدخل أجور الشحن هنا... (مثال: 30)"
                            className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-mono focus:outline-none focus:border-sky-500"
                          />
                        </div>
                      )}
                    </div>

                    {/* Multiple items adding list */}
                    <div className="space-y-2 pt-2">
                      <div className="flex justify-between items-center bg-slate-100/50 p-2 rounded-lg">
                        <span className="block text-[11px] font-bold text-slate-650">الكتب المطلوبة وتوزيع الكميات:</span>
                        <button
                          type="button"
                          onClick={addOrderItemRow}
                          className="px-2.5 py-1 bg-white hover:bg-slate-100 border border-slate-200 text-[10.5px] text-sky-600 font-bold rounded flex items-center gap-1 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" /> إضافة مصنف آخر
                        </button>
                      </div>

                      {ordItems.map((item, index) => {
                        const matchedPrice = products.find(p => p.id === item.productId)?.price || 0;
                        const matchedStock = products.find(p => p.id === item.productId)?.stock || 0;
                        return (
                          <div key={index} className="flex flex-col md:flex-row gap-3 items-end md:items-center bg-slate-50 p-3 rounded-lg border border-slate-150 relative">
                            
                            <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-3 w-full">
                              <div>
                                <label className="block text-[10px] text-slate-450 font-bold mb-1">اختر الكتاب المطلوب</label>
                                <select
                                  required
                                  value={item.productId}
                                  onChange={(e) => handleOrderItemChange(index, 'productId', e.target.value)}
                                  className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded text-xs focus:outline-none focus:border-sky-500 font-serif"
                                >
                                  <option value="">-- اضغط لتحديد المصنف --</option>
                                  {products.map(p => (
                                    <option key={p.id} value={p.id} disabled={p.stock === 0}>
                                      {p.title} ({p.price.toFixed(1)} ر.س) [- {p.stock} متبقي]
                                    </option>
                                  ))}
                                </select>
                              </div>

                              <div>
                                <label className="block text-[10px] text-slate-450 font-bold mb-1">الكمية المقررة بقصاصة الشحن</label>
                                <input
                                  type="number"
                                  min="1"
                                  required
                                  value={item.quantity}
                                  onChange={(e) => handleOrderItemChange(index, 'quantity', e.target.value)}
                                  className="w-full px-2.5 py-1 bg-white border border-slate-200 rounded text-xs font-mono focus:outline-none focus:border-sky-500"
                                />
                              </div>

                              <div className="flex items-center justify-between pt-4 md:pt-0 font-mono text-xs">
                                <div>
                                  <span className="text-[10px] text-slate-400 block font-sans">السعر الفردي</span>
                                  <span className="font-bold text-slate-650">{matchedPrice.toFixed(1)} ر.س</span>
                                </div>
                                <div className="text-left">
                                  <span className="text-[10px] text-slate-400 block font-sans">الإجمالي الفرعي</span>
                                  <span className="font-bold text-slate-800">{(matchedPrice * item.quantity).toFixed(1)} ر.س</span>
                                </div>
                              </div>
                            </div>

                            {/* Delete specific row */}
                            {ordItems.length > 1 && (
                              <button
                                type="button"
                                onClick={() => removeOrderItemRow(index)}
                                className="p-1.5 hover:bg-rose-50 text-rose-500 rounded-lg hover:text-rose-700 transition self-end md:self-center shrink-0 border border-rose-100"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )}

                          </div>
                        );
                      })}
                    </div>

                    {/* Order Delivery Comments */}
                    <div>
                      <label className="block text-[11px] font-bold text-slate-550 mb-1">عنوان المشتري وملاحظات الشحن ومكان الاستلام</label>
                      <textarea
                        value={ordNotes}
                        onChange={(e) => setOrdNotes(e.target.value)}
                        placeholder="دون هنا تفاصيل الشحن السريع أو ملاحظات الهدايا..."
                        rows={2}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-serif focus:outline-none focus:border-sky-500 focus:bg-white"
                      />
                    </div>

                    {/* Total summary and submits */}
                    <div className="bg-sky-50/10 p-4 border border-sky-100 rounded-xl flex items-center justify-between flex-wrap gap-4 font-sans">
                      <div className="font-serif">
                        <span className="text-slate-500 text-[11px] font-bold block">القيمة الإجمالية المفترضة للطلبية</span>
                        <span className="text-lg font-black font-mono text-sky-700">{calculateOnTheFlyTotal().toFixed(1)} ر.س</span>
                      </div>
                      
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => setIsAddingOrder(false)}
                          className="px-4 py-2 bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 text-xs font-bold rounded-lg cursor-pointer"
                        >
                           تراجع
                        </button>
                        <button
                          type="submit"
                          className="px-5 py-2 bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold rounded-lg shadow-xs flex items-center gap-1 cursor-pointer"
                        >
                          <Check className="w-4 h-4 font-bold" /> تسجيل الصفقة بالدفتر
                        </button>
                      </div>
                    </div>

                  </form>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Split layout: Bills List + Detailed Invoice Viewer */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Bills List (7 cols) */}
              <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-xs p-5 space-y-4">
                <h3 className="text-sm font-bold text-slate-850 pb-2 border-b border-slate-100 font-serif">
                  قصاصات وطوابع الطلبات المسجلة باقتطاع المحيط
                </h3>

                {filteredOrders.length === 0 ? (
                  <div className="py-12 text-center text-slate-500 text-xs font-serif">
                    <TrendingUp className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                    لا توجد فواتير أو طلبيات مطابقة للخيارات المحددة في سوق الكتاب.
                  </div>
                ) : (
                  <div className="space-y-3 max-h-[600px] overflow-y-auto pr-1">
                    {filteredOrders.map(ord => {
                      const isSelected = selectedOrderDetails?.id === ord.id;
                      return (
                        <div
                          key={ord.id}
                          onClick={() => setSelectedOrderDetails(ord)}
                          className={`p-4 rounded-xl border transition-all cursor-pointer text-xs flex justify-between items-center ${
                            isSelected 
                              ? 'bg-sky-50/20 border-sky-400 shadow-xs' 
                              : 'bg-slate-50 border-slate-150 hover:bg-slate-100/30'
                          }`}
                        >
                          <div className="space-y-1">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <span className="font-serif font-black text-slate-850 text-xs">{ord.customerName}</span>
                              <span className="text-[9.5px] font-mono text-slate-400">({ord.id.substring(4, 9)})</span>
                              
                              <span className={`text-[8.5px] px-1.5 py-0.2 rounded-full border font-bold ${getStatusLabelColor(ord.status)}`}>
                                {getStatusText(ord.status)}
                              </span>
                            </div>
                            
                            <div className="text-[10px] text-slate-500 leading-relaxed font-sans">
                              {ord.items.map(it => `${it.titleSnapshot} (x${it.quantity})`).join('، ')}
                            </div>

                            <p className="text-[9.5px] text-slate-400 font-mono">تاريخ التسجيل: {ord.orderDate}</p>
                          </div>

                          <div className="text-left font-mono shrink-0 pl-1">
                            <span className="font-bold text-slate-800 block text-sm">{ord.totalAmount.toFixed(1)} ر.س</span>
                            <span className="text-[9px] text-sky-600 font-sans font-bold hover:underline">تفاصيل القصاصة ←</span>
                          </div>

                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Detailed Invoice Viewer (5 cols) */}
              <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 shadow-xs p-6 h-fit sticky top-24 space-y-4">
                <h3 className="text-sm font-bold text-slate-850 pb-2 border-b border-slate-100 font-serif flex items-center gap-1.5">
                  <FileText className="w-5 h-5 text-sky-500" />
                  قسيمة وتفصيل الفاتورة الأدبية
                </h3>

                {selectedOrderDetails ? (
                  <div className="space-y-4 text-xs font-sans">
                    
                    {/* Header and invoice id */}
                    <div className="bg-slate-50 px-3 py-2.5 rounded-lg border border-slate-150 flex justify-between items-center">
                      <span className="font-bold text-[10px] text-slate-500">رقم الفاتورة: <span className="font-mono text-slate-800">{selectedOrderDetails.id}</span></span>
                      <span className="text-[10px] text-slate-500">{selectedOrderDetails.orderDate}</span>
                    </div>

                    {/* Customer Info Box */}
                    <div className="space-y-1 bg-sky-50/5 p-3 rounded-lg border border-sky-100/50">
                      <div className="flex justify-between">
                        <span className="text-slate-400 font-bold block text-[10px]">العميل المستلم:</span>
                        <span className="font-serif font-black text-slate-800 text-xs">{selectedOrderDetails.customerName}</span>
                      </div>
                      {selectedOrderDetails.customerPhone && (
                        <div className="flex justify-between">
                          <span className="text-slate-400 font-bold block text-[10px]">رقم هاتف الاتصال:</span>
                          <span className="font-mono text-slate-700">{selectedOrderDetails.customerPhone}</span>
                        </div>
                      )}
                    </div>

                    {/* Ordered items details */}
                    <div className="space-y-2">
                      <span className="block text-[10.5px] font-bold text-slate-550 border-b pb-1">المصنفات المدرجة:</span>
                      <div className="divide-y divide-slate-100">
                        {selectedOrderDetails.items.map((it, idx) => (
                          <div key={idx} className="py-2 flex justify-between items-center text-xs">
                            <div className="min-w-0 pr-2">
                              <span className="font-serif font-bold text-slate-850 block truncate">{it.titleSnapshot}</span>
                              <span className="text-[10px] text-slate-400">سعر النسخة: {it.priceAtOrder.toFixed(1)} ر.س • الكمية: {it.quantity}</span>
                            </div>
                            <span className="font-mono text-slate-800 shrink-0">{(it.priceAtOrder * it.quantity).toFixed(1)} ر.س</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Customer feedback / notes */}
                    {selectedOrderDetails.notes && (
                      <div className="p-2.5 bg-amber-50/20 border border-amber-200/50 rounded-lg">
                        <span className="text-[10px] text-amber-900 font-bold block">ملاحظات وتوجيهات الطلبية بدقة واحترافية:</span>
                        <p className="text-[10.5px] text-slate-650 mt-1 font-serif leading-relaxed">{selectedOrderDetails.notes}</p>
                      </div>
                    )}

                    {/* Shipping Details if applicable */}
                    {selectedOrderDetails.isShipping && (
                      <div className="p-2.5 bg-sky-50/30 border border-sky-100 rounded-lg flex justify-between items-center text-[11px] font-sans">
                        <span className="text-slate-600 font-bold">رعاية الشحن والتوصيل للمنزل:</span>
                        <div className="text-right font-mono text-slate-800 flex items-center gap-2">
                          <span className="bg-sky-100 text-sky-800 px-2 py-0.5 rounded font-sans font-bold text-[9px]">مفعل لشحن العنوان 🚚</span>
                          <span className="font-bold">{selectedOrderDetails.shippingFees ? `${selectedOrderDetails.shippingFees.toFixed(1)} ر.س` : 'اتركت فارغة'}</span>
                        </div>
                      </div>
                    )}

                    {/* Action toggles: Status Updates */}
                    <div className="space-y-1.5 pt-2 border-t border-slate-100">
                      <span className="block text-[10px] text-slate-400 font-bold">تعديل حالة ومسؤولية الطلب:</span>
                      <div className="grid grid-cols-2 gap-1.5 text-[10.5px]">
                        
                        <button
                          onClick={() => handleUpdateOrderStatus(selectedOrderDetails.id, 'processing')}
                          className={`py-1.5 px-2 font-bold rounded-lg border transition ${
                            selectedOrderDetails.status === 'processing' 
                              ? 'bg-blue-600 text-white border-blue-600' 
                              : 'bg-slate-55 bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                          }`}
                        >
                          تحت التجهيز ⚙️
                        </button>

                        <button
                          onClick={() => handleUpdateOrderStatus(selectedOrderDetails.id, 'shipped')}
                          className={`py-1.5 px-2 font-bold rounded-lg border transition ${
                            selectedOrderDetails.status === 'shipped' 
                              ? 'bg-indigo-600 text-white border-indigo-600' 
                              : 'bg-slate-55 bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                          }`}
                        >
                          تم الشحن 🚚
                        </button>

                        <button
                          onClick={() => handleUpdateOrderStatus(selectedOrderDetails.id, 'completed')}
                          className={`py-1.5 px-2 font-bold rounded-lg border transition ${
                            selectedOrderDetails.status === 'completed' 
                              ? 'bg-emerald-600 text-white border-emerald-600' 
                              : 'bg-slate-55 bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                          }`}
                        >
                          مكتمل الاستلام  
                        </button>

                        <button
                          onClick={() => handleUpdateOrderStatus(selectedOrderDetails.id, 'cancelled')}
                          className={`py-1.5 px-2 font-bold rounded-lg border transition ${
                            selectedOrderDetails.status === 'cancelled' 
                              ? 'bg-rose-650 text-white border-rose-650' 
                              : 'bg-slate-55 bg-white text-rose-600 border-slate-200 hover:bg-slate-50'
                          }`}
                        >
                          إلغاء المعاملة ❌
                        </button>

                      </div>
                    </div>

                    {/* Total balance row */}
                    <div className="pt-3 border-t border-slate-100 space-y-2">
                      {selectedOrderDetails.isShipping && (
                        <div className="space-y-1 text-[10px] text-slate-500 font-mono">
                          <div className="flex justify-between">
                            <span>مجموع الكتب:</span>
                            <span>{(selectedOrderDetails.totalAmount - (selectedOrderDetails.shippingFees || 0)).toFixed(1)} ر.س</span>
                          </div>
                          <div className="flex justify-between">
                            <span>أجور وتكاليف الشحن:</span>
                            <span>{selectedOrderDetails.shippingFees ? `+ ${selectedOrderDetails.shippingFees.toFixed(1)}` : '0.0'} ر.س</span>
                          </div>
                        </div>
                      )}
                      <div className="flex justify-between items-center pt-2 border-t border-slate-100/60">
                        <div>
                          <span className="text-[10px] text-slate-450 font-bold block">إجمالي المقبوضات النهائي</span>
                          <span className="text-base font-bold font-mono text-sky-700">{selectedOrderDetails.totalAmount.toFixed(1)} ر.س</span>
                        </div>
                        <button
                          onClick={() => handleDeleteOrder(selectedOrderDetails.id)}
                          className="px-2.5 py-1.5 bg-rose-50 hover:bg-rose-100 border border-rose-150 text-rose-800 text-[10px] font-bold rounded-lg transition"
                        >
                          مسح نهائي
                        </button>
                      </div>
                    </div>

                  </div>
                ) : (
                  <div className="py-16 text-center text-slate-450 font-serif text-xs leading-relaxed">
                    <FileText className="w-8 h-8 text-slate-350 mx-auto mb-2" />
                    اضغط على أي طلبية في سجل الصفقات بالجانب الأيمن لعرض الفاتورة وتغيير موضع رعاية الطلب وتجهيزه.
                  </div>
                )}
              </div>

            </div>

          </div>
        )}

        {/* TAB 4: ACCOUNTING BOOK & LEDGER (NEW) */}
        {managerTab === 'ledger' && (
          <div className="space-y-6">
            
            {/* Header section with description */}
            <div className="bg-slate-900 border border-emerald-500/20 rounded-2xl p-6 relative overflow-hidden shadow-xs">
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-3xl" />
              <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <h3 className="text-base font-black text-emerald-400 font-serif flex items-center gap-2">
                    <Coins className="w-5 h-5 text-emerald-400 animate-pulse" />
                    دفتر الحسابات والقيود المالية الموحد
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed max-w-2xl font-sans">
                    هنا يُسجَّل كل إيراد ومصروف؛ حيث تصب مبيعات الكتب والطلبيات المكتملة تلقائياً في خانة الإيرادات، مع إمكانية تدوين وتوثيق كافة التكاليف والمصروفات التشغيلية والمطبعية لتحديد هامش الربح الإجمالي بدقة بالغة.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsAddingExpense(!isAddingExpense)}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition flex items-center gap-1.5 shrink-0 shadow-xs cursor-pointer"
                >
                  {isAddingExpense ? <X className="w-3.5 h-3.5" /> : <PlusCircle className="w-3.5 h-3.5" />}
                  {isAddingExpense ? 'إلغاء التدوين' : 'تسجيل مصروف جديد'}
                </button>
              </div>
            </div>

            {/* Collapsible Add Expense Form */}
            <AnimatePresence>
              {isAddingExpense && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <form onSubmit={handleAddExpenseSubmit} className="bg-[#0e1726] border border-emerald-500/25 rounded-2xl p-5 space-y-4 shadow-sm">
                    <h4 className="text-xs font-bold text-emerald-300 font-serif">📝 قيد مصروف تشغيلي جديد بالدفتر</h4>
                    
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <div className="md:col-span-2">
                        <label className="block text-[11px] font-bold text-slate-400 mb-1">البيان / وصف المصروف *</label>
                        <input
                          type="text"
                          required
                          value={expDesc}
                          onChange={(e) => setExpDesc(e.target.value)}
                          placeholder="مثال: شراء ورق مقوى لتجليد الدواوين..."
                          className="w-full px-3 py-2 text-xs font-semibold focus:outline-none"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-[11px] font-bold text-slate-400 mb-1">القيمة المالية (ر.س) *</label>
                        <input
                          type="number"
                          step="0.01"
                          required
                          min="0.1"
                          value={expAmount}
                          onChange={(e) => setExpAmount(e.target.value)}
                          placeholder="مثال: 75.5"
                          className="w-full px-3 py-2 text-xs font-mono font-bold focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-slate-400 mb-1">تصنيف النفقة</label>
                        <select
                          value={expCategory}
                          onChange={(e) => setExpCategory(e.target.value)}
                          className="w-full px-3 py-2 text-xs font-semibold focus:outline-none"
                        >
                          <option value="تشغيل وتوريد">تشغيل وتوريد (ورق، حبر)</option>
                          <option value="تصنيع وتجليد">تصنيع وتجليد (جلود، زينة)</option>
                          <option value="توزيع وشحن">توزيع وشحن (طرود، شحن)</option>
                          <option value="تأليف ومكافآت">تأليف ومكافآت رواد</option>
                          <option value="أخرى">نفقات تشغيلية أخرى</option>
                        </select>
                      </div>
                    </div>

                    <div className="flex justify-end gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => setIsAddingExpense(false)}
                        className="px-3.5 py-1.5 border border-slate-750 hover:bg-slate-800 text-slate-400 rounded-lg text-xs font-bold transition"
                      >
                        إلغاء
                      </button>
                      <button
                        type="submit"
                        className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold shadow-xs transition"
                      >
                        إدراج في الحسابات
                      </button>
                    </div>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Financial Ledger Statistics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              
              <div className="bg-[#0e1726] border border-emerald-500/20 rounded-2xl p-5 relative overflow-hidden shadow-xs">
                <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-full blur-2xl" />
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-xs text-slate-400 font-bold block">إجمالي الإيرادات (المبيعات)</span>
                    <h3 className="text-2xl font-black font-mono text-emerald-400 mt-1.5">
                      {totalSalesRevenue.toFixed(1)} <span className="text-xs font-sans text-slate-500 font-bold">ر.س</span>
                    </h3>
                  </div>
                  <div className="p-2.5 bg-emerald-500/10 rounded-xl text-emerald-400 border border-emerald-500/20">
                    <TrendingUp className="w-5 h-5 animate-pulse" />
                  </div>
                </div>
                <div className="text-[10px] text-slate-450 mt-3 font-medium flex items-center gap-1">
                  <span>●</span> صفقات الكتب المشحونة والمسلمة
                </div>
              </div>

              <div className="bg-[#0e1726] border border-rose-500/20 rounded-2xl p-5 relative overflow-hidden shadow-xs">
                <div className="absolute top-0 right-0 w-24 h-24 bg-rose-500/5 rounded-full blur-2xl" />
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-xs text-slate-400 font-bold block">إجمالي نفقات التشغيل</span>
                    <h3 className="text-2xl font-black font-mono text-rose-400 mt-1.5">
                      {totalExpenses.toFixed(1)} <span className="text-xs font-sans text-slate-500 font-bold">ر.س</span>
                    </h3>
                  </div>
                  <div className="p-2.5 bg-rose-500/10 rounded-xl text-rose-400 border border-rose-500/20">
                    <TrendingDown className="w-5 h-5" />
                  </div>
                </div>
                <div className="text-[10px] text-slate-450 mt-3 font-medium flex items-center gap-1">
                  <span>●</span> المشتريات والمحابر والتجليد والطرود
                </div>
              </div>

              <div className={`bg-[#0e1726] border rounded-2xl p-5 relative overflow-hidden shadow-xs ${netProfitLoss >= 0 ? 'border-emerald-500/20' : 'border-rose-500/20'}`}>
                <div className="absolute top-0 right-0 w-24 h-24 bg-sky-500/5 rounded-full blur-2xl" />
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-xs text-slate-400 font-bold block">صافي الرصيد المالي</span>
                    <h3 className={`text-2xl font-black font-mono mt-1.5 ${netProfitLoss >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {netProfitLoss >= 0 ? `+${netProfitLoss.toFixed(1)}` : netProfitLoss.toFixed(1)} <span className="text-xs font-sans text-slate-500 font-bold">ر.س</span>
                    </h3>
                  </div>
                  <div className={`p-2.5 rounded-xl border ${netProfitLoss >= 0 ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border-rose-500/20'}`}>
                    <CreditCard className="w-5 h-5" />
                  </div>
                </div>
                <div className="text-[10px] text-slate-450 mt-3 font-medium">
                  {netProfitLoss >= 0 ? (
                    <span className="text-emerald-400 font-bold flex items-center gap-1">🟢 صافي أرباح تراكمية ممتازة</span>
                  ) : (
                    <span className="text-rose-400 font-bold flex items-center gap-1">🔴 عجز مالي مؤقت بسبب النفقات</span>
                  )}
                </div>
              </div>

              <div className="bg-[#0e1726] border border-sky-500/20 rounded-2xl p-5 relative overflow-hidden shadow-xs">
                <div className="absolute top-0 right-0 w-24 h-24 bg-sky-500/5 rounded-full blur-2xl" />
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-xs text-slate-400 font-bold block">هامش الربح الإجمالي</span>
                    <h3 className="text-2xl font-black font-mono text-sky-400 mt-1.5">
                      {totalSalesRevenue > 0 ? (((totalSalesRevenue - totalExpenses) / totalSalesRevenue) * 100).toFixed(1) : '0.0'} <span className="text-xs font-sans text-slate-500 font-bold">%</span>
                    </h3>
                  </div>
                  <div className="p-2.5 bg-sky-500/10 rounded-xl text-sky-400 border border-sky-500/20">
                    <BarChart3 className="w-5 h-5" />
                  </div>
                </div>
                <div className="text-[10px] text-slate-450 mt-3 font-medium">
                  نسبة العوائد المحققة من حجم الإيراد
                </div>
              </div>

            </div>

            {/* Charts section - Visual Data Graphics */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Financial Balance Comparison Chart */}
              <div className="bg-[#0e1726] border border-slate-800 rounded-2xl p-5 shadow-xs">
                <h4 className="text-xs font-black text-slate-300 mb-4 font-serif flex items-center gap-1.5">
                  <BarChart3 className="w-4 h-4 text-emerald-400" />
                  مقارنة المبيعات والمصروفات (ر.س)
                </h4>

                <div className="flex justify-center items-center py-6">
                  {/* Custom Responsive, Animated SVG Bar Chart */}
                  <svg className="w-full max-w-sm h-48" viewBox="0 0 320 160">
                    {/* Background Grid Lines */}
                    <line x1="20" y1="20" x2="300" y2="20" stroke="#1e293b" strokeDasharray="3 3" />
                    <line x1="20" y1="60" x2="300" y2="60" stroke="#1e293b" strokeDasharray="3 3" />
                    <line x1="20" y1="100" x2="300" y2="100" stroke="#1e293b" strokeDasharray="3 3" />
                    <line x1="20" y1="130" x2="300" y2="130" stroke="#1e293b" />

                    {/* Gradient Declarations */}
                    <defs>
                      <linearGradient id="salesGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#34d399" />
                        <stop offset="100%" stopColor="#059669" />
                      </linearGradient>
                      <linearGradient id="expGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#fca5a5" />
                        <stop offset="100%" stopColor="#dc2626" />
                      </linearGradient>
                    </defs>

                    {/* Sales Column */}
                    <rect
                      x="70"
                      y={130 - Math.min(105, (totalSalesRevenue / (Math.max(totalSalesRevenue, totalExpenses, 100) || 1)) * 100)}
                      width="45"
                      height={Math.min(105, (totalSalesRevenue / (Math.max(totalSalesRevenue, totalExpenses, 100) || 1)) * 100)}
                      rx="6"
                      fill="url(#salesGrad)"
                      className="transition-all duration-700 ease-out hover:opacity-90 cursor-pointer"
                    />
                    <text x="92.5" y={120 - Math.min(105, (totalSalesRevenue / (Math.max(totalSalesRevenue, totalExpenses, 100) || 1)) * 100)} fill="#34d399" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
                      {totalSalesRevenue.toFixed(0)}
                    </text>
                    <text x="92.5" y="148" fill="#94a3b8" fontSize="11" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">
                      المبيعات
                    </text>

                    {/* Expenses Column */}
                    <rect
                      x="195"
                      y={130 - Math.min(105, (totalExpenses / (Math.max(totalSalesRevenue, totalExpenses, 100) || 1)) * 100)}
                      width="45"
                      height={Math.min(105, (totalExpenses / (Math.max(totalSalesRevenue, totalExpenses, 100) || 1)) * 100)}
                      rx="6"
                      fill="url(#expGrad)"
                      className="transition-all duration-700 ease-out hover:opacity-90 cursor-pointer"
                    />
                    <text x="217.5" y={120 - Math.min(105, (totalExpenses / (Math.max(totalSalesRevenue, totalExpenses, 100) || 1)) * 100)} fill="#fca5a5" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
                      {totalExpenses.toFixed(0)}
                    </text>
                    <text x="217.5" y="148" fill="#94a3b8" fontSize="11" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">
                      المصروفات
                    </text>
                  </svg>
                </div>
                <p className="text-[10px] text-center text-slate-400 mt-1 font-sans">الأرقام بالعملة المحلية (ر.س)، وتتحدَّث تلقائياً مع تسجيل النفقات والمبيعات.</p>
              </div>

              {/* Expense Category Share (Proportional Donut Chart) */}
              <div className="bg-[#0e1726] border border-slate-800 rounded-2xl p-5 shadow-xs flex flex-col justify-between">
                <div>
                  <h4 className="text-xs font-black text-slate-300 mb-4 font-serif flex items-center gap-1.5">
                    <Coins className="w-4 h-4 text-emerald-400" />
                    توزيع نفقات ومصروفات الطباعة بالقطاع
                  </h4>
                  
                  <div className="grid grid-cols-12 gap-4 items-center py-2">
                    {/* SVG Donut Chart */}
                    <div className="col-span-12 sm:col-span-6 flex justify-center">
                      <svg className="w-32 h-32" viewBox="0 0 40 40">
                        <circle cx="20" cy="20" r="15.91549430918954" fill="transparent" stroke="#1e293b" strokeWidth="4" />
                        
                        {/* Segment mapping based on categories */}
                        {(() => {
                          const cats = ['تشغيل وتوريد', 'تصنيع وتجليد', 'توزيع وشحن', 'تأليف ومكافآت', 'أخرى'];
                          const colors = ['#10b981', '#f59e0b', '#6366f1', '#ec4899', '#94a3b8'];
                          let accumulatedPercent = 0;
                          
                          return cats.map((cat, idx) => {
                            const amt = expenses.filter(e => e.category === cat).reduce((s, e) => s + e.amount, 0);
                            if (amt === 0) return null;
                            const percent = (amt / (totalExpenses || 1)) * 100;
                            const strokeDash = `${percent} ${100 - percent}`;
                            const strokeOffset = 100 - accumulatedPercent + 25; // start from top
                            accumulatedPercent += percent;
                            
                            return (
                              <circle
                                key={cat}
                                cx="20"
                                cy="20"
                                r="15.91549430918954"
                                fill="transparent"
                                stroke={colors[idx]}
                                strokeWidth="4.2"
                                strokeDasharray={strokeDash}
                                strokeDashoffset={strokeOffset}
                                className="transition-all duration-500 hover:stroke-[5px]"
                              />
                            );
                          });
                        })()}
                        
                        {/* Center details */}
                        <circle cx="20" cy="20" r="11" fill="#0e1726" />
                        <text x="20" y="22" textAnchor="middle" fill="#f8fafc" fontSize="6.5" fontWeight="black" fontFamily="sans-serif">
                          100%
                        </text>
                      </svg>
                    </div>

                    {/* Explanatory legend column */}
                    <div className="col-span-12 sm:col-span-6 space-y-2 text-xs">
                      {[
                        { name: 'تشغيل وتوريد', color: 'bg-emerald-500' },
                        { name: 'تصنيع وتجليد', color: 'bg-amber-500' },
                        { name: 'توزيع وشحن', color: 'bg-indigo-500' },
                        { name: 'تأليف ومكافآت', color: 'bg-pink-500' },
                        { name: 'أخرى', color: 'bg-slate-400' }
                      ].map((item) => {
                        const amt = expenses.filter(e => e.category === item.name).reduce((s, e) => s + e.amount, 0);
                        const pct = totalExpenses > 0 ? ((amt / totalExpenses) * 100).toFixed(0) : '0';
                        return (
                          <div key={item.name} className="flex justify-between items-center bg-slate-900/45 px-2.5 py-1 rounded">
                            <span className="flex items-center gap-1.5 font-bold text-slate-300 text-[10.5px]">
                              <span className={`w-2 h-2 rounded-full ${item.color}`} />
                              {item.name}
                            </span>
                            <span className="font-mono font-black text-slate-300 text-[11px]">{pct}% ({amt.toFixed(0)} ر.س)</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
                <p className="text-[10px] text-slate-400 pt-2 font-sans">تُظهر الرسم البياني الدائري نسبة مساهمة كل بند تشغيلي في ميزانية النشر الكلية.</p>
              </div>

            </div>

            {/* The Ultimate Double-Entry Chronological Financial Ledger Table */}
            <div className="bg-[#0e1726] border border-slate-800 rounded-2xl p-5 shadow-xs">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4 pb-3 border-b border-slate-800">
                <div>
                  <h3 className="text-sm font-black text-slate-200 font-serif flex items-center gap-1.5">
                    <FileText className="w-4.5 h-4.5 text-emerald-400" />
                    مسير اليومية وسجل المعاملات العام
                  </h3>
                  <p className="text-[11px] text-slate-400 mt-0.5">دفتر القيود المزدوجة التلقائي للأرباح، المبيعات والمشتريات</p>
                </div>
                <div className="text-[11px] text-slate-400 font-sans font-bold bg-slate-900 px-3 py-1 rounded-full border border-slate-800">
                  إجمالي القيود: <span className="text-emerald-400 font-mono">{
                    expenses.length + orders.filter(o => o.status === 'completed' || o.status === 'shipped').length
                  }</span> معاملة نشطة
                </div>
              </div>

              {/* Transactions merging on the fly */}
              {(() => {
                const ledgerTransactions = [
                  ...orders
                    .filter(o => o.status === 'completed' || o.status === 'shipped')
                    .map(o => ({
                      id: o.id,
                      type: 'revenue',
                      description: `إيراد طلبية مطبوعات للعميل: ${o.customerName} (${o.items.length} كتب)`,
                      amount: o.totalAmount,
                      date: o.orderDate,
                      category: 'مبيعات مطبوعات'
                    })),
                  ...expenses.map(e => ({
                    id: e.id,
                    type: 'expense',
                    description: e.description,
                    amount: e.amount,
                    date: e.date,
                    category: e.category
                  }))
                ].sort((a, b) => b.date.localeCompare(a.date));

                if (ledgerTransactions.length === 0) {
                  return (
                    <div className="py-12 text-center text-slate-400 text-xs font-serif leading-relaxed">
                      لا توجد أي قيود مالية مدونة حتى الآن بالدفتر. سيتم تسجيل القيود تلقائياً بمجرد إكمال الصفقات بسجل المبيعات، أو تسجيل مصروفات تشغيلية.
                    </div>
                  );
                }

                return (
                  <div className="overflow-x-auto">
                    <table className="w-full text-right text-xs">
                      <thead>
                        <tr className="border-b border-slate-800 text-slate-400 text-[11px] font-bold">
                          <th className="pb-3 pt-1">تاريخ المعاملة</th>
                          <th className="pb-3 pt-1">نوع الحركة</th>
                          <th className="pb-3 pt-1">بيان السند / الوصف المالي</th>
                          <th className="pb-3 pt-1">بند الحساب</th>
                          <th className="pb-3 pt-1">القيمة</th>
                          <th className="pb-3 pt-1 text-left">إجراء</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/60 font-semibold text-slate-300">
                        {ledgerTransactions.map((tx) => (
                          <tr key={tx.id} className="hover:bg-slate-900/30 transition-colors">
                            <td className="py-3 font-mono text-slate-400 text-[11px]">{tx.date}</td>
                            <td className="py-3">
                              {tx.type === 'revenue' ? (
                                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full text-[10px] font-bold">
                                  إيراد مبيعات 🟢
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-rose-500/10 text-rose-400 border border-rose-500/20 rounded-full text-[10px] font-bold">
                                  مصروف تشغيلي 🔴
                                </span>
                              )}
                            </td>
                            <td className="py-3 text-slate-100 max-w-xs truncate" title={tx.description}>
                              {tx.description}
                            </td>
                            <td className="py-3 text-[11px] text-slate-400 font-serif">{tx.category}</td>
                            <td className={`py-3 font-mono font-bold text-[13px] ${tx.type === 'revenue' ? 'text-emerald-400' : 'text-rose-400'}`}>
                              {tx.type === 'revenue' ? '+' : '-'}{tx.amount.toFixed(1)} ر.س
                            </td>
                            <td className="py-3 text-left">
                              {tx.type === 'expense' ? (
                                <button
                                  type="button"
                                  onClick={() => handleDeleteExpense(tx.id)}
                                  className="p-1.5 hover:bg-rose-500/15 text-rose-400 hover:text-rose-300 rounded transition-all cursor-pointer"
                                  title="مسح من الحسابات"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              ) : (
                                <span className="text-[10px] text-slate-550 font-normal pl-2 select-none">تلقائي من البيع</span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                );
              })()}
            </div>

          </div>
        )}

      </div>
      </div>

      <CopyrightBadge lang={lang} />

    </div>
  );
}
