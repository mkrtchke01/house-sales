import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const projects = [
  { name: 'Сканди 95', area: '95 м²', price: 'от 5,9 млн ₽', image: 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=900&q=85' },
  { name: 'Барнхаус 112', area: '112 м²', price: 'от 6,8 млн ₽', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=85' },
  { name: 'Ривьера 128', area: '128 м²', price: 'от 7,4 млн ₽', image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85' },
  { name: 'Семейный 146', area: '146 м²', price: 'от 8,2 млн ₽', image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=85' },
];

const readyHomes = [
  { place: 'с. Подымалово', details: '124 м² · участок 8 соток', image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1000&q=85' },
  { place: 'с. Акбердино', details: '138 м² · участок 10 соток', image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1000&q=85' },
];

const advantages = [
  ['⌂', 'Ипотека от 6%', 'Поможем выбрать программу Сбер, ВТБ или Дом.РФ'],
  ['◫', 'Поэтапная оплата', 'Платите по факту выполненных работ'],
  ['◉', 'Открытая стройка', 'Приезжайте и оцените качество на любом этапе'],
  ['✦', 'Фиксируем цену', 'Стоимость и сроки закрепляем в договоре'],
];

function LeadForm({ compact = false }) {
  const [sent, setSent] = useState(false);
  const submit = (e) => { e.preventDefault(); setSent(true); };
  return <form className={`lead-form ${compact ? 'compact' : ''}`} onSubmit={submit}>
    {sent ? <div className="success">Спасибо! Мы перезвоним в ближайшее время.</div> : <>
      <input required placeholder="Ваше имя" aria-label="Ваше имя" />
      <input required type="tel" placeholder="Телефон" aria-label="Телефон" />
      <button className="button primary" type="submit">Получить консультацию <span>→</span></button>
      <small>Нажимая кнопку, вы соглашаетесь с политикой конфиденциальности</small>
    </>}
  </form>;
}

function App() {
  const [menu, setMenu] = useState(false);
  const [monthly, setMonthly] = useState(38000);
  return <>
    <header className="header">
      <a className="logo" href="#top"><span>ДОМ</span> МЕЧТЫ <i>строим с 2012</i></a>
      <nav className={menu ? 'open' : ''}><a href="#projects">Проекты</a><a href="#ready">Готовые дома</a><a href="#about">О компании</a><a href="#contacts">Контакты</a></nav>
      <a className="phone" href="tel:+73472000000">+7 (347) 200-00-00</a>
      <button className="burger" onClick={() => setMenu(!menu)} aria-label="Открыть меню">☰</button>
    </header>
    <main id="top">
      <section className="hero">
        <div className="hero-image" />
        <div className="hero-shade" />
        <div className="container hero-content">
          <p className="eyebrow light">КАМЕННЫЕ И КАРКАСНЫЕ ДОМА В УФЕ</p>
          <h1>Дом, в который<br />хочется <em>возвращаться</em></h1>
          <p className="hero-copy">Строим тёплые дома с участком и без. От эскиза до ключей — с гарантией до 10 лет.</p>
          <div className="hero-actions"><a className="button primary" href="#projects">Выбрать проект <span>→</span></a><a className="hero-link" href="#ready">Смотреть готовые дома <b>↗</b></a></div>
          <div className="hero-stat"><strong>12 лет</strong><span>строим дома<br />для семей</span><strong>240+</strong><span>счастливых<br />новосёлов</span></div>
        </div>
        <aside className="hero-form"><p>Подберём дом<br />под ваш бюджет</p><LeadForm compact /></aside>
      </section>

      <section className="section container" id="projects">
        <div className="section-heading"><div><p className="eyebrow">КАТАЛОГ ПРОЕКТОВ</p><h2>Выберите дом<br /><em>для своей семьи</em></h2></div><a className="text-link" href="#contacts">Все проекты <span>→</span></a></div>
        <div className="project-grid">{projects.map((p, i) => <article className="project-card" key={p.name}><div className="image-wrap"><img src={p.image} alt={`Проект дома ${p.name}`} /><span className="tag">{i === 1 ? 'ХИТ' : 'Проект'}</span></div><div className="card-info"><h3>{p.name}</h3><p>{p.area}</p><div><b>{p.price}</b><a href="#contacts" aria-label={`Подробнее ${p.name}`}>↗</a></div></div></article>)}</div>
      </section>

      <section className="benefits" id="about"><div className="container"><p className="eyebrow">С НАМИ СПОКОЙНО</p><h2>Всё продумано<br />до <em>мелочей</em></h2><div className="benefit-grid">{advantages.map(([icon, title, text]) => <article key={title}><span className="benefit-icon">{icon}</span><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>

      <section className="section container" id="ready"><div className="section-heading"><div><p className="eyebrow">МОЖНО ПОСМОТРЕТЬ СЕЙЧАС</p><h2>Готовые дома<br /><em>для вашей жизни</em></h2></div><p className="heading-note">Приезжайте на экскурсию<br />и почувствуйте себя дома</p></div><div className="ready-grid">{readyHomes.map((home) => <article className="ready-card" key={home.place}><img src={home.image} alt={`Готовый дом, ${home.place}`} /><div className="ready-overlay"><div><p>{home.place}</p><span>{home.details}</span></div><a href="#contacts" className="round-link" aria-label="Записаться на просмотр">↗</a></div></article>)}</div></section>

      <section className="reviews"><div className="container"><div className="section-heading"><div><p className="eyebrow">ОТЗЫВЫ НОВОСЁЛОВ</p><h2>Люди, которые<br /><em>уже дома</em></h2></div><div className="review-arrows"><button>←</button><button>→</button></div></div><div className="review-grid"><blockquote>«Весь процесс был прозрачным: от сметы до сдачи. Дом получился именно таким, каким мы его представляли.»<footer><span>АК</span><div><b>Алина и Кирилл</b><small>Дом «Сканди 95», 2024</small></div></footer></blockquote><blockquote>«Сначала приехали посмотреть готовый дом, а через полгода уже принимали ключи от своего. Спасибо команде!»<footer><span>МВ</span><div><b>Мария и Владимир</b><small>Дом «Барнхаус 112», 2023</small></div></footer></blockquote><aside className="rating"><strong>4.9</strong><div>★★★★★</div><p>средняя оценка<br />на Яндекс Картах</p></aside></div></div></section>

      <section className="calc-section"><div className="container calc-layout"><div><p className="eyebrow light">ИПОТЕЧНЫЙ КАЛЬКУЛЯТОР</p><h2>Ваш дом —<br /><em>ближе, чем кажется</em></h2><p>Рассчитайте примерный платёж и оставьте заявку — подберём программу без лишних сложностей.</p></div><div className="calculator"><label>Стоимость дома <output>{(monthly / 1000).toFixed(1)} млн ₽</output></label><input type="range" min="30000" max="120000" step="1000" value={monthly} onChange={e => setMonthly(+e.target.value)} /><div className="calc-result"><span>Ежемесячный платёж<small>при ставке от 6%</small></span><strong>{monthly.toLocaleString('ru-RU')} ₽</strong></div><a className="button primary" href="#contacts">Рассчитать ипотеку <span>→</span></a></div></div></section>

      <section className="contact-section container" id="contacts"><div><p className="eyebrow">НАЧНЁМ?</p><h2>Обсудим ваш<br /><em>будущий дом</em></h2><p>Оставьте номер — менеджер ответит на вопросы и пригласит на экскурсию.</p></div><LeadForm /></section>
    </main>
    <footer><a className="logo" href="#top"><span>ДОМ</span> МЕЧТЫ <i>строим с 2012</i></a><p>© 2026 Дом Мечты. Строительство домов в Уфе и Республике Башкортостан.</p><a href="#top">Наверх ↑</a></footer>
  </>;
}

createRoot(document.getElementById('root')).render(<App />);
