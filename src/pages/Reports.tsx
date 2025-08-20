// import HeavyChart from '../components/HeavyChart';
// @NOTE: Оптимизация: не импортировать HeavyChart сверху напрямую,
// иначе он попадёт в основной чанк.
// Должен быть только lazy:
import { lazy, Suspense } from 'react';
const HeavyChart = lazy(() => import('../components/HeavyChart'));
import Spinner from '../components/Spinner';

export const Reports = () => {
  return (
    <div className="vstack gap-3">
      <h4>Reports</h4>
      <p className="text-muted">График подгружается лениво при открытии страницы.</p>
      <Suspense fallback={<Spinner />}>
        <HeavyChart />
      </Suspense>
    </div>
  );
};

export default Reports;
