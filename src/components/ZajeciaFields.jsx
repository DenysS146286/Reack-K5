// Pola formularza zajęć używane w ZajeciaModal (CRUD admina).
export const EMPTY_ZAJECIE = {
  przedmiot: '',
  typ: 'wykład',
  prowadzacy: '',
  sala: '',
  dzien: 'Poniedziałek',
  godzOd: '',
  godzDo: '',
};

const DNI = ['Poniedziałek', 'Wtorek', 'Środa', 'Czwartek', 'Piątek'];
const TYPY = ['wykład', 'ćwiczenia', 'laboratorium'];

export function validateZajecie(data) {
  const errors = {};
  if (!data.przedmiot.trim()) errors.przedmiot = 'Podaj przedmiot';
  if (!data.prowadzacy.trim()) errors.prowadzacy = 'Podaj prowadzącego';
  if (!data.sala.trim()) errors.sala = 'Podaj salę';
  if (!data.godzOd) errors.godzOd = 'Podaj godzinę rozpoczęcia';
  if (!data.godzDo) errors.godzDo = 'Podaj godzinę zakończenia';
  return errors;
}

export default function ZajeciaFields({ data, errors, onChange }) {
  return (
    <div className="form-grid">
      <label>
        Przedmiot
        <input name="przedmiot" value={data.przedmiot} onChange={onChange} />
        {errors.przedmiot && <span className="error">{errors.przedmiot}</span>}
      </label>
      <label>
        Typ
        <select name="typ" value={data.typ} onChange={onChange}>
          {TYPY.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
      </label>
      <label>
        Prowadzący
        <input name="prowadzacy" value={data.prowadzacy} onChange={onChange} />
        {errors.prowadzacy && <span className="error">{errors.prowadzacy}</span>}
      </label>
      <label>
        Sala
        <input name="sala" value={data.sala} onChange={onChange} />
        {errors.sala && <span className="error">{errors.sala}</span>}
      </label>
      <label>
        Dzień
        <select name="dzien" value={data.dzien} onChange={onChange}>
          {DNI.map((d) => <option key={d} value={d}>{d}</option>)}
        </select>
      </label>
      <label>
        Od
        <input type="time" name="godzOd" value={data.godzOd} onChange={onChange} />
        {errors.godzOd && <span className="error">{errors.godzOd}</span>}
      </label>
      <label>
        Do
        <input type="time" name="godzDo" value={data.godzDo} onChange={onChange} />
        {errors.godzDo && <span className="error">{errors.godzDo}</span>}
      </label>
    </div>
  );
}
