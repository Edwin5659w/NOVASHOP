import { Link } from 'react-router-dom';

export function NotFoundPage(): JSX.Element {
  return (
    <section className="mx-auto flex max-w-6xl flex-col items-start gap-4 px-6 py-20">
      <h1 className="font-display text-3xl font-semibold text-ink-950">Página no encontrada</h1>
      <p className="text-ink-600">La ruta solicitada no existe.</p>
      <Link to="/" className="text-brand-600 underline-offset-4 hover:underline">
        Volver al inicio
      </Link>
    </section>
  );
}
