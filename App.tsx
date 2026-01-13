
import React, { useState, useEffect, useMemo } from 'react';
import { Layout } from './components/Layout.tsx';
import { TaskForm } from './components/TaskForm.tsx';
import { TaskItem } from './components/TaskItem.tsx';
import { Task, Priority } from './types.ts';

const App: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>(() => {
    try {
      const saved = localStorage.getItem('tasks');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      console.error("Erreur lecture localStorage", e);
      return [];
    }
  });
  
  const [filter, setFilter] = useState<'ALL' | 'ACTIVE' | 'COMPLETED'>('ALL');
  const [sortBy, setSortBy] = useState<'DATE' | 'PRIORITY'>('DATE');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeNotification, setActiveNotification] = useState<Task | null>(null);

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  // Système de vérification des rappels
  useEffect(() => {
    const checkReminders = () => {
      const now = new Date();
      const updatedTasks = [...tasks];
      let triggered = false;

      updatedTasks.forEach((task, index) => {
        if (task.reminderAt && !task.reminderTriggered && !task.completed) {
          const reminderTime = new Date(task.reminderAt);
          if (now >= reminderTime) {
            triggered = true;
            updatedTasks[index] = { ...task, reminderTriggered: true };
            setActiveNotification(task);
            // Auto-dismiss notification after 10 seconds
            setTimeout(() => setActiveNotification(null), 10000);
          }
        }
      });

      if (triggered) {
        setTasks(updatedTasks);
      }
    };

    const interval = setInterval(checkReminders, 30000); // Toutes les 30 secondes
    return () => clearInterval(interval);
  }, [tasks]);

  const addTask = (newTask: Omit<Task, 'id' | 'createdAt' | 'subTasks'>) => {
    const task: Task = {
      ...newTask,
      id: Date.now().toString(),
      createdAt: Date.now(),
      subTasks: []
    };
    setTasks(prev => [task, ...prev]);
  };

  const toggleTask = (id: string) => {
    setTasks(prev => prev.map(t => 
      t.id === id ? { ...t, completed: !t.completed } : t
    ));
  };

  const deleteTask = (id: string) => {
    if (window.confirm('Etes-vous sûr de vouloir supprimer cette tâche ?')) {
      setTasks(prev => prev.filter(t => t.id !== id));
    }
  };

  const updateTask = (updatedTask: Task) => {
    setTasks(prev => prev.map(t => 
      t.id === updatedTask.id ? updatedTask : t
    ));
  };

  const filteredTasks = useMemo(() => {
    let result = tasks.filter(task => {
      const matchesSearch = 
        task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        task.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesFilter = 
        filter === 'ALL' || 
        (filter === 'ACTIVE' && !task.completed) || 
        (filter === 'COMPLETED' && task.completed);
      
      return matchesSearch && matchesFilter;
    });

    result.sort((a, b) => {
      if (sortBy === 'PRIORITY') {
        const priorityOrder = { [Priority.HIGH]: 0, [Priority.MEDIUM]: 1, [Priority.LOW]: 2 };
        return priorityOrder[a.priority] - priorityOrder[b.priority];
      }
      return b.createdAt - a.createdAt;
    });

    return result;
  }, [tasks, filter, sortBy, searchQuery]);

  const stats = useMemo(() => ({
    total: tasks.length,
    completed: tasks.filter(t => t.completed).length,
    pending: tasks.filter(t => !t.completed).length
  }), [tasks]);

  return (
    <Layout>
      {/* Toast Notification Système */}
      {activeNotification && (
        <div className="fixed top-6 right-6 left-6 md:left-auto md:w-96 z-50 animate-in slide-in-from-right duration-500">
          <div className="bg-indigo-600 text-white p-4 rounded-2xl shadow-2xl border border-indigo-400 flex items-center gap-4">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-xl shrink-0">
              <i className="fas fa-bell animate-bounce"></i>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-indigo-200 uppercase tracking-widest">Rappel de tâche</p>
              <h4 className="font-bold truncate">{activeNotification.title}</h4>
            </div>
            <button onClick={() => setActiveNotification(null)} className="p-2 hover:bg-white/10 rounded-lg">
              <i className="fas fa-times"></i>
            </button>
          </div>
        </div>
      )}

      <div className="max-w-4xl mx-auto">
        <div className="mb-8 flex flex-col md:flex-row gap-4">
          <div className="relative flex-1 group">
            <i className="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors"></i>
            <input 
              type="text"
              placeholder="Rechercher une tâche..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-2xl shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600">
                <i className="fas fa-layer-group"></i>
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500">Total</p>
                <p className="text-2xl font-bold text-slate-800">{stats.total}</p>
              </div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600">
                <i className="fas fa-circle-check"></i>
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500">Terminées</p>
                <p className="text-2xl font-bold text-slate-800">{stats.completed}</p>
              </div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center text-amber-600">
                <i className="fas fa-clock"></i>
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500">En cours</p>
                <p className="text-2xl font-bold text-slate-800">{stats.pending}</p>
              </div>
            </div>
          </div>
        </div>

        <TaskForm onAdd={addTask} />

        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 sticky top-0 bg-slate-50/80 backdrop-blur-sm py-2 z-10">
          <div className="flex bg-white p-1 rounded-xl border border-slate-200 shadow-sm">
            <button 
              onClick={() => setFilter('ALL')}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${filter === 'ALL' ? 'bg-slate-800 text-white shadow-md' : 'text-slate-600 hover:bg-slate-50'}`}
            >
              Toutes
            </button>
            <button 
              onClick={() => setFilter('ACTIVE')}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${filter === 'ACTIVE' ? 'bg-slate-800 text-white shadow-md' : 'text-slate-600 hover:bg-slate-50'}`}
            >
              Actives
            </button>
            <button 
              onClick={() => setFilter('COMPLETED')}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${filter === 'COMPLETED' ? 'bg-slate-800 text-white shadow-md' : 'text-slate-600 hover:bg-slate-50'}`}
            >
              Faites
            </button>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-sm text-slate-500 font-medium">Trier par:</span>
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'DATE' | 'PRIORITY')}
              className="bg-white border border-slate-200 rounded-xl px-3 py-1.5 text-sm font-medium outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
            >
              <option value="DATE">Plus récentes</option>
              <option value="PRIORITY">Priorité</option>
            </select>
          </div>
        </div>

        <div className="space-y-4 pb-20">
          {filteredTasks.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-200">
              <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300">
                <i className="fas fa-search text-2xl"></i>
              </div>
              <h3 className="text-slate-800 font-semibold text-lg">Aucune tâche</h3>
              <p className="text-slate-500">Commencez par en ajouter une !</p>
            </div>
          ) : (
            filteredTasks.map(task => (
              <TaskItem 
                key={task.id} 
                task={task} 
                onToggle={toggleTask} 
                onDelete={deleteTask}
                onUpdate={updateTask}
              />
            ))
          )}
        </div>
      </div>
    </Layout>
  );
};

export default App;
