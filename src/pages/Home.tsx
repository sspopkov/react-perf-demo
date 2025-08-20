import { useMemo, useState } from 'react';
import ExpensiveList from '../components/ExpensiveList';

const Home = () => {
  const [counter, setCounter] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);

  const items = useMemo(() => Array.from({ length: 500 }, (_, i) => i + 1), []);

  return (
    <div className="vstack gap-3">
      <div className="d-flex gap-2 align-items-center">
        <button className="btn btn-primary" onClick={() => setCounter((c) => c + 1)}>
          Увеличить счётчик
        </button>
        <span>Счётчик: {counter}</span>
        {picked !== null && <span className="text-muted">Выбрано: {picked}</span>}
      </div>

      <p className="text-muted">
        Любое изменение счётчика сейчас вызывает тяжёлый ререндер списка.
      </p>

      <ExpensiveList items={items} onPick={setPicked} />
    </div>
  );
};

export default Home;
