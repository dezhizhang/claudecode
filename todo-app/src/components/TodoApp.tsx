'use client';

import { useState, useCallback } from 'react';
import { Todo, FilterType } from '@/types/todo';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { TodoItem } from './TodoItem';

export function TodoApp() {
  const [todos, setTodos] = useLocalStorage<Todo[]>('todos', []);
  const [inputValue, setInputValue] = useState('');
  const [filter, setFilter] = useState<FilterType>('all');

  const addTodo = useCallback(() => {
    const text = inputValue.trim();
    if (!text) return;

    const newTodo: Todo = {
      id: Date.now(),
      text,
      completed: false,
    };

    setTodos((prev) => [newTodo, ...prev]);
    setInputValue('');
  }, [inputValue, setTodos]);

  const toggleTodo = useCallback((id: number) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }, [setTodos]);

  const deleteTodo = useCallback((id: number) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  }, [setTodos]);

  const clearCompleted = useCallback(() => {
    setTodos((prev) => prev.filter((todo) => !todo.completed));
  }, [setTodos]);

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      addTodo();
    }
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const totalCount = todos.length;
  const completedCount = todos.filter((t) => t.completed).length;

  const getEmptyState = () => {
    if (filter === 'completed') return { icon: '🎉', message: '还没有完成的待办' };
    if (filter === 'active') return { icon: '✨', message: '太棒了！所有待办都完成了' };
    return { icon: '📋', message: '暂无待办事项，添加一个吧！' };
  };

  const emptyState = getEmptyState();

  const filters: { key: FilterType; label: string }[] = [
    { key: 'all', label: '全部' },
    { key: 'active', label: '进行中' },
    { key: 'completed', label: '已完成' },
  ];

  return (
    <div className="w-full">
      {/* 输入区域 */}
      <div className="flex gap-3 mb-6">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="添加新的待办事项..."
          maxLength={100}
          className="flex-1 px-5 py-4 border-2 border-gray-200 rounded-xl text-base outline-none focus:border-violet-500 transition-colors"
        />
        <button
          onClick={addTodo}
          className="px-6 py-4 bg-gradient-to-br from-violet-500 to-purple-600 text-white rounded-xl text-base font-medium hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
        >
          添加
        </button>
      </div>

      {/* 统计 */}
      <div className="flex justify-between text-sm text-gray-500 mb-4 px-1">
        <span>总计: {totalCount}</span>
        <span>已完成: {completedCount}</span>
      </div>

      {/* 过滤器 */}
      <div className="flex gap-2 mb-6 justify-center">
        {filters.map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setFilter(key)}
            className={`px-4 py-2 rounded-full text-sm border-2 transition-all duration-300 ${
              filter === key
                ? 'bg-gradient-to-br from-violet-500 to-purple-600 text-white border-transparent'
                : 'border-gray-200 text-gray-600 hover:border-violet-500 hover:text-violet-600'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* 待办列表 */}
      <ul className="min-h-[200px]">
        {filteredTodos.length === 0 ? (
          <div className="text-center py-10 text-gray-400">
            <div className="text-5xl mb-4">{emptyState.icon}</div>
            <div>{emptyState.message}</div>
          </div>
        ) : (
          filteredTodos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
            />
          ))
        )}
      </ul>

      {/* 清除已完成 */}
      {completedCount > 0 && (
        <div className="text-center mt-6">
          <button
            onClick={clearCompleted}
            className="px-5 py-2.5 text-red-500 text-sm hover:bg-red-50 rounded-lg transition-colors"
          >
            清除已完成
          </button>
        </div>
      )}
    </div>
  );
}
