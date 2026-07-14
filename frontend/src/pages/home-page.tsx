import { motion } from 'framer-motion';

export function HomePage(): JSX.Element {
  return (
    <section className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-20">
      <motion.h1
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="font-display text-4xl font-bold tracking-tight text-ink-950 md:text-5xl"
      >
        NovaShop
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="max-w-xl text-lg text-ink-600"
      >
        Plataforma de comercio electrónico empresarial. La lógica de negocio se implementará en las
        siguientes etapas.
      </motion.p>
    </section>
  );
}
