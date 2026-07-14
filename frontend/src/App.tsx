import { AppRouter } from '@/routes/app-router';

/**
 * Entry component — el enrutado vive en routes/.
 * Se mantiene App como punto de extensión para layouts globales futuros.
 */
export function App(): JSX.Element {
  return <AppRouter />;
}
