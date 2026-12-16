import { BrowserRouter } from 'react-router-dom';
import { AppRoutes } from '@/routes';
import { ScrollToTop } from './ScrollToTop';

export function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AppRoutes />
    </BrowserRouter>
  );
}
