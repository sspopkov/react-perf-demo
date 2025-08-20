import { memo, useMemo } from 'react';

const fib = (n: number): number => {
  if (n <= 1) return n;
  return fib(n - 1) + fib(n - 2);
};

export interface ExpensiveListItemProps {
  n: number;
  onPick?: (value: number) => void;
}

const ExpensiveListItemBase = ({ n, onPick }: ExpensiveListItemProps) => {
  // Тяжёлый расчёт теперь локализован внутри элемента
  const heavy = useMemo(() => fib(24 + (n % 3)), [n]);

  return (
    <li
      className="list-group-item d-flex justify-content-between align-items-center"
      onClick={() => onPick?.(n)}
      style={{ cursor: 'pointer' }}
    >
      <span>Элемент #{n}</span>
      <span className="badge bg-secondary">fib≈{heavy}</span>
    </li>
  );
};

const ExpensiveListItem = memo(ExpensiveListItemBase);
export default ExpensiveListItem;
