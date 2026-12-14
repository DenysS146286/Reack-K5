import TerminyItem from './TerminyItem.jsx';

export default function TerminyList({ terminy, onToggle, onDelete }) {
  if (terminy.length === 0) {
    return <p>Brak terminów do wyświetlenia.</p>;
  }

  return (
    <div className="cards">
      {terminy.map((t) => ( <TerminyItem key={t.id} termin={t} onToggle={onToggle} onDelete={onDelete} /> ))}
    </div>
  );
}