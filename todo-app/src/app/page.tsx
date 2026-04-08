import { TodoApp } from '@/components/TodoApp';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center p-5">
      <main className="w-full max-w-lg bg-white rounded-2xl shadow-2xl p-8 md:p-10">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
          📝 待办事项
        </h1>
        <TodoApp />
      </main>
    </div>
  );
}
