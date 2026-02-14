import React, { useState, useEffect } from 'react';
import {
  Package, Truck, Clock, CheckCircle, FileText, ArrowRight, User,
  MapPin, Scale, Hash, Search, Lock, LogOut, Edit2, Save, X,
  ChevronRight, Filter, AlertCircle, Shield, Calendar,
  Download, RefreshCw, ChevronLeft, Bell, Settings, TrendingUp,
  Activity, LayoutGrid, Box, TruckIcon
} from 'lucide-react';

// --- CONFIGURACIÓN Y DATOS ---
const AREAS_LAUREATE = [
  { id: 1, nombre: "Recursos Humanos", string: "RH-LATE-001" },
  { id: 2, nombre: "Admisión UPC", string: "ADM-UPC-102" },
  { id: 3, nombre: "Contabilidad UPN", string: "CON-UPN-305" },
  { id: 4, nombre: "Sistemas Cibertec", string: "SYS-CIB-404" },
  { id: 5, nombre: "Marketing Corporativo", string: "MKT-CORP-500" },
  { id: 6, nombre: "Logística", string: "LOG-GEN-600" },
  { id: 7, nombre: "Dirección Académica", string: "DIR-ACA-700" },
];

const TIPOS_ENVIO = ["Sobre", "Caja", "Valija", "Otro"];
const ESTADOS = ["Pendiente", "En Ruta", "Entregado", "Cancelado"];

// --- COMPONENTE PRINCIPAL ---
export default function App() {
  const [currentView, setCurrentView] = useState('landing');
  const [isAdmin, setIsAdmin] = useState(false);
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Datos simulados (Mock Data)
  const [requests, setRequests] = useState([
    { id: 'REQ-8821', timestamp: new Date(Date.now() - 86400000), status: 'Entregado', solicitante: 'Ana García', area: 'Recursos Humanos', stringCode: 'RH-LATE-001', origen: 'Sede San Isidro', destino: 'Campus Villa', tipo: 'Sobre', peso: '0.2kg', cantidad: 1, detalles: 'Contratos firmados urgentes para rectorado' },
    { id: 'REQ-9932', timestamp: new Date(), status: 'En Ruta', solicitante: 'Carlos Díaz', area: 'Sistemas Cibertec', stringCode: 'SYS-CIB-404', origen: 'Miraflores', destino: 'Independencia', tipo: 'Caja', peso: '5kg', cantidad: 3, detalles: 'Monitores para laboratorio A-203' },
    { id: 'REQ-9933', timestamp: new Date(), status: 'Pendiente', solicitante: 'Lucía Méndez', area: 'Admisión UPC', stringCode: 'ADM-UPC-102', origen: 'Monterrico', destino: 'San Miguel', tipo: 'Valija', peso: '2kg', cantidad: 1, detalles: 'Folletos campaña 2026-1' },
    { id: 'REQ-9934', timestamp: new Date(), status: 'Pendiente', solicitante: 'Jorge Ruiz', area: 'Marketing Corporativo', stringCode: 'MKT-CORP-500', origen: 'San Borja', destino: 'Monterrico', tipo: 'Otro', peso: '10kg', cantidad: 1, detalles: 'Stand publicitario desarmable' },
  ]);

  const [formData, setFormData] = useState({
    solicitante: '', area: '', stringCode: '', origen: '', destino: '', tipo: 'Sobre', peso: '', cantidad: 1, detalles: ''
  });
  const [filterStatus, setFilterStatus] = useState('Todos');
  const [searchTerm, setSearchTerm] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editFormData, setEditFormData] = useState({});
  const [notification, setNotification] = useState(null);

  // --- LÓGICA ---
  const handleAdminLogin = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      // Cualquier contraseña entra (según tu petición anterior)
      if (password.trim().length > 0) {
        setIsAdmin(true);
        setCurrentView('admin-dashboard');
        setLoginError('');
        setPassword('');
        showNotification("Bienvenido al Centro de Comando", "success");
      } else {
        setLoginError('Ingrese credenciales válidas');
      }
    }, 1000);
  };

  const logout = () => {
    setIsAdmin(false);
    setCurrentView('landing');
    setEditingId(null);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleAreaSelect = (e) => {
    const areaName = e.target.value;
    const areaObj = AREAS_LAUREATE.find(a => a.nombre === areaName);
    setFormData(prev => ({
      ...prev,
      area: areaName,
      stringCode: areaObj ? areaObj.string : ''
    }));
  };

  const submitRequest = (e) => {
    e.preventDefault();
    const newReq = {
      id: `REQ-${Math.floor(Math.random() * 9000) + 1000}`,
      timestamp: new Date(),
      status: 'Pendiente',
      ...formData
    };
    setRequests([newReq, ...requests]);
    showNotification("Orden procesada exitosamente", "success");
    setFormData({ solicitante: '', area: '', stringCode: '', origen: '', destino: '', tipo: 'Sobre', peso: '', cantidad: 1, detalles: '' });
    setCurrentView('tracking');
  };

  const startEdit = (req) => { setEditingId(req.id); setEditFormData({ ...req }); };
  const cancelEdit = () => { setEditingId(null); setEditFormData({}); };
  const saveEdit = () => {
    setRequests(requests.map(r => r.id === editingId ? editFormData : r));
    setEditingId(null);
    showNotification("Base de datos actualizada", "success");
  };
  const handleStatusChange = (id, newStatus) => {
    setRequests(requests.map(r => r.id === id ? { ...r, status: newStatus } : r));
  };

  const showNotification = (msg, type) => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 3000);
  };

  // --- UI ELEMENTS ---
  const StatusBadge = ({ status }) => {
    const config = {
      'Pendiente': { bg: 'bg-amber-100', text: 'text-amber-700', ring: 'ring-amber-600/20', icon: Clock },
      'En Ruta': { bg: 'bg-blue-100', text: 'text-blue-700', ring: 'ring-blue-600/20', icon: Truck },
      'Entregado': { bg: 'bg-emerald-100', text: 'text-emerald-700', ring: 'ring-emerald-600/20', icon: CheckCircle },
      'Cancelado': { bg: 'bg-slate-100', text: 'text-slate-600', ring: 'ring-slate-500/20', icon: X },
    };
    const style = config[status] || config['Cancelado'];
    const Icon = style.icon;

    return (
      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ring-1 ring-inset ${style.bg} ${style.text} ${style.ring} shadow-sm transition-all hover:scale-105`}>
        <Icon size={12} strokeWidth={3} />
        {status.toUpperCase()}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans text-slate-900 flex flex-col antialiased selection:bg-red-100 selection:text-red-900">

      {/* TOAST NOTIFICATION - Floating & Blurry */}
      {notification && (
        <div className="fixed top-6 left-1/2 transform -translate-x-1/2 z-[100] animate-in slide-in-from-top fade-in duration-500">
          <div className={`px-6 py-3 rounded-full shadow-2xl backdrop-blur-md border border-white/20 text-sm font-bold flex items-center gap-3 ${notification.type === 'error' ? 'bg-red-600/90 text-white' : 'bg-slate-900/90 text-white'}`}>
            {notification.type === 'success' ? <CheckCircle size={18} className="text-emerald-400" /> : <AlertCircle size={18} />}
            {notification.msg}
          </div>
        </div>
      )}

      {/* HEADER PREMIUM - Glassmorphism */}
      <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-white/80 border-b border-slate-200/60 support-[backdrop-filter]:bg-white/60">
        <div className="max-w-[1600px] mx-auto px-6 h-20 flex justify-between items-center">

          <div className="flex items-center gap-4 cursor-pointer group" onClick={() => !isAdmin && setCurrentView('landing')}>
            <div className="relative">
              <div className="absolute inset-0 bg-red-600 blur rounded-lg opacity-40 group-hover:opacity-60 transition-opacity"></div>
              <div className="relative bg-gradient-to-br from-red-600 to-red-800 p-2.5 rounded-xl shadow-lg group-hover:shadow-red-500/30 transition-all group-hover:scale-105">
                <LayoutGrid size={22} className="text-white" />
              </div>
            </div>
            <div>
              <h1 className="text-lg font-black tracking-tight text-slate-900">Laureate<span className="text-red-600">Go</span></h1>
              <p className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Internal Logistics Platform</p>
            </div>
          </div>

          {isAdmin ? (
            <div className="flex items-center gap-6">
              {/* Nav Items - Desktop */}
              <nav className="hidden md:flex items-center gap-1 bg-slate-100/50 p-1 rounded-full border border-slate-200">
                <button className="px-4 py-1.5 rounded-full text-xs font-bold bg-white text-slate-900 shadow-sm border border-slate-200">Dashboard</button>
                <button className="px-4 py-1.5 rounded-full text-xs font-bold text-slate-500 hover:text-slate-800 hover:bg-slate-200/50 transition-colors">Reportes</button>
                <button className="px-4 py-1.5 rounded-full text-xs font-bold text-slate-500 hover:text-slate-800 hover:bg-slate-200/50 transition-colors">Config</button>
              </nav>

              <div className="flex items-center gap-3 border-l border-slate-200 pl-6">
                <div className="text-right hidden sm:block">
                  <p className="text-xs font-bold text-slate-900">Jefatura Logística</p>
                  <p className="text-[10px] text-emerald-600 font-bold flex items-center justify-end gap-1"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span> Online</p>
                </div>
                <button onClick={logout} className="p-2.5 rounded-full bg-slate-100 hover:bg-red-50 text-slate-500 hover:text-red-600 transition-all border border-slate-200 group" title="Cerrar Sesión">
                  <LogOut size={18} className="group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </div>
          ) : (
            <div className="hidden sm:flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500"></span>
              <span className="text-xs font-bold text-slate-500 tracking-wide">SYSTEM OPERATIONAL</span>
            </div>
          )}
        </div>
      </header>

      {/* CONTENIDO PRINCIPAL */}
      <main className="flex-grow w-full max-w-[1600px] mx-auto p-4 lg:p-8">

        {/* VISTA: LANDING (World Class Hero) */}
        {currentView === 'landing' && (
          <div className="flex flex-col items-center justify-center min-h-[75vh] animate-in fade-in zoom-in duration-700">

            <div className="text-center mb-16 relative">
              <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-64 h-64 bg-red-500/10 rounded-full blur-3xl"></div>
              <span className="relative inline-block py-1 px-3 rounded-full bg-slate-900 text-white text-[10px] font-bold tracking-widest mb-6 shadow-xl shadow-slate-900/20">
                NUEVA VERSIÓN 3.0
              </span>
              <h2 className="relative text-5xl md:text-7xl font-black text-slate-900 mb-6 tracking-tight leading-tight">
                Logística Corporativa <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-400">Sin Fricción.</span>
              </h2>
              <p className="relative text-slate-500 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
                Plataforma unificada para la gestión de valijas, paquetería y activos de la red Laureate. Control total, desde la solicitud hasta la entrega.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-5xl px-4 relative z-10">
              {/* Card Colaborador */}
              <button onClick={() => setCurrentView('form')} className="group relative overflow-hidden bg-white p-1 rounded-3xl transition-all duration-500 hover:shadow-2xl hover:shadow-slate-200 hover:-translate-y-2">
                <div className="absolute inset-0 bg-gradient-to-br from-slate-100 via-white to-white rounded-3xl"></div>
                <div className="relative h-full bg-white rounded-[22px] p-8 flex flex-col border border-slate-100">
                  <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <User size={32} className="text-red-600" strokeWidth={2.5} />
                  </div>
                  <h3 className="text-2xl font-black text-slate-900 mb-2">Portal Colaborador</h3>
                  <p className="text-slate-500 text-sm mb-8 leading-relaxed">
                    Gestiona tus envíos diarios. Interfaz simplificada para creación rápida de guías y rastreo en tiempo real.
                  </p>
                  <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-6">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Acceso General</span>
                    <div className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-white group-hover:bg-red-600 transition-colors">
                      <ArrowRight size={18} />
                    </div>
                  </div>
                </div>
              </button>

              {/* Card Admin */}
              <button onClick={() => setCurrentView('admin-login')} className="group relative overflow-hidden bg-slate-900 p-1 rounded-3xl transition-all duration-500 hover:shadow-2xl hover:shadow-slate-500/30 hover:-translate-y-2">
                <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-black rounded-3xl"></div>
                <div className="relative h-full bg-slate-900/50 backdrop-blur-sm rounded-[22px] p-8 flex flex-col border border-white/10">
                  <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 border border-white/5">
                    <Shield size={32} className="text-white" strokeWidth={2.5} />
                  </div>
                  <h3 className="text-2xl font-black text-white mb-2">Acceso Jefatura</h3>
                  <p className="text-slate-400 text-sm mb-8 leading-relaxed">
                    Centro de comando para logística. Analíticas, control de flota y gestión de incidencias globales.
                  </p>
                  <div className="mt-auto flex items-center justify-between border-t border-white/10 pt-6">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Credenciales Requeridas</span>
                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-slate-900 group-hover:bg-red-500 group-hover:text-white transition-colors">
                      <Lock size={18} />
                    </div>
                  </div>
                </div>
              </button>
            </div>
          </div>
        )}

        {/* VISTA: LOGIN ADMIN (Modern SaaS Look) */}
        {currentView === 'admin-login' && (
          <div className="flex items-center justify-center min-h-[70vh] animate-in fade-in duration-500">
            <div className="bg-white rounded-[32px] shadow-2xl p-2 w-full max-w-md relative">
              <button onClick={() => setCurrentView('landing')} className="absolute -top-12 right-0 text-slate-400 hover:text-slate-800 transition-colors">
                <X size={24} />
              </button>

              <div className="bg-white rounded-[28px] border border-slate-100 p-8 md:p-10">
                <div className="flex flex-col items-center mb-8">
                  <div className="w-16 h-16 bg-gradient-to-tr from-slate-900 to-slate-700 rounded-2xl flex items-center justify-center shadow-lg shadow-slate-900/20 mb-6">
                    <Activity size={32} className="text-white" />
                  </div>
                  <h2 className="text-2xl font-black text-slate-900">Admin Console</h2>
                  <p className="text-slate-500 text-sm mt-2 text-center">Acceso seguro para gestión de flota y paquetería.</p>
                </div>

                <form onSubmit={handleAdminLogin} className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-[11px] font-bold text-slate-900 uppercase tracking-widest ml-1">Contraseña Maestra</label>
                    <div className="relative group">
                      <Lock className="absolute left-4 top-4 text-slate-400 group-focus-within:text-slate-900 transition-colors" size={18} />
                      <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:bg-white focus:ring-2 focus:ring-slate-900 focus:border-transparent outline-none transition-all placeholder:text-slate-400 font-medium"
                        placeholder="••••••••••••"
                        autoFocus
                      />
                    </div>
                  </div>

                  {loginError && (
                    <div className="p-4 rounded-xl bg-red-50 border border-red-100 text-red-600 text-xs font-bold flex items-center gap-3 animate-pulse">
                      <AlertCircle size={16} /> {loginError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 rounded-xl shadow-xl shadow-slate-900/20 hover:shadow-2xl hover:shadow-slate-900/30 transition-all transform hover:-translate-y-0.5 active:translate-y-0 flex justify-center items-center gap-2"
                  >
                    {isLoading ? <RefreshCw className="animate-spin" size={20} /> : "Desbloquear Panel"}
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* VISTA: ADMIN DASHBOARD (High Density Data Grid) */}
        {currentView === 'admin-dashboard' && (
          <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-700 pb-20">

            {/* Header & Stats */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              <div className="lg:col-span-3 grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: 'Total Envíos', val: requests.length, trend: '+24%', icon: Box, color: 'text-purple-600', bg: 'bg-purple-50' },
                  { label: 'Pendientes', val: requests.filter(r => r.status === 'Pendiente').length, trend: 'Critico', icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
                  { label: 'Activos', val: requests.filter(r => r.status === 'En Ruta').length, trend: 'Estable', icon: Truck, color: 'text-blue-600', bg: 'bg-blue-50' },
                  { label: 'Entregados', val: requests.filter(r => r.status === 'Entregado').length, trend: '99.8%', icon: CheckCircle, color: 'text-emerald-600', bg: 'bg-emerald-50' },
                ].map((stat, idx) => (
                  <div key={idx} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all">
                    <div className="flex justify-between items-start mb-4">
                      <div className={`p-2.5 rounded-lg ${stat.bg}`}>
                        <stat.icon size={18} className={stat.color} />
                      </div>
                      <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${stat.color} ${stat.bg}`}>{stat.trend}</span>
                    </div>
                    <p className="text-3xl font-black text-slate-900">{stat.val}</p>
                    <p className="text-xs font-bold text-slate-400 mt-1 uppercase tracking-wide">{stat.label}</p>
                  </div>
                ))}
              </div>

              {/* Acciones Rápidas */}
              <div className="bg-slate-900 rounded-2xl p-6 text-white shadow-xl shadow-slate-900/20 flex flex-col justify-between relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10"></div>
                <div>
                  <h3 className="text-lg font-bold">Reporte Diario</h3>
                  <p className="text-slate-400 text-xs mt-1">Exportar data para auditoría.</p>
                </div>
                <button className="mt-4 w-full bg-white text-slate-900 py-3 rounded-xl text-xs font-bold hover:bg-slate-100 transition-colors flex items-center justify-center gap-2">
                  <Download size={14} /> Descargar Excel
                </button>
              </div>
            </div>

            {/* Toolbar */}
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-white p-2 rounded-2xl border border-slate-200 shadow-sm">
              <div className="relative w-full md:w-96">
                <Search className="absolute left-4 top-3 text-slate-400" size={18} />
                <input
                  type="text"
                  placeholder="Buscar por tracking, nombre, área..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-11 pr-4 py-2.5 bg-transparent text-sm font-medium text-slate-900 placeholder:text-slate-400 outline-none"
                />
              </div>
              <div className="flex gap-2 w-full md:w-auto p-1">
                <div className="relative">
                  <Filter className="absolute left-3 top-2.5 text-slate-500" size={14} />
                  <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="pl-9 pr-8 py-2 bg-slate-50 hover:bg-slate-100 rounded-lg text-xs font-bold text-slate-700 outline-none appearance-none cursor-pointer transition-colors border border-slate-200"
                  >
                    <option value="Todos">Status: Todos</option>
                    {ESTADOS.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <button className="p-2 bg-slate-50 hover:bg-slate-100 rounded-lg text-slate-500 border border-slate-200 transition-colors"><RefreshCw size={16} /></button>
              </div>
            </div>

            {/* TABLA DE DATOS "PREMIUM" */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-slate-50/80 border-b border-slate-200 backdrop-blur-sm">
                    <tr>
                      <th className="px-6 py-4 w-12"><input type="checkbox" className="rounded border-slate-300 text-red-600 focus:ring-red-500" /></th>
                      <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-widest">Estado Actual</th>
                      <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-widest">Tracking ID</th>
                      <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-widest">Solicitante</th>
                      <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-widest">Ruta</th>
                      <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-widest">Detalle</th>
                      <th className="px-6 py-4 text-right text-[11px] font-black text-slate-400 uppercase tracking-widest">Acción</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {requests
                      .filter(req => filterStatus === 'Todos' || req.status === filterStatus)
                      .filter(req => JSON.stringify(req).toLowerCase().includes(searchTerm.toLowerCase()))
                      .map((req) => (
                        <tr key={req.id} className="group hover:bg-slate-50/80 transition-all">

                          <td className="px-6 py-4 align-top"><input type="checkbox" className="rounded border-slate-300 text-red-600 focus:ring-red-500 mt-1.5" /></td>

                          {/* ESTADO INTERACTIVO */}
                          <td className="px-6 py-4 align-top">
                            <div className="relative group/status">
                              <StatusBadge status={req.status} />
                              <select
                                value={req.status}
                                onChange={(e) => handleStatusChange(req.id, e.target.value)}
                                disabled={editingId === req.id}
                                className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                              />
                              <div className="absolute top-8 left-0 hidden group-hover/status:block z-10 bg-slate-900 text-white text-[10px] px-2 py-1 rounded shadow-lg whitespace-nowrap">
                                Clic para cambiar
                              </div>
                            </div>
                          </td>

                          <td className="px-6 py-4 align-top">
                            <div className="font-mono text-xs font-bold text-slate-900 bg-slate-100 px-2 py-1 rounded w-fit">{req.id}</div>
                            <div className="text-[10px] font-medium text-slate-400 mt-1.5 flex items-center gap-1">
                              <Calendar size={10} /> {req.timestamp.toLocaleDateString()}
                            </div>
                          </td>

                          <td className="px-6 py-4 align-top">
                            {editingId === req.id ? (
                              <div className="space-y-2">
                                <input className="text-xs border rounded p-1.5 w-full bg-white" value={editFormData.solicitante} onChange={e => setEditFormData({ ...editFormData, solicitante: e.target.value })} />
                                <select className="text-xs border rounded p-1.5 w-full bg-white" value={editFormData.area} onChange={e => { const a = AREAS_LAUREATE.find(x => x.nombre === e.target.value); setEditFormData({ ...editFormData, area: e.target.value, stringCode: a?.string || '' }) }}>
                                  {AREAS_LAUREATE.map(a => <option key={a.id} value={a.nombre}>{a.nombre}</option>)}
                                </select>
                              </div>
                            ) : (
                              <div>
                                <div className="font-bold text-sm text-slate-900">{req.solicitante}</div>
                                <div className="text-xs font-medium text-slate-500 mt-0.5">{req.area}</div>
                                <div className="text-[10px] text-slate-400 mt-1 font-mono">{req.stringCode}</div>
                              </div>
                            )}
                          </td>

                          <td className="px-6 py-4 align-top">
                            {editingId === req.id ? (
                              <div className="space-y-2">
                                <input className="text-xs border rounded p-1.5 w-full" value={editFormData.origen} onChange={e => setEditFormData({ ...editFormData, origen: e.target.value })} />
                                <input className="text-xs border rounded p-1.5 w-full" value={editFormData.destino} onChange={e => setEditFormData({ ...editFormData, destino: e.target.value })} />
                              </div>
                            ) : (
                              <div className="flex flex-col gap-2">
                                <div className="flex items-center gap-2">
                                  <div className="w-1.5 h-1.5 rounded-full bg-slate-300"></div>
                                  <span className="text-xs text-slate-500 truncate max-w-[150px]" title={req.origen}>{req.origen}</span>
                                </div>
                                <div className="h-4 border-l border-dashed border-slate-300 ml-[3px]"></div>
                                <div className="flex items-center gap-2">
                                  <div className="w-1.5 h-1.5 rounded-full bg-slate-900"></div>
                                  <span className="text-xs font-bold text-slate-900 truncate max-w-[150px]" title={req.destino}>{req.destino}</span>
                                </div>
                              </div>
                            )}
                          </td>

                          <td className="px-6 py-4 align-top max-w-[200px]">
                            {editingId === req.id ? (
                              <textarea className="text-xs border rounded p-1.5 w-full bg-white" rows="3" value={editFormData.detalles} onChange={e => setEditFormData({ ...editFormData, detalles: e.target.value })} />
                            ) : (
                              <div>
                                <div className="flex gap-2 mb-2">
                                  <span className="px-2 py-0.5 rounded bg-white border border-slate-200 text-[10px] font-bold text-slate-600 shadow-sm">{req.cantidad}x {req.tipo}</span>
                                  <span className="px-2 py-0.5 rounded bg-white border border-slate-200 text-[10px] font-bold text-slate-600 shadow-sm">{req.peso}</span>
                                </div>
                                {req.detalles && <p className="text-[11px] text-slate-400 italic leading-snug line-clamp-2">"{req.detalles}"</p>}
                              </div>
                            )}
                          </td>

                          <td className="px-6 py-4 align-top text-right">
                            {editingId === req.id ? (
                              <div className="flex gap-2 justify-end">
                                <button onClick={saveEdit} className="p-1.5 bg-emerald-100 text-emerald-700 rounded-lg hover:bg-emerald-200 transition-colors"><Save size={14} /></button>
                                <button onClick={cancelEdit} className="p-1.5 bg-slate-100 text-slate-600 rounded-lg hover:bg-slate-200 transition-colors"><X size={14} /></button>
                              </div>
                            ) : (
                              <button onClick={() => startEdit(req)} className="p-2 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-all opacity-0 group-hover:opacity-100">
                                <Edit2 size={16} />
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* VISTA: FORMULARIO (Clean Card Interface) */}
        {currentView === 'form' && (
          <div className="max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-700">
            <button onClick={() => setCurrentView('landing')} className="mb-8 flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-slate-900 transition-colors uppercase tracking-widest">
              <ChevronLeft size={16} /> Volver al Inicio
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

              {/* Columna Izquierda: Formulario Principal */}
              <div className="lg:col-span-8">
                <div className="bg-white rounded-[24px] shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden relative">
                  <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-red-600 to-red-400"></div>

                  <div className="p-8 border-b border-slate-100">
                    <h2 className="text-2xl font-black text-slate-900">Nueva Solicitud</h2>
                    <p className="text-sm text-slate-500 mt-1">Llene los detalles para programar la recolección.</p>
                  </div>

                  <form onSubmit={submitRequest} className="p-8 space-y-8">

                    {/* Section: Who */}
                    <div className="space-y-4">
                      <h3 className="text-[11px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                        <User size={14} /> Identificación
                      </h3>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-slate-700">Área *</label>
                          <div className="relative">
                            <select name="area" value={formData.area} onChange={handleAreaSelect} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-slate-900 outline-none text-sm transition-all appearance-none font-medium" required>
                              <option value="">Seleccione...</option>{AREAS_LAUREATE.map(a => <option key={a.id} value={a.nombre}>{a.nombre}</option>)}
                            </select>
                            <ChevronRight className="absolute right-3 top-3.5 text-slate-400 rotate-90 pointer-events-none" size={14} />
                          </div>
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-slate-700">Código String</label>
                          <div className="relative">
                            <Hash className="absolute left-3 top-3.5 text-slate-400" size={14} />
                            <input type="text" value={formData.stringCode} readOnly className="w-full pl-9 p-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-500 font-mono text-xs font-bold tracking-wide" />
                          </div>
                        </div>
                        <div className="col-span-2 space-y-1.5">
                          <label className="text-xs font-bold text-slate-700">Solicitante *</label>
                          <input type="text" name="solicitante" value={formData.solicitante} onChange={handleFormChange} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-slate-900 outline-none text-sm font-medium transition-all" placeholder="Nombre completo" required />
                        </div>
                      </div>
                    </div>

                    {/* Section: Where */}
                    <div className="space-y-4">
                      <h3 className="text-[11px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                        <MapPin size={14} /> Ruta Logística
                      </h3>
                      <div className="space-y-3 relative pl-4 border-l-2 border-slate-100 ml-1">
                        <div className="relative">
                          <div className="absolute -left-[23px] top-3 w-3 h-3 bg-white border-2 border-slate-300 rounded-full"></div>
                          <input type="text" name="origen" value={formData.origen} onChange={handleFormChange} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-slate-900 outline-none text-sm font-medium transition-all" placeholder="Punto de Origen" required />
                        </div>
                        <div className="relative">
                          <div className="absolute -left-[23px] top-3 w-3 h-3 bg-slate-900 border-2 border-slate-900 rounded-full shadow-lg shadow-slate-900/30"></div>
                          <input type="text" name="destino" value={formData.destino} onChange={handleFormChange} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-slate-900 outline-none text-sm font-medium transition-all" placeholder="Punto de Destino" required />
                        </div>
                      </div>
                    </div>

                    {/* Section: What */}
                    <div className="space-y-4">
                      <h3 className="text-[11px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                        <Package size={14} /> Carga
                      </h3>
                      <div className="grid grid-cols-3 gap-4">
                        <div className="col-span-1 space-y-1.5">
                          <label className="text-xs font-bold text-slate-700">Tipo</label>
                          <select name="tipo" value={formData.tipo} onChange={handleFormChange} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-slate-900 outline-none">{TIPOS_ENVIO.map(t => <option key={t} value={t}>{t}</option>)}</select>
                        </div>
                        <div className="col-span-1 space-y-1.5">
                          <label className="text-xs font-bold text-slate-700">Peso</label>
                          <input type="text" name="peso" value={formData.peso} onChange={handleFormChange} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-slate-900 outline-none" placeholder="Kg" />
                        </div>
                        <div className="col-span-1 space-y-1.5">
                          <label className="text-xs font-bold text-slate-700">Cant.</label>
                          <input type="number" min="1" name="cantidad" value={formData.cantidad} onChange={handleFormChange} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-slate-900 outline-none" />
                        </div>
                        <div className="col-span-3 space-y-1.5">
                          <label className="text-xs font-bold text-slate-700">Notas Adicionales</label>
                          <textarea name="detalles" value={formData.detalles} onChange={handleFormChange} rows="2" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-slate-900 outline-none resize-none" placeholder="Instrucciones especiales para el repartidor..."></textarea>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4">
                      <button type="submit" className="group w-full bg-slate-900 hover:bg-red-600 text-white font-bold py-4 rounded-xl shadow-xl shadow-slate-900/20 hover:shadow-red-600/30 transition-all transform active:scale-[0.98] flex justify-center items-center gap-3">
                        <Truck size={20} className="group-hover:translate-x-1 transition-transform" />
                        <span>Confirmar Solicitud</span>
                      </button>
                    </div>
                  </form>
                </div>
              </div>

              {/* Columna Derecha: Info Panel */}
              <div className="lg:col-span-4 space-y-6">

                {/* Stats Card */}
                <div className="bg-slate-900 text-white p-6 rounded-[24px] shadow-2xl shadow-slate-900/20 relative overflow-hidden group cursor-pointer" onClick={() => setCurrentView('tracking')}>
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10 group-hover:bg-red-500/20 transition-colors"></div>
                  <div className="relative z-10">
                    <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center mb-4 backdrop-blur-sm">
                      <TrendingUp size={20} />
                    </div>
                    <h3 className="text-lg font-bold">Mis Envíos</h3>
                    <p className="text-slate-400 text-sm mt-1 mb-6">Visualiza el estado de tus órdenes activas.</p>

                    <div className="flex items-center justify-between border-t border-white/10 pt-4">
                      <span className="text-2xl font-black">{requests.length}</span>
                      <div className="bg-white text-slate-900 p-2 rounded-full transform group-hover:rotate-45 transition-transform">
                        <ArrowRight size={16} />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Info Card */}
                <div className="bg-white p-6 rounded-[24px] border border-slate-200 shadow-sm">
                  <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
                    <AlertCircle size={16} className="text-amber-500" /> Política de Servicio
                  </h3>
                  <ul className="text-xs text-slate-500 space-y-4">
                    <li className="flex gap-3">
                      <div className="w-6 h-6 rounded-full bg-slate-50 flex items-center justify-center flex-shrink-0 text-slate-900 font-bold">1</div>
                      <span>Cierre de ruta: <strong>4:00 PM</strong>. Solicitudes posteriores pasan al día siguiente.</span>
                    </li>
                    <li className="flex gap-3">
                      <div className="w-6 h-6 rounded-full bg-slate-50 flex items-center justify-center flex-shrink-0 text-slate-900 font-bold">2</div>
                      <span>Peso máximo por guía: <strong>25kg</strong>. Excesos requieren aprobación de Jefatura.</span>
                    </li>
                  </ul>
                </div>

              </div>
            </div>
          </div>
        )}

        {/* VISTA: TRACKING (Timeline Experience) */}
        {currentView === 'tracking' && (
          <div className="max-w-3xl mx-auto animate-in fade-in slide-in-from-right-8 duration-700 pb-20">
            <button onClick={() => setCurrentView('form')} className="mb-8 flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-slate-900 transition-colors uppercase tracking-widest">
              <ChevronLeft size={16} /> Volver al Formulario
            </button>

            <div className="flex flex-col md:flex-row justify-between items-end mb-8 border-b border-slate-200 pb-6 gap-4">
              <div>
                <h2 className="text-3xl font-black text-slate-900 tracking-tight">Timeline de Envíos</h2>
                <p className="text-slate-500 mt-1">Historial transaccional en tiempo real.</p>
              </div>
              <div className="relative w-full md:w-64">
                <input type="text" placeholder="Buscar tracking ID..." className="pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-slate-900 outline-none w-full shadow-sm" />
                <Search size={16} className="absolute left-3 top-3 text-slate-400" />
              </div>
            </div>

            <div className="space-y-6">
              {requests.map((req, index) => (
                <div key={req.id} className="bg-white rounded-[20px] p-6 shadow-sm border border-slate-100 hover:shadow-lg transition-all group relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-1.5 h-full bg-slate-100 group-hover:bg-red-500 transition-colors"></div>

                  <div className="flex flex-col sm:flex-row justify-between gap-6 pl-4">
                    {/* Left: Icon & Path */}
                    <div className="flex gap-5">
                      <div className="flex flex-col items-center">
                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg shadow-slate-200 ${req.status === 'En Ruta' ? 'bg-slate-900 text-white' : 'bg-white text-slate-400 border border-slate-100'}`}>
                          <TruckIcon size={20} className={req.status === 'En Ruta' ? 'animate-pulse' : ''} />
                        </div>
                        <div className="w-0.5 h-full bg-slate-100 my-2"></div>
                      </div>

                      <div>
                        <div className="flex items-center gap-3 mb-1">
                          <span className="font-mono text-xs font-bold text-slate-400 tracking-wider">{req.id}</span>
                          <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                          <span className="text-xs font-bold text-slate-500">{req.timestamp.toLocaleDateString()}</span>
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 mb-2">{req.destino}</h3>
                        <div className="flex items-center gap-2 text-sm text-slate-500 bg-slate-50 w-fit px-3 py-1 rounded-lg">
                          <MapPin size={14} /> <span>Desde: <strong>{req.origen}</strong></span>
                        </div>
                      </div>
                    </div>

                    {/* Right: Status & Details */}
                    <div className="flex flex-col items-end justify-between">
                      <StatusBadge status={req.status} />

                      <div className="flex gap-4 mt-4 sm:mt-0">
                        <div className="text-right">
                          <p className="text-[10px] font-bold text-slate-400 uppercase">Carga</p>
                          <p className="text-xs font-bold text-slate-700">{req.cantidad} {req.tipo}</p>
                        </div>
                        <div className="w-px h-8 bg-slate-100"></div>
                        <div className="text-right">
                          <p className="text-[10px] font-bold text-slate-400 uppercase">Peso</p>
                          <p className="text-xs font-bold text-slate-700">{req.peso}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </main>
    </div>
  );
}
