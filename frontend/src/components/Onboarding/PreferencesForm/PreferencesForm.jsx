import NavButtons from '../NavButtons/NavButtons';
import styles from './PreferencesForm.module.css';

export const DEFAULT_PREFERENCES = {
  budget: '30000',
  financialAid: 'yes',
  location: 'Illinois, Chicago',
  size: 'medium',
};

export default function PreferencesForm({ values, onChange, onBack, onNext }) {
  return (
    <section className={styles.section} aria-labelledby="preferences-title">
      <p className={styles.step}>Крок 3 з 3</p>
      <h1 id="preferences-title">Що для тебе важливо</h1>
      <p className={styles.subtitle}>Бюджет, допомога та локація</p>
      <form className={styles.form} onSubmit={(event) => { event.preventDefault(); onNext(); }}>
        <label className={styles.full}>
          Бюджет на рік
          <select value={values.budget} onChange={(event) => onChange('budget', event.target.value)}>
            <option value="15000">до $15,000</option>
            <option value="30000">до $30,000</option>
            <option value="50000">до $50,000</option>
            <option value="unlimited">Без обмежень</option>
          </select>
        </label>
        <label className={styles.full}>
          Потрібна financial aid
          <select value={values.financialAid} onChange={(event) => onChange('financialAid', event.target.value)}>
            <option value="yes">Так, потрібна</option>
            <option value="no">Ні, не потрібна</option>
          </select>
        </label>
        <label>
          Штат або місто
          <input value={values.location} maxLength={120} onChange={(event) => onChange('location', event.target.value)} />
        </label>
        <label>
          Розмір університету
          <select value={values.size} onChange={(event) => onChange('size', event.target.value)}>
            <option value="small">Small · до 5k</option>
            <option value="medium">Medium · 5–15k</option>
            <option value="large">Large · понад 15k</option>
            <option value="any">Будь-який</option>
          </select>
        </label>
        <div className={styles.full}><NavButtons onBack={onBack} onNext={onNext} /></div>
      </form>
    </section>
  );
}
