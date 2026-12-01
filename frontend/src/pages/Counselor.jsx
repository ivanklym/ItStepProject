import { useEffect, useRef, useState } from 'react';
import MatchLayout from '../components/MatchLayout/MatchLayout';
import { SparkleIcon } from '../components/Icons/Icons';
import styles from './Counselor.module.css';

const initialMessages = [
  { role: 'user', text: 'Я хочу вивчати Economics, маю GPA 3.8, SAT 1450 і потрібна financial aid. Які університети мені підійдуть?' },
  { role: 'assistant', text: 'Для твого профілю найкраще: **Bayview University** (90%, Likely), **Lakeview** (91%, Target) і **Oakridge** (79%, Reach). У всіх сильна Economics і є aid.' },
  { role: 'user', text: 'Чому Lakeview має 91% match?' },
  { role: 'assistant', text: 'Спеціальність збігається, GPA і SAT у середньому діапазоні, є aid, а твоє лідерство добре вписується в програму.' },
];
const suggestions = ['Що покращити у профілі?', 'Які activities підходять?', 'Що додати у список?'];

function demoReply(question) {
  const text = question.toLowerCase();
  if (/activit|актив|лідер/.test(text)) return 'Спробуй **економічний клуб**, волонтерський проєкт або учнівське самоврядування. Опиши свою роль, тривалість і конкретний результат у профілі.';
  if (/спис|універс|univer/.test(text)) return 'У демонстраційному списку є **Lakeview** (91%, Target), **Bayview University** (90%, Likely) та **Oakridge** (79%, Reach). Перевір актуальні програми, вартість і financial aid на сайтах університетів.';
  if (/lakeview|match/.test(text)) return '**Lakeview — 91% match** у цьому прикладі завдяки спеціальності, GPA, SAT, financial aid та лідерству. Це демонстраційна оцінка відповідності.';
  return 'Доповни профіль **досягненнями, activities та актуальними результатами тестів**. Уточни бюджет і потребу у financial aid у розділі «Побажання», щоб підготувати точніший список.';
}

function MessageText({ text }) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, index) =>
    part.startsWith('**') ? <strong key={index}>{part.slice(2, -2)}</strong> : part,
  );
}

export default function Counselor() {
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState('');
  const [pending, setPending] = useState(false);
  const list = useRef(null);
  const timer = useRef(null);
  const busy = useRef(false);

  useEffect(() => {
    list.current?.scrollTo?.({ top: list.current.scrollHeight, behavior: 'smooth' });
  }, [messages, pending]);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  function send(text) {
    const question = text.trim();
    if (!question || busy.current) return;
    busy.current = true;
    setMessages((previous) => [...previous, { role: 'user', text: question }]);
    setInput('');
    setPending(true);
    timer.current = window.setTimeout(() => {
      setMessages((previous) => [...previous, { role: 'assistant', text: demoReply(question) }]);
      setPending(false);
      busy.current = false;
    }, 700);
  }

  return (
    <MatchLayout title="AI Counselor" subtitle="Питай про університети та свій профіль" activeId="ai-counselor">
      <div className={styles.layout}>
        <section className={styles.chat} aria-label="AI Counselor chat">
          <p className={styles.demo}>Демо · відповіді на основі прикладу профілю</p>
          <div className={styles.messages} ref={list} role="log" aria-label="Conversation" aria-live="polite" tabIndex={0}>
            {messages.map((message, index) => (
              <div key={index} className={`${styles.message} ${message.role === 'user' ? styles.user : styles.assistant}`}>
                {message.role === 'assistant' && <span className={styles.ai} aria-label="AI"><SparkleIcon size={20} /></span>}
                <p><span className={styles.srOnly}>{message.role === 'user' ? 'Ви' : 'AI'}: </span><MessageText text={message.text} /></p>
              </div>
            ))}
            {pending && <p className={styles.loading} role="status">AI готує відповідь…</p>}
          </div>
          <div className={styles.suggestions} aria-label="Quick questions">
            {suggestions.map((question) => <button key={question} type="button" disabled={pending} onClick={() => send(question)}>{question}</button>)}
          </div>
          <form className={styles.composer} onSubmit={(event) => { event.preventDefault(); send(input); }}>
            <input aria-label="Ваше питання" placeholder="Напиши питання..." maxLength={2000} value={input} onChange={(event) => setInput(event.target.value)} />
            <button type="submit" aria-label="Надіслати" disabled={!input.trim() || pending}>↑</button>
          </form>
        </section>
        <aside className={styles.context} aria-labelledby="profile-context">
          <h2 id="profile-context">Контекст профілю</h2>
          <dl>
            <div><dt>GPA</dt><dd>3.8</dd></div>
            <div><dt>SAT</dt><dd>1450</dd></div>
            <div><dt>Major</dt><dd>Economics</dd></div>
            <div><dt>Aid</dt><dd>Потрібна</dd></div>
          </dl>
        </aside>
      </div>
    </MatchLayout>
  );
}
