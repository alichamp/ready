import { useState } from 'react'
import './App.css'
import brandLogo from './assets/brand-logo.svg'
import flatWhitePhoto from './assets/menu-flat-white.jpg'
import croissantPhoto from './assets/menu-croissant.jpg'
import matchaPhoto from './assets/menu-matcha.jpg'

const menuItems = [
  {
    image: flatWhitePhoto,
    name: 'Флэт уайт',
    description: 'Двойной эспрессо и бархатистое молоко',
    price: '240 ₽',
    tag: 'Любимый',
  },
  {
    image: croissantPhoto,
    name: 'Круассан',
    description: 'Слоёный, хрустящий, только из печи',
    price: '190 ₽',
    tag: 'Свежая выпечка',
  },
  {
    image: matchaPhoto,
    name: 'Матча-латте',
    description: 'Японская матча на нежном молоке',
    price: '280 ₽',
    tag: 'Без кофеина',
  },
]

const initialForm = { name: '', email: '', message: '' }

function validateForm(form) {
  const errors = {}
  const trimmedName = form.name.trim()
  const trimmedEmail = form.email.trim()
  const trimmedMessage = form.message.trim()

  if (!trimmedName) errors.name = 'Пожалуйста, введите ваше имя.'
  else if (trimmedName.length < 2) errors.name = 'Имя должно содержать хотя бы 2 символа.'

  if (!trimmedEmail) errors.email = 'Пожалуйста, введите email.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    errors.email = 'Введите email в формате name@example.com.'
  }

  if (!trimmedMessage) errors.message = 'Пожалуйста, напишите сообщение.'
  else if (trimmedMessage.length < 10) {
    errors.message = 'Сообщение должно содержать хотя бы 10 символов.'
  }

  return errors
}

function App() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [attempted, setAttempted] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target
    const nextForm = { ...form, [name]: value }
    setForm(nextForm)
    setSubmitted(false)
    if (attempted) setErrors(validateForm(nextForm))
  }

  function handleSubmit(event) {
    event.preventDefault()
    setAttempted(true)
    const nextErrors = validateForm(form)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true)
      setForm(initialForm)
      setErrors({})
      setAttempted(false)
    }
  }

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Зёрна — на главную">
          <img className="brand-logo" src={brandLogo} alt="Зёрна" />
        </a>
        <nav className="main-nav" aria-label="Основная навигация">
          <a href="#menu">Меню</a>
          <a href="#about">О нас</a>
          <a href="#contact">Контакты</a>
        </nav>
        <a className="header-cta" href="#contact">Заглянуть к нам <span aria-hidden="true">↗</span></a>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> Кофейня у вашего дома</p>
          <h1>Хорошее утро<br />начинается <em>здесь.</em></h1>
          <p className="hero-description">
            Завариваем кофе с душой, печём круассаны по утрам и всегда рады видеть вас.
          </p>
          <div className="hero-actions">
            <a className="button button-dark" href="#menu">Выбрать любимое <span aria-hidden="true">↓</span></a>
            <span className="hero-note">Каждый день · 8:00–21:00</span>
          </div>
          <div className="hero-review">
            <span className="review-stars" aria-label="5 из 5 звёзд">★★★★★</span>
            <span>Место, куда хочется возвращаться</span>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <span className="art-caption">эспрессо · любовь · повторить</span>
        </div>
        <div className="hero-bottom">
          <span>Сварено с заботой в центре города</span>
          <a href="#about" aria-label="Узнать больше о кофейне">Листайте ниже <span aria-hidden="true">↓</span></a>
        </div>
      </section>

      <section className="menu-section section-wrap" id="menu">
        <div className="section-heading">
          <div>
            <p className="eyebrow"><span className="eyebrow-line" /> Маленькое меню, большая любовь</p>
            <h2>Что будет <em>сегодня?</em></h2>
          </div>
          <p className="section-aside">Все позиции готовим из свежих<br />ингредиентов каждый день.</p>
        </div>
        <div className="menu-grid">
          {menuItems.map((item, index) => (
            <article className={`menu-card menu-card-${index + 1}`} key={item.name}>
              <img className="menu-photo" src={item.image} alt={item.name} loading="lazy" />
              <div className="menu-card-top">
                <span className="menu-tag">{item.tag}</span>
              </div>
              <div>
                <h3>{item.name}</h3>
                <p>{item.description}</p>
              </div>
              <div className="menu-card-bottom">
                <span>{item.price}</span>
                <span className="menu-arrow" aria-hidden="true">↗</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="about-section" id="about">
        <div className="about-stamp" aria-hidden="true">СВЕЖЕСТЬ<br />В КАЖДОЙ<br />ЧАШКЕ <span>✳</span></div>
        <div className="about-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> Немного о нас</p>
          <h2>Не просто кофе.<br /><em>Ваше место.</em></h2>
          <p>Мы открыли «Зёрна», чтобы у каждого района было своё уютное место. Где бариста помнит ваш заказ, кофе всегда свежий, а спешить совсем не обязательно.</p>
          <a className="text-link" href="#contact">Приходите знакомиться <span aria-hidden="true">→</span></a>
        </div>
        <div className="about-details">
          <div><span className="detail-number">01</span><p>Зёрна от маленьких обжарщиков</p></div>
          <div><span className="detail-number">02</span><p>Выпечка из нашей печи каждое утро</p></div>
          <div><span className="detail-number">03</span><p>Уютное место для ваших больших идей</p></div>
        </div>
      </section>

      <section className="contact-section section-wrap" id="contact">
        <div className="contact-info">
          <p className="eyebrow"><span className="eyebrow-line" /> Будем на связи</p>
          <h2>Есть вопрос?<br /><em>Напишите нам.</em></h2>
          <p className="contact-intro">Расскажите, что у вас на уме — ответим с удовольствием, обычно в течение дня.</p>
          <div className="contact-detail">
            <span className="contact-icon" aria-hidden="true">⌖</span>
            <div><span>Заходите в гости</span><p>ул. Тёплая, 12 · каждый день с 8:00</p></div>
          </div>
          <div className="contact-detail">
            <span className="contact-icon" aria-hidden="true">@</span>
            <div><span>Пишите или звоните</span><p>hello@zёрна.cafe · +7 (999) 123-45-67</p></div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <div className="form-heading">
            <h3>Оставить сообщение</h3>
            <span>Все поля обязательны</span>
          </div>
          <div className="form-field">
            <label htmlFor="name">Как к вам обращаться?</label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Ваше имя"
              value={form.name}
              onChange={handleChange}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'name-error' : undefined}
            />
            {errors.name && <span className="field-error" id="name-error">{errors.name}</span>}
          </div>
          <div className="form-field">
            <label htmlFor="email">Ваша почта</label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="name@example.com"
              value={form.email}
              onChange={handleChange}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'email-error' : undefined}
            />
            {errors.email && <span className="field-error" id="email-error">{errors.email}</span>}
          </div>
          <div className="form-field">
            <label htmlFor="message">О чём хотите рассказать?</label>
            <textarea
              id="message"
              name="message"
              rows="4"
              placeholder="Ваше сообщение..."
              value={form.message}
              onChange={handleChange}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'message-error' : undefined}
            />
            {errors.message && <span className="field-error" id="message-error">{errors.message}</span>}
          </div>
          <button className="button button-dark submit-button" type="submit">
            Отправить сообщение <span aria-hidden="true">↗</span>
          </button>
          {submitted && (
            <p className="form-success" role="status">
              Спасибо! Все поля заполнены корректно.
            </p>
          )}
        </form>
      </section>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#home">
          <img className="brand-logo" src={brandLogo} alt="Зёрна" />
        </a>
        <p>Хороший кофе. Тёплые люди. Ваш район.</p>
        <span>© 2026 Кофейня «Зёрна»</span>
      </footer>
    </main>
  )
}

export default App
