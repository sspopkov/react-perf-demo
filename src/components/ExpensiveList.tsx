import { useState, useMemo, useCallback } from 'react';
import { useDebounce } from '../hooks/useDebounce.ts';
import ExpensiveListItem from './ExpensiveListItem.tsx';

const fib = (n: number): number => {
  // нарочно неэффективная рекурсия
  if (n <= 1) return n;
  return fib(n - 1) + fib(n - 2);
};

export interface ExpensiveListProps {
  items: number[];
  onPick?: (value: number) => void;
}

const ExpensiveList = ({ items, onPick }: ExpensiveListProps) => {
  const [filter, setFilter] = useState('');
  // @NOTE: Оптимизация: уменьшим частоту обновления при вводе
  const debouncedFilter = useDebounce(filter, 250);

  // Неправильно: фильтрация считается на каждый ререндер родителя
  // const filtered = items.filter((n) => String(n).includes(filter));

  // @NOTE: Оптимизация: мемоизируем фильтрацию — теперь она срабатывает только при изменении фильтра/источника
  const filtered = useMemo(() => {
    return items.filter((n) => String(n).includes(debouncedFilter));
  }, [items, debouncedFilter]);

  // @NOTE: Оптимизация: стабильный коллбэк, чтобы не снимать мемоизацю с элементов при каждом рендере
  const handlePick = useCallback((val: number) => onPick?.(val), [onPick]);

  return (
    <div className="card">
      <div className="card-body">
        <label className="form-label">Фильтр по номеру</label>
        <input
          className="form-control mb-3"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          placeholder="Введите часть числа"
        />

        <ul className="list-group" style={{ maxHeight: 300, overflow: 'auto' }}>
          {/*{filtered.map((n) => {*/}
          {/*  // Неправильно: каждый элемент делает дорогой рассчёт при любом ререндере*/}
          {/*  const heavy = fib(24 + (n % 3));*/}
          {/*  return (*/}
          {/*    <li*/}
          {/*      key={n}*/}
          {/*      className="list-group-item d-flex justify-content-between align-items-center"*/}
          {/*      onClick={() => onPick?.(n)}*/}
          {/*      style={{ cursor: 'pointer' }}*/}
          {/*    >*/}
          {/*      <span>Элемент #{n}</span>*/}
          {/*      <span className="badge bg-secondary">fib≈{heavy}</span>*/}
          {/*    </li>*/}
          {/*  );*/}
          {/*})}*/}

          {/*@NOTE: Оптимизация: специализированный элемент списка, завёрнутый в React.memo*/}
          {filtered.map((n) => (
            <ExpensiveListItem key={n} n={n} onPick={handlePick} />
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ExpensiveList;
