
import React, { useState } from 'react';
import { Priority, Category, Task } from '../types.ts';
import { categorizeTask } from '../services/geminiService.ts';

interface TaskFormProps {
  onAdd: (task: Omit<Task, 'id' | 'createdAt' | 'subTasks'>) => void;
}

export const TaskForm: React.FC<TaskFormProps> = ({ onAdd }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<Priority>(Priority.MEDIUM);
  const [category, setCategory] = useState<Category>(Category.WORK);
  const [dueDate, setDueDate] = useState('');
  const [reminderAt, setReminderAt] = useState('');
  const [isCategorizing, setIsCategorizing] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd({ 
      title, 
      description, 
      completed: false, 
      priority, 
      category, 
      dueDate,
      reminderAt: reminderAt || undefined,
      reminderTriggered: false
    });
    reset();
  };

  const reset = () => {
    setTitle('');
    setDescription('');
    setPriority(Priority.MEDIUM);
    setCategory(Category.WORK);
    setDueDate('');
    setReminderAt('');
    setIsOpen(false);
  };

  const handleSmartCategorize = async () => {
    if (!title.trim()) return;
    setIsCategorizing(true);
    try {
      const suggestion = await categorizeTask(title);
      setCategory(suggestion.category);
      setPriority(suggestion.priority);
    } catch (e) {
      console.error("AI categorization failed", e);
    } finally {
      setIsCategorizing(false);
    }
  };

  return (
    <div className="mb-8">
      {!isOpen ? (
        <button 
          onClick={() => setIsOpen(true)}
          className="w-full py-4 px-6 border-2 border-dashed border-slate-300 rounded-2xl text-slate-500 font-medium hover:border-indigo-400 hover:text-indigo-600 transition-all flex items-center justify-center gap-2"
        >
          <i className="fas fa-plus"></i>
          Ajouter une tâche
        </button>
      ) : (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xl animate-in fade-in zoom-in duration-200">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Titre</label>
                <div className="relative">
                  <input
                    autoFocus
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    onBlur={handleSmartCategorize}
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500"
                    required
                  />
                  {isCategorizing && (
                    <div className="absolute right-3 top-1/2 -translate-y-1/2">
                      <i className="fas fa-sparkles text-indigo-400 animate-pulse"></i>
                    </div>
                  )}
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Description</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl h-24 resize-none"
                />
              </div>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Priorité</label>
                  <select value={priority} onChange={(e) => setPriority(e.target.value as Priority)} className="w-full px-4 py-2 bg-slate-50 border rounded-xl outline-none">
                    <option value={Priority.LOW}>Basse</option>
                    <option value={Priority.MEDIUM}>Moyenne</option>
                    <option value={Priority.HIGH}>Haute</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Catégorie</label>
                  <select value={category} onChange={(e) => setCategory(e.target.value as Category)} className="w-full px-4 py-2 bg-slate-50 border rounded-xl outline-none">
                    {Object.values(Category).map(cat => <option key={cat} value={cat}>{cat}</option>)}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Échéance</label>
                  <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} className="w-full px-4 py-2 bg-slate-50 border rounded-xl outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Rappel <i className="fas fa-bell text-xs text-indigo-500"></i></label>
                  <input type="datetime-local" value={reminderAt} onChange={(e) => setReminderAt(e.target.value)} className="w-full px-4 py-2 bg-slate-50 border rounded-xl outline-none" />
                </div>
              </div>
              <div className="flex gap-3 pt-4">
                <button type="button" onClick={reset} className="flex-1 py-2 text-slate-600 font-medium hover:bg-slate-50 rounded-xl transition-all">Annuler</button>
                <button type="submit" className="flex-1 py-2 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 shadow-lg shadow-indigo-100 transition-all">Créer la tâche</button>
              </div>
            </div>
          </div>
        </form>
      )}
    </div>
  );
};
