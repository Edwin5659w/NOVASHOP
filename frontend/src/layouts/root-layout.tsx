import { Outlet } from 'react-router-dom';
import { motion } from 'framer-motion';

export function RootLayout(): JSX.Element {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-ink-200/60 bg-white/70 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <motion.span
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="font-display text-xl font-semibold tracking-tight text-brand-700"
          >
            NovaShop
          </motion.span>
        </div>
      </header>
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  );
}
