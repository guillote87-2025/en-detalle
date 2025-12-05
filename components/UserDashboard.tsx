
import React, { useState } from 'react';
import { ClientUser, ConstructionDetail } from '../types';
import MessagesPanel from './MessagesPanel';
import { User, CreditCard, Bookmark, MessageSquare, Edit2, LogOut, CheckCircle2 } from 'lucide-react';

interface UserDashboardProps {
  user: ClientUser;
  savedDetails: ConstructionDetail[];
  onLogout: () => void;
  onUpdateUser: (userData: any) => void;
  onSelectDetail: (detail: ConstructionDetail) => void;
}

const UserDashboard: React.FC<UserDashboardProps> = ({ user, savedDetails, onLogout, onUpdateUser, onSelectDetail }) => {
  const [activeTab, setActiveTab] = useState<'profile' | 'subscription' | 'saved' | 'messages'>('subscription');
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ ...user });

  const handleSaveProfile = (e: React.FormEvent) => {
      e.preventDefault();
      onUpdateUser(formData);
      setIsEditing(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 animate-in fade-in duration-500">
        <div className="flex flex-col lg:flex-row gap-8">
            
            {/* Sidebar Navigation */}
            <div className="w-full lg:w-72 shrink-0">
                <div className="bg-white dark:bg-dark-surface p-6 rounded-2xl border border-slate-200 dark:border-dark-border shadow-sm mb-6 text-center">
                    <img src={user.avatarUrl} className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-slate-100 dark:border-dark-bg object-cover" />
                    <h2 className="text-xl font-bold dark:text-white">{user.name}</h2>
                    <p className="text-sm text-primary-600 dark:text-primary-400 font-medium mb-1">{user.profession || 'Profesional'}</p>
                    <span className="text-xs bg-slate-100 dark:bg-dark-bg px-2 py-1 rounded text-slate-500 uppercase font-bold">{user.plan} Plan</span>
                </div>

                <div className="space-y-2">
                    <button onClick={() => setActiveTab('subscription')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-colors ${activeTab === 'subscription' ? 'bg-slate-900 text-white' : 'bg-white dark:bg-dark-surface text-slate-500 hover:text-slate-900 dark:hover:text-white'}`}>
                        <CreditCard size={18} /> Mi Suscripción
                    </button>
                    <button onClick={() => setActiveTab('profile')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-colors ${activeTab === 'profile' ? 'bg-slate-900 text-white' : 'bg-white dark:bg-dark-surface text-slate-500 hover:text-slate-900 dark:hover:text-white'}`}>
                        <User size={18} /> Editar Perfil
                    </button>
                    <button onClick={() => setActiveTab('saved')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-colors ${activeTab === 'saved' ? 'bg-slate-900 text-white' : 'bg-white dark:bg-dark-surface text-slate-500 hover:text-slate-900 dark:hover:text-white'}`}>
                        <Bookmark size={18} /> Guardados
                    </button>
                    <button onClick={() => setActiveTab('messages')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-colors ${activeTab === 'messages' ? 'bg-slate-900 text-white' : 'bg-white dark:bg-dark-surface text-slate-500 hover:text-slate-900 dark:hover:text-white'}`}>
                        <MessageSquare size={18} /> Mensajes
                    </button>
                    <button onClick={onLogout} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-colors text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 mt-6">
                        <LogOut size={18} /> Cerrar Sesión
                    </button>
                </div>
            </div>

            {/* Content Area */}
            <div className="flex-1">
                
                {activeTab === 'subscription' && (
                    <div className="bg-white dark:bg-dark-surface p-8 rounded-3xl border border-slate-200 dark:border-dark-border shadow-sm">
                        <h2 className="text-2xl font-bold dark:text-white mb-6">Estado de Suscripción</h2>
                        <div className="bg-slate-50 dark:bg-dark-bg p-6 rounded-2xl border border-slate-200 dark:border-dark-border mb-6 flex justify-between items-center">
                             <div>
                                 <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">Plan Actual</p>
                                 <h3 className="text-3xl font-bold text-primary-600 dark:text-primary-400">{user.plan}</h3>
                             </div>
                             <div className="text-right">
                                 <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">Estado</p>
                                 <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold uppercase">Activo</span>
                             </div>
                        </div>
                        <div className="space-y-4 mb-8">
                            <div className="flex justify-between border-b border-slate-100 dark:border-dark-border pb-3">
                                <span className="text-slate-600 dark:text-slate-300">Fecha de Inicio</span>
                                <span className="font-bold dark:text-white">{user.subscriptionStart || 'N/A'}</span>
                            </div>
                            <div className="flex justify-between border-b border-slate-100 dark:border-dark-border pb-3">
                                <span className="text-slate-600 dark:text-slate-300">Próxima Renovación</span>
                                <span className="font-bold dark:text-white">{user.subscriptionEnd || 'N/A'}</span>
                            </div>
                            <div className="flex justify-between border-b border-slate-100 dark:border-dark-border pb-3">
                                <span className="text-slate-600 dark:text-slate-300">Método de Pago</span>
                                <span className="font-bold dark:text-white">Visa terminada en 4242</span>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <button className="bg-primary-400 hover:bg-primary-500 text-slate-900 px-6 py-3 rounded-xl font-bold">Actualizar Plan</button>
                            <button className="text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 px-6 py-3 rounded-xl font-bold">Cancelar Suscripción</button>
                        </div>
                    </div>
                )}

                {activeTab === 'profile' && (
                    <div className="bg-white dark:bg-dark-surface p-8 rounded-3xl border border-slate-200 dark:border-dark-border shadow-sm">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-2xl font-bold dark:text-white">Perfil Público</h2>
                            {!isEditing && <button onClick={() => setIsEditing(true)} className="flex items-center gap-2 text-primary-600 font-bold hover:underline"><Edit2 size={16}/> Editar</button>}
                        </div>
                        
                        <form onSubmit={handleSaveProfile} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-xs font-bold uppercase text-slate-500 mb-2">Nombre</label>
                                    <input disabled={!isEditing} value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full bg-slate-50 dark:bg-dark-bg p-3 rounded-xl border border-slate-200 dark:border-dark-border disabled:opacity-70 dark:text-white" />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold uppercase text-slate-500 mb-2">Profesión</label>
                                    <input disabled={!isEditing} value={formData.profession || ''} onChange={e => setFormData({...formData, profession: e.target.value})} className="w-full bg-slate-50 dark:bg-dark-bg p-3 rounded-xl border border-slate-200 dark:border-dark-border disabled:opacity-70 dark:text-white" />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold uppercase text-slate-500 mb-2">Email</label>
                                    <input disabled value={formData.email} className="w-full bg-slate-100 dark:bg-dark-bg/50 p-3 rounded-xl border border-transparent cursor-not-allowed text-slate-500" />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold uppercase text-slate-500 mb-2">Fecha Nacimiento</label>
                                    <input type="date" disabled={!isEditing} value={formData.birthDate || ''} onChange={e => setFormData({...formData, birthDate: e.target.value})} className="w-full bg-slate-50 dark:bg-dark-bg p-3 rounded-xl border border-slate-200 dark:border-dark-border disabled:opacity-70 dark:text-white" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-bold uppercase text-slate-500 mb-2">Biografía</label>
                                <textarea rows={4} disabled={!isEditing} value={formData.bio || ''} onChange={e => setFormData({...formData, bio: e.target.value})} className="w-full bg-slate-50 dark:bg-dark-bg p-3 rounded-xl border border-slate-200 dark:border-dark-border disabled:opacity-70 resize-none dark:text-white" />
                            </div>

                            {isEditing && (
                                <div className="flex justify-end gap-4 pt-4">
                                    <button type="button" onClick={() => { setIsEditing(false); setFormData({...user}); }} className="px-6 py-3 font-bold text-slate-500 hover:bg-slate-100 rounded-xl">Cancelar</button>
                                    <button type="submit" className="px-6 py-3 bg-primary-400 hover:bg-primary-500 text-slate-900 font-bold rounded-xl shadow-lg">Guardar Cambios</button>
                                </div>
                            )}
                        </form>
                    </div>
                )}

                {activeTab === 'saved' && (
                    <div className="space-y-6">
                        <h2 className="text-2xl font-bold dark:text-white">Detalles Guardados ({savedDetails.length})</h2>
                        {savedDetails.length > 0 ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                {savedDetails.map(detail => (
                                    <div key={detail.id} onClick={() => onSelectDetail(detail)} className="bg-white dark:bg-dark-surface rounded-2xl border border-slate-200 dark:border-dark-border overflow-hidden cursor-pointer hover:shadow-lg transition-all group">
                                        <div className="aspect-[4/3] bg-slate-200 relative overflow-hidden">
                                            <img src={detail.imageUrl} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                        </div>
                                        <div className="p-4">
                                            <div className="text-[10px] font-bold uppercase tracking-wider text-primary-600 dark:text-primary-400 mb-1">{detail.category}</div>
                                            <h3 className="font-bold text-slate-900 dark:text-white line-clamp-1">{detail.title}</h3>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="bg-slate-50 dark:bg-dark-surface p-12 rounded-3xl text-center border border-dashed border-slate-300 dark:border-dark-border">
                                <Bookmark size={48} className="mx-auto text-slate-300 mb-4" />
                                <h3 className="text-lg font-bold text-slate-500">No tienes guardados aún</h3>
                                <p className="text-slate-400 text-sm mt-2">Explora la biblioteca y guarda los detalles que te interesen.</p>
                            </div>
                        )}
                    </div>
                )}

                {activeTab === 'messages' && (
                    <div className="bg-white dark:bg-dark-surface rounded-3xl border border-slate-200 dark:border-dark-border shadow-sm overflow-hidden h-[600px] flex flex-col">
                        <MessagesPanel />
                    </div>
                )}

            </div>
        </div>
    </div>
  );
};

export default UserDashboard;
