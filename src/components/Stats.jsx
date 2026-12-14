// Liczniki wyliczane z danych, bez osobnego stanu.
export default function Stats({ terminy }) {
  const wszystkie = terminy.length;
  const wykonane = terminy.filter((t) => t.wykonane).length;
  const egzaminy = terminy.filter((t) => t.typ === 'egzamin').length;

  return (
    <div className="stats">
      <span>Wszystkie: <b>{wszystkie}</b></span>
      <span>Aktywne: <b>{wszystkie - wykonane}</b></span>
      <span>Wykonane: <b>{wykonane}</b></span>
      <span>Egzaminy: <b>{egzaminy}</b></span>
    </div>
  );
}
