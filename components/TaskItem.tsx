
import React, { useState } from 'react';
import { Task, Priority } from '../types';
import { getSmartBreakdown } from '../services/geminiService';

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (task: Task) => void;
}

export const TaskItem: React.FC<TaskItemProps> = ({ task, onToggle, onDelete, onUpdate }) => {
  const [isExpanding, setIsExpanding] = useState(false);
  const [isAIThinking, setIsAIThinking] = useState(false);

  const getPriorityColor = (priority: Priority) => {
    switch (priority) {
      case Priority.HIGH: return 'text-rose-600 bg-rose-50 border-rose-100';
      case Priority.MEDIUM: return 'text-amber-600 bg-amber-50 border-amber-100';
      case Priority.LOW: return 'text-emerald-600 bg-emerald-50 border-emerald-100';
      default: return 'text-slate-600 bg-slate-50 border-slate-100';
    }
  };

  const handleSmartBreakdown = async () => {
    setIsAIThinking(true);
    const subTasks = await getSmartBreakdown(task.title, task.description);
    onUpdate({ ...task, subTasks: [...task.subTasks, ...subTasks] });
    setIsAIThinking(false);
    setIsExpanding(true);
  };

  const toggleSubTask = (subId: string) => {
    const updatedSubTasks = task.subTasks.map(st => 
      st.id === subId ? { ...st, completed: !st.completed } : st
    );
    onUpdate({ ...task, subTasks: updatedSubTasks });
  };

  return (
    <div className={`group bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-300 mb-4 overflow-hidden ${task.completed ? 'opacity-75' : ''}`}>
      <div className="p-5 flex items-start gap-4">
        <button 
          onClick={() => onToggle(task.id)}
          className={`mt-1 w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all ${
            task.completed ? 'bg-indigo-600 border-indigo-600 text-white' : 'border-slate-300 hover:border-indigo-400'
          }`}
        >
          {task.completed && <i className="fas fa-check text-xs"></i>}
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border uppercase ${getPriorityColor(task.priority)}`}>
              {task.priority}
            </span>
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full border border-slate-100 bg-slate-50 text-slate-500 uppercase">
              {task.category}
            </span>
          </div>
          <h3 className={`font-semibold text-slate-800 truncate ${task.completed ? 'line-through text-slate-400' : ''}`}>
            {task.title}
          </h3>
          {task.description && (
            <p className="text-sm text-slate-500 line-clamp-2 mt-1">{task.description}</p>
          )}
          
          <div className="flex items-center gap-4 mt-3 text-xs text-slate-400">
            <span className="flex items-center gap-1">
              <i className="far fa-calendar"></i>
              {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'No date'}
            </span>
            {task.subTasks.length > 0 && (
              <span className="flex items-center gap-1">
                <i className="fas fa-list-ul"></i>
                {task.subTasks.filter(s => s.completed).length}/{task.subTasks.length}
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button 
            onClick={handleSmartBreakdown}
            disabled={isAIThinking}
            title="AI Breakdown"
            className="p-2 text-indigo-500 hover:bg-indigo-50 rounded-lg transition-colors"
          >
            {isAIThinking ? <i className="fas fa-spinner fa-spin"></i> : <i className="fas fa-magic"></i>}
          </button>
          <button 
            onClick={() => setIsExpanding(!isExpanding)}
            className="p-2 text-slate-400 hover:bg-slate-50 rounded-lg transition-colors"
          >
            <i className={`fas fa-chevron-${isExpanding ? 'up' : 'down'}`}></i>
          </button>
          <button 
            onClick={() => onDelete(task.id)}
            className="p-2 text-rose-400 hover:bg-rose-50 rounded-lg transition-colors"
          >
            <i className="far fa-trash-alt"></i>
          </button>
        </div>
      </div>

      {/* Expanded Subtasks Section */}
      {isExpanding && (
        <div className="bg-slate-50 border-t border-slate-100 p-5 pt-4">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Sub-tasks</h4>
          <div className="space-y-2">
            {task.subTasks.length === 0 ? (
              <p className="text-xs text-slate-400 italic">No sub-tasks yet. Try the AI assistant!</p>
            ) : (
              task.subTasks.map(st => (
                <div key={st.id} className="flex items-center gap-3">
                  <button 
                    onClick={() => toggleSubTask(st.id)}
                    className={`w-4 h-4 rounded border flex items-center justify-center transition-all ${
                      st.completed ? 'bg-indigo-500 border-indigo-500 text-white' : 'border-slate-300 bg-white'
                    }`}
                  >
                    {st.completed && <i className="fas fa-check text-[8px]"></i>}
                  </button>
                  <span className={`text-sm text-slate-600 ${st.completed ? 'line-through text-slate-400' : ''}`}>
                    {st.title}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};
