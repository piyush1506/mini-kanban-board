import Board from '@/components/kanban/Board';

export default function Home() {
  return (
    <main className="min-h-screen bg-white dark:bg-zinc-950 flex flex-col font-sans">
      <Board />
    </main>
  );
}
