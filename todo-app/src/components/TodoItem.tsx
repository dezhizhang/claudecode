'use client';

import { Todo } from '@/types/todo';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

export function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  return (
    <li
      className={`flex items-center p-4 bg-gray-50 rounded-xl mb-3 transition-all duration-300 hover:bg-gray-100 hover:translate-x-1 ${
        todo.completed ? 'opacity-60' : ''
      }`}
    >
      <button
        onClick={() => onToggle(todo.id)}
        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center mr-4 flex-shrink-0 transition-all duration-300 ${
          todo.completed
            ? 'bg-gradient-to-br from-violet-500 to-purple-600 border-transparent'
            : 'border-violet-500 hover:bg-violet-50'
        }`}
        aria-label={todo.completed ? '标记为未完成' : '标记为已完成'}
      >
        {todo.completed && <span className="text-white text-sm">✓</span>}
      </button>
      <span
        className={`flex-1 text-base break-words ${
          todo.completed ? 'line-through text-gray-400' : 'text-gray-800'
        }`}
      >
        {todo.text}
      </span>
      <button
        onClick={() => onDelete(todo.id)}
        className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all duration-300"
        aria-label="删除"
      >
        ×
      </button>
    </li>
  );
}
