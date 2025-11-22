import React, { useState } from 'react';
import { 
  Dumbbell, ShoppingBag, FileText, Plus, Trash2, 
  CheckCircle2, Circle, Calendar, ExternalLink, 
  Tag, X, Flame, Timer, TrendingUp, Link as LinkIcon
} from 'lucide-react';

// --- Types ---
type SubTab = 'fitness' | 'shopping' | 'notes';

interface Workout {
  id: string;
  activity: string;
  duration: number; // minutes
  calories: number;
  date: string;
  type: 'cardio' | 'strength' | 'flexibility' | 'sport';
}

interface WishlistItem {
  id: string;
  name: string;
  price: number;
  priority: 'high' | 'medium' | 'low';
  url?: string;
  bought: boolean;
  category: string;
}

interface Note {
  id: string;
  title: string;
  content: string;
  color: string; // tailwind class
  date: string;
}

export const ToolsPage: React.FC = () => {
  const [activeSubTab, setActiveSubTab] = useState<SubTab>('fitness');

  // --- Fitness State ---
  const [workouts, setWorkouts] = useState<Workout[]>([
    { id: '1', activity: 'Corrida no Parque', duration: 45, calories: 400, date: '2024-05-20', type: 'cardio' },
    { id: '2', activity: 'Musculação Superior', duration: 60, calories: 350, date: '2024-05-22', type: 'strength' },
    { id: '3', activity: 'Yoga Matinal', duration: 30, calories: 120, date: '2024-05-23', type: 'flexibility' },
  ]);
  const [newWorkout, setNewWorkout] = useState({ activity: '', duration: '', calories: '', type: 'cardio' });

  // --- Shopping State ---
  const [wishlist, setWishlist] = useState<WishlistItem[]>([
    { id: '1', name: 'Fone de Ouvido Noise Cancelling', price: 1200, priority: 'high', category: 'Tech', bought: false },
    { id: '2', name: 'Tênis de Corrida Novo', price: 600, priority: 'medium', category: 'Fitness', bought: false },
    { id: '3', name: 'Livro de Receitas', price: 80, priority: 'low', category: 'Livros', bought: true },
  ]);
  const [newItem, setNewItem] = useState({ name: '', price: '', priority: 'medium', category: 'Geral', url: '' });

  // --- Notes State ---
  const [notes, setNotes] = useState<Note[]>([
    { id: '1', title: 'Ideias de Presente', content: 'Mãe: Colar novo ou Spa day.\nPai: Kit churrasco.', color: 'bg-yellow-100', date: '2024-05-15' },
    { id: '2', title: 'Filmes para ver', content: '- Duna Parte 2\n- Pobres Criaturas\n- Vidas Passadas', color: 'bg-blue-100', date: '2024-05-18' },
  ]);
  const [newNote, setNewNote] = useState({ title: '', content: '', color: 'bg-yellow-100' });
  const [isAddingNote, setIsAddingNote] = useState(false);

  // --- Handlers ---

  // Fitness
  const addWorkout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWorkout.activity || !newWorkout.duration) return;
    setWorkouts([{
      id: Date.now().toString(),
      activity: newWorkout.activity,
      duration: parseInt(newWorkout.duration),
      calories: parseInt(newWorkout.calories) || 0,
      date: new Date().toISOString().split('T')[0],
      type: newWorkout.type as any
    }, ...workouts]);
    setNewWorkout({ activity: '', duration: '', calories: '', type: 'cardio' });
  };

  const deleteWorkout = (id: string) => setWorkouts(workouts.filter(w => w.id !== id));

  // Shopping
  const addWishlistItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItem.name) return;
    setWishlist([...wishlist, {
      id: Date.now().toString(),
      name: newItem.name,
      price: parseFloat(newItem.price) || 0,
      priority: newItem.priority as any,
      category: newItem.category || 'Geral',
      url: newItem.url,
      bought: false
    }]);
    setNewItem({ name: '', price: '', priority: 'medium', category: 'Geral', url: '' });
  };

  const toggleBought = (id: string) => {
    setWishlist(wishlist.map(i => i.id === id ? { ...i, bought: !i.bought } : i));
  };

  const deleteItem = (id: string) => setWishlist(wishlist.filter(i => i.id !== id));

  // Notes
  const addNote = () => {
    if (!newNote.title && !newNote.content) return;
    setNotes([{
      id: Date.now().toString(),
      title: newNote.title || 'Sem título',
      content: newNote.content,
      color: newNote.color,
      date: new Date().toLocaleDateString('pt-BR')
    }, ...notes]);
    setNewNote({ title: '', content: '', color: 'bg-yellow-100' });
    setIsAddingNote(false);
  };

  const deleteNote = (id: string) => setNotes(notes.filter(n => n.id !== id));

  // --- Renders ---

  return (
    <div className="space-y-6 pb-12 animate-fade-in">
      
      {/* Sub Navigation */}
      <div className="flex justify-center mb-8">
        <div className="flex bg-stone-100 p-1 rounded-xl shadow-inner">
          <button 
            onClick={() => setActiveSubTab('fitness')}
            className={`flex items-center gap-2 px-6 py-2 rounded-lg text-sm font-medium transition-all ${activeSubTab === 'fitness' ? 'bg-white text-ink shadow-sm' : 'text-stone-500 hover:text-stone-700'}`}
          >
            <Dumbbell size={16} className={activeSubTab === 'fitness' ? 'text-orange-500' : ''} />
            Fitness
          </button>
          <button 
            onClick={() => setActiveSubTab('shopping')}
            className={`flex items-center gap-2 px-6 py-2 rounded-lg text-sm font-medium transition-all ${activeSubTab === 'shopping' ? 'bg-white text-ink shadow-sm' : 'text-stone-500 hover:text-stone-700'}`}
          >
            <ShoppingBag size={16} className={activeSubTab === 'shopping' ? 'text-blue-500' : ''} />
            Compras
          </button>
          <button 
            onClick={() => setActiveSubTab('notes')}
            className={`flex items-center gap-2 px-6 py-2 rounded-lg text-sm font-medium transition-all ${activeSubTab === 'notes' ? 'bg-white text-ink shadow-sm' : 'text-stone-500 hover:text-stone-700'}`}
          >
            <FileText size={16} className={activeSubTab === 'notes' ? 'text-yellow-500' : ''} />
            Notas
          </button>
        </div>
      </div>

      {/* --- FITNESS TAB --- */}
      {activeSubTab === 'fitness' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Workout Log */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-stone-200">
               <div className="flex items-center justify-between mb-6">
                 <h3 className="font-serif text-xl text-ink flex items-center gap-2">
                   <Dumbbell size={20} className="text-orange-500" />
                   Registro de Treinos
                 </h3>
                 <div className="text-xs text-stone-500 bg-stone-50 px-3 py-1 rounded-full border border-stone-100">
                   Esta semana: {workouts.length} treinos
                 </div>
               </div>

               <div className="space-y-3">
                 {workouts.map(workout => (
                   <div key={workout.id} className="flex items-center p-3 rounded-lg border border-stone-100 hover:border-orange-200 transition-colors group bg-stone-50/30">
                      <div className={`p-3 rounded-lg mr-4 ${
                        workout.type === 'cardio' ? 'bg-red-100 text-red-600' :
                        workout.type === 'strength' ? 'bg-slate-100 text-slate-600' :
                        workout.type === 'flexibility' ? 'bg-teal-100 text-teal-600' : 'bg-orange-100 text-orange-600'
                      }`}>
                        {workout.type === 'cardio' ? <Flame size={20} /> : 
                         workout.type === 'strength' ? <Dumbbell size={20} /> : <Timer size={20} />}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-stone-800">{workout.activity}</h4>
                        <div className="flex gap-3 text-xs text-stone-500 mt-1">
                          <span className="flex items-center gap-1"><Calendar size={12}/> {new Date(workout.date).toLocaleDateString('pt-BR')}</span>
                          <span className="flex items-center gap-1"><Timer size={12}/> {workout.duration} min</span>
                          <span className="flex items-center gap-1"><Flame size={12}/> {workout.calories} kcal</span>
                        </div>
                      </div>
                      <button onClick={() => deleteWorkout(workout.id)} className="p-2 text-stone-300 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all">
                        <Trash2 size={16} />
                      </button>
                   </div>
                 ))}
               </div>
            </div>
          </div>

          {/* Add Workout Sidebar */}
          <div className="space-y-6">
             <div className="bg-white p-6 rounded-xl shadow-sm border border-stone-200">
                <h3 className="font-serif text-lg text-ink mb-4">Novo Treino</h3>
                <form onSubmit={addWorkout} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-stone-400 uppercase mb-1">Atividade</label>
                    <input 
                      value={newWorkout.activity}
                      onChange={(e) => setNewWorkout({...newWorkout, activity: e.target.value})}
                      placeholder="Ex: Corrida 5km"
                      className="w-full bg-stone-50 border border-stone-200 rounded-lg p-2 text-sm focus:outline-none focus:border-orange-400"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-stone-400 uppercase mb-1">Duração (min)</label>
                      <input 
                        type="number"
                        value={newWorkout.duration}
                        onChange={(e) => setNewWorkout({...newWorkout, duration: e.target.value})}
                        className="w-full bg-stone-50 border border-stone-200 rounded-lg p-2 text-sm focus:outline-none focus:border-orange-400"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-stone-400 uppercase mb-1">Kcal</label>
                      <input 
                        type="number"
                        value={newWorkout.calories}
                        onChange={(e) => setNewWorkout({...newWorkout, calories: e.target.value})}
                        className="w-full bg-stone-50 border border-stone-200 rounded-lg p-2 text-sm focus:outline-none focus:border-orange-400"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-stone-400 uppercase mb-1">Tipo</label>
                    <div className="grid grid-cols-2 gap-2">
                      {['cardio', 'strength', 'flexibility', 'sport'].map(type => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setNewWorkout({...newWorkout, type: type as any})}
                          className={`text-xs py-2 rounded border transition-colors capitalize ${
                            newWorkout.type === type 
                              ? 'bg-orange-50 border-orange-400 text-orange-700 font-medium' 
                              : 'bg-white border-stone-200 text-stone-500 hover:bg-stone-50'
                          }`}
                        >
                          {type === 'strength' ? 'Força' : type}
                        </button>
                      ))}
                    </div>
                  </div>
                  <button type="submit" className="w-full bg-orange-500 text-white py-2 rounded-lg font-medium hover:bg-orange-600 transition-colors flex items-center justify-center gap-2">
                    <Plus size={18} /> Adicionar
                  </button>
                </form>
             </div>

             <div className="bg-orange-50 p-6 rounded-xl border border-orange-100">
                <div className="flex items-center gap-3 mb-2">
                  <TrendingUp className="text-orange-600" size={24} />
                  <span className="font-serif text-lg text-orange-800">Estatísticas</span>
                </div>
                <p className="text-sm text-stone-600 mb-4">Resumo da sua semana ativa.</p>
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="bg-white p-3 rounded-lg shadow-sm">
                    <p className="text-2xl font-bold text-orange-500">{workouts.reduce((acc, w) => acc + w.duration, 0)}</p>
                    <p className="text-[10px] text-stone-400 uppercase font-bold">Minutos</p>
                  </div>
                  <div className="bg-white p-3 rounded-lg shadow-sm">
                    <p className="text-2xl font-bold text-orange-500">{workouts.reduce((acc, w) => acc + w.calories, 0)}</p>
                    <p className="text-[10px] text-stone-400 uppercase font-bold">Calorias</p>
                  </div>
                </div>
             </div>
          </div>
        </div>
      )}

      {/* --- SHOPPING TAB --- */}
      {activeSubTab === 'shopping' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-stone-200 min-h-[500px]">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-serif text-xl text-ink flex items-center gap-2">
                  <ShoppingBag size={20} className="text-blue-500" />
                  Wishlist & Compras
                </h3>
                <span className="text-sm font-medium text-stone-500">
                  Total: R$ {wishlist.filter(i => !i.bought).reduce((acc, i) => acc + i.price, 0).toFixed(2)}
                </span>
              </div>

              <div className="space-y-3">
                {wishlist.length === 0 && <p className="text-stone-400 italic text-center py-8">Sua lista de desejos está vazia.</p>}
                {wishlist.map(item => (
                  <div key={item.id} className={`flex items-center p-4 rounded-xl border transition-all group ${item.bought ? 'bg-stone-50 border-stone-100 opacity-75' : 'bg-white border-stone-200 hover:border-blue-300 hover:shadow-sm'}`}>
                    <button onClick={() => toggleBought(item.id)} className={`mr-4 transition-colors ${item.bought ? 'text-blue-500' : 'text-stone-300 hover:text-blue-400'}`}>
                      {item.bought ? <CheckCircle2 size={24} /> : <Circle size={24} />}
                    </button>
                    
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className={`font-medium text-lg ${item.bought ? 'line-through text-stone-400' : 'text-stone-800'}`}>{item.name}</span>
                        <span className={`text-[10px] px-2 py-0.5 rounded-full uppercase font-bold tracking-wide
                          ${item.priority === 'high' ? 'bg-red-100 text-red-600' : item.priority === 'medium' ? 'bg-yellow-100 text-yellow-600' : 'bg-green-100 text-green-600'}
                        `}>
                          {item.priority === 'high' ? 'Alta' : item.priority === 'medium' ? 'Média' : 'Baixa'}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 mt-1 text-sm text-stone-500">
                        <span className="bg-stone-100 px-2 rounded text-xs">{item.category}</span>
                        <span className="font-medium text-stone-700">R$ {item.price.toFixed(2)}</span>
                        {item.url && (
                          <a href={item.url} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-blue-500 hover:underline text-xs">
                            <LinkIcon size={12} /> Link
                          </a>
                        )}
                      </div>
                    </div>

                    <button onClick={() => deleteItem(item.id)} className="p-2 text-stone-300 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all">
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Add Item Sidebar */}
          <div className="lg:col-span-4 space-y-6">
             <div className="bg-white p-6 rounded-xl shadow-sm border border-stone-200 sticky top-8">
               <h3 className="font-serif text-lg text-ink mb-4">Adicionar Item</h3>
               <form onSubmit={addWishlistItem} className="space-y-4">
                 <div>
                   <label className="block text-xs font-bold text-stone-400 uppercase mb-1">Nome do Item</label>
                   <input 
                     value={newItem.name}
                     onChange={(e) => setNewItem({...newItem, name: e.target.value})}
                     placeholder="Ex: Cafeteira Nova"
                     className="w-full bg-stone-50 border border-stone-200 rounded-lg p-2 text-sm focus:outline-none focus:border-blue-400"
                   />
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-stone-400 uppercase mb-1">Preço (R$)</label>
                      <input 
                        type="number"
                        value={newItem.price}
                        onChange={(e) => setNewItem({...newItem, price: e.target.value})}
                        className="w-full bg-stone-50 border border-stone-200 rounded-lg p-2 text-sm focus:outline-none focus:border-blue-400"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-stone-400 uppercase mb-1">Categoria</label>
                      <input 
                        value={newItem.category}
                        onChange={(e) => setNewItem({...newItem, category: e.target.value})}
                        placeholder="Ex: Casa"
                        className="w-full bg-stone-50 border border-stone-200 rounded-lg p-2 text-sm focus:outline-none focus:border-blue-400"
                      />
                    </div>
                 </div>
                 <div>
                   <label className="block text-xs font-bold text-stone-400 uppercase mb-1">Prioridade</label>
                   <div className="flex bg-stone-50 p-1 rounded-lg">
                     {['low', 'medium', 'high'].map(p => (
                       <button
                         key={p}
                         type="button"
                         onClick={() => setNewItem({...newItem, priority: p as any})}
                         className={`flex-1 text-xs py-1.5 rounded capitalize transition-colors ${
                           newItem.priority === p 
                             ? (p === 'high' ? 'bg-red-100 text-red-700 font-bold shadow-sm' : p === 'medium' ? 'bg-yellow-100 text-yellow-700 font-bold shadow-sm' : 'bg-green-100 text-green-700 font-bold shadow-sm') 
                             : 'text-stone-400 hover:text-stone-600'
                         }`}
                       >
                         {p === 'low' ? 'Baixa' : p === 'medium' ? 'Média' : 'Alta'}
                       </button>
                     ))}
                   </div>
                 </div>
                 <div>
                    <label className="block text-xs font-bold text-stone-400 uppercase mb-1">Link (opcional)</label>
                    <div className="flex items-center gap-2 bg-stone-50 border border-stone-200 rounded-lg px-2">
                      <LinkIcon size={14} className="text-stone-400" />
                      <input 
                        value={newItem.url}
                        onChange={(e) => setNewItem({...newItem, url: e.target.value})}
                        placeholder="https://..."
                        className="flex-1 bg-transparent py-2 text-sm focus:outline-none"
                      />
                    </div>
                 </div>
                 <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center gap-2">
                   <Plus size={18} /> Adicionar à Lista
                 </button>
               </form>
             </div>
          </div>
        </div>
      )}

      {/* --- NOTES TAB --- */}
      {activeSubTab === 'notes' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
             <h3 className="font-serif text-xl text-ink flex items-center gap-2">
                <FileText size={20} className="text-yellow-500" />
                Anotações Rápidas
             </h3>
             <button 
               onClick={() => setIsAddingNote(true)}
               className="bg-yellow-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-yellow-600 transition-colors flex items-center gap-2 shadow-sm"
             >
               <Plus size={18} /> Nova Nota
             </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
             {/* New Note Input */}
             {isAddingNote && (
               <div className="bg-white p-4 rounded-xl shadow-md border-2 border-yellow-200 animate-fade-in flex flex-col h-64">
                  <input 
                    autoFocus
                    value={newNote.title}
                    onChange={e => setNewNote({...newNote, title: e.target.value})}
                    placeholder="Título..."
                    className="font-serif text-lg font-bold text-stone-800 placeholder:text-stone-300 mb-2 outline-none"
                  />
                  <textarea 
                    value={newNote.content}
                    onChange={e => setNewNote({...newNote, content: e.target.value})}
                    placeholder="Escreva sua nota aqui..."
                    className="flex-1 w-full resize-none outline-none text-sm text-stone-600 placeholder:text-stone-300 leading-relaxed bg-stone-50 p-2 rounded mb-3"
                  />
                  <div className="flex items-center justify-between">
                    <div className="flex gap-1">
                      {['bg-yellow-100', 'bg-blue-100', 'bg-green-100', 'bg-pink-100'].map(c => (
                        <button 
                          key={c}
                          onClick={() => setNewNote({...newNote, color: c})}
                          className={`w-5 h-5 rounded-full border border-black/5 ${c} ${newNote.color === c ? 'ring-2 ring-stone-400' : ''}`}
                        />
                      ))}
                    </div>
                    <div className="flex gap-2">
                       <button onClick={() => setIsAddingNote(false)} className="text-stone-400 hover:text-stone-600 text-sm px-2">Cancelar</button>
                       <button onClick={addNote} className="bg-stone-800 text-white px-3 py-1 rounded text-sm font-medium">Salvar</button>
                    </div>
                  </div>
               </div>
             )}

             {/* Note Cards */}
             {notes.map(note => (
               <div key={note.id} className={`${note.color} p-6 rounded-xl shadow-sm border border-black/5 flex flex-col min-h-[250px] relative group transition-transform hover:-translate-y-1 duration-200`}>
                  <h4 className="font-serif text-lg font-bold text-stone-800 mb-3 pr-6">{note.title}</h4>
                  <p className="text-sm text-stone-700 leading-relaxed whitespace-pre-line flex-1 font-medium opacity-90">{note.content}</p>
                  
                  <div className="mt-4 pt-4 border-t border-black/5 flex justify-between items-center">
                     <span className="text-xs text-stone-500 font-medium">{note.date}</span>
                     <button onClick={() => deleteNote(note.id)} className="text-stone-400 hover:text-stone-600 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Trash2 size={16} />
                     </button>
                  </div>
               </div>
             ))}
          </div>
        </div>
      )}
    </div>
  );
};