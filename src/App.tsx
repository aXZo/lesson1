import './style.css'
import React, { useState } from 'react'

const App: React.FC = () => {
  const [structureExpanded, setStructureExpanded] = useState(false)
  const [activeDaySegment, setActiveDaySegment] = useState<'morning' | 'day' | 'evening'>('morning')
  const [faqOpen, setFaqOpen] = useState<'Q1' | 'Q2' | 'Q3' | null>('Q1')

  const handleNavClick = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault()
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const handleScrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="page">
      <header className="page-header">
        <div className="logo-mark">ЦБ</div>
        <div className="brand-block">
          <div className="brand-title">Цифровой баланс</div>
          <div className="brand-subtitle">
            Одностраничный информационный сайт о цифровом балансе
          </div>
        </div>
        <nav className="nav">
          <a href="#why" onClick={(e) => handleNavClick(e, 'why')}>
            Зачем
          </a>
          <a href="#habits" onClick={(e) => handleNavClick(e, 'habits')}>
            Привычки
          </a>
          <a href="#tips" onClick={(e) => handleNavClick(e, 'tips')}>
            Советы
          </a>
        </nav>
        <button className="nav-cta" onClick={() => handleScrollToSection('day-map')}>
          Начать сегодня
        </button>
      </header>

      <main>
        <section className="hero">
          <div className="hero-text">
            <p className="hero-label">ИНФОРМАЦИОННЫЙ ПРОЕКТ</p>
            <h1>Цифровой баланс без радикальных ограничений</h1>
            <p className="hero-description">
              Этот одностраничный сайт показывает, как с помощью аккуратного UI/UX‑дизайна
              можно донести важную информацию о балансе между онлайн‑и офлайн‑жизнью.
            </p>
            <div className="hero-actions">
              <button className="primary-btn" onClick={() => handleScrollToSection('habits')}>
                3 шага к балансу
              </button>
              <button
                className={`ghost-btn ${structureExpanded ? 'ghost-btn--active' : ''}`}
                onClick={() => setStructureExpanded((prev) => !prev)}
              >
                {structureExpanded ? 'Скрыть структуру сайта' : 'Посмотреть структуру сайта'}
              </button>
            </div>
            <div className="hero-meta">
              <div>
                <span className="meta-label">Формат</span>
                <span className="meta-value">Одностраничный React‑сайт</span>
              </div>
              <div>
                <span className="meta-label">Назначение</span>
                <span className="meta-value">Учебный UI/UX‑концепт</span>
              </div>
            </div>
            {structureExpanded && (
              <div className="hero-structure">
                <p className="hero-structure-title">Структура одностраничного сайта:</p>
                <ol>
                  <li>Hero‑блок с кратким описанием проекта «Цифровой баланс».</li>
                  <li>Блок «Зачем нужен дизайн» с тремя карточками смыслов.</li>
                  <li>Раздел «Привычки» с дорожной картой из трёх шагов.</li>
                  <li>Практические советы и боковая колонка со стеком.</li>
                  <li>Карта дня с примерами утренних, дневных и вечерних сценариев.</li>
                  <li>FAQ с ответами на частые вопросы по проекту.</li>
                </ol>
              </div>
            )}
          </div>
          <div className="hero-panel">
            <div className="hero-card">
              <p className="hero-card-title">Экран времени в сети</p>
              <p className="hero-card-subtitle">Пример визуальной метрики</p>
              <div className="hero-chart">
                <div className="hero-chart-bar hero-chart-bar--good">
                  <span>Заряд</span>
                  <div className="bar">
                    <div className="bar-fill bar-fill--good" />
                  </div>
                  <strong>3 ч</strong>
                </div>
                <div className="hero-chart-bar hero-chart-bar--warn">
                  <span>Соцсети</span>
                  <div className="bar">
                    <div className="bar-fill bar-fill--warn" />
                  </div>
                  <strong>5 ч</strong>
                </div>
              </div>
              <p className="hero-card-caption">
                Карточка демонстрирует, как визуальный язык помогает быстро понять,
                на что уходит время.
              </p>
            </div>
          </div>
        </section>

        <section id="why" className="section">
          <div className="section-header">
            <p className="section-label">ЗАЧЕМ НУЖЕН ДИЗАЙН</p>
            <h2>Интерфейс как проводник, а не отвлечение</h2>
            <p className="section-description">
              Главная задача информационного сайта — не перегружать, а мягко вести
              пользователя по ключевым тезисам. Для этого используются визуальная иерархия,
              цветовые акценты и читаемая типографика.
            </p>
          </div>

          <div className="cards-grid">
            <article className="info-card">
              <h3>Простая структура</h3>
              <p>
                Одна страница с логичными блоками: вводный экран, объяснение проблемы,
                практические советы и финальный призыв к действию.
              </p>
            </article>

            <article className="info-card">
              <h3>Фокус на тексте</h3>
              <p>
                Нет лишней анимации и сложных меню — акцент на коротких и понятных
                формулировках, которые легко «сканировать» глазами.
              </p>
            </article>

            <article className="info-card">
              <h3>Мягкие эффекты</h3>
              <p>
                Hover‑состояния, тени и плавные переходы показывают интерактивность
                элементов, но не отвлекают от содержания.
              </p>
            </article>
          </div>
        </section>

        <section id="habits" className="section section--alt">
          <div className="section-header narrow">
            <p className="section-label">ПРИВЫЧКИ</p>
            <h2>Три простых шага к цифровому балансу</h2>
            <p className="section-description">
              Блок оформлен как «дорожная карта» — каждая карточка описывает один конкретный
              шаг. Это пример того, как UI помогает структурировать информацию.
            </p>
          </div>

          <div className="steps">
            <div className="step">
              <div className="step-number">01</div>
              <div className="step-body">
                <h3>Замерьте текущее время в сети</h3>
                <p>
                  В интерфейсе это может быть простой дашборд или карточка, которая
                  показывает, сколько часов в день вы проводите онлайн.
                </p>
              </div>
            </div>

            <div className="step">
              <div className="step-number">02</div>
              <div className="step-body">
                <h3>Выберите один фокус на неделю</h3>
                <p>
                  Например, уменьшить время в соцсетях на 30 минут. Дизайн подчёркивает
                  один главный фокус, чтобы не рассеивать внимание.
                </p>
              </div>
            </div>

            <div className="step">
              <div className="step-number">03</div>
              <div className="step-body">
                <h3>Закрепите небольшие ритуалы</h3>
                <p>
                  Утренние и вечерние ритуалы отображаются как отдельные блоки. Так
                  пользователю легче визуально запомнить новую привычку.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="tips" className="section">
          <div className="section-header">
            <p className="section-label">ПРАКТИЧЕСКИЕ СОВЕТЫ</p>
            <h2>Как использовать этот концепт в учебных проектах</h2>
          </div>

          <div className="tips-layout">
            <div className="tips-list">
              <div className="tip">
                <h3>1. Поясните тему и цель</h3>
                <p>
                  В отчёте опишите, что это React‑одностраничник про цифровой баланс,
                  который демонстрирует информационный UI и мягкие интерактивные эффекты.
                </p>
              </div>
              <div className="tip">
                <h3>2. Укажите стек</h3>
                <p>
                  HTML (через JSX), CSS для визуальной части, JavaScript (React) для
                  компонентного подхода и сборка на Vite.
                </p>
              </div>
              <div className="tip">
                <h3>3. Опишите UX‑решения</h3>
                <p>
                  Расскажите, как визуальная иерархия, сетка карточек и плавные состояния
                  наведения помогают пользователю воспринимать информацию.
                </p>
              </div>
            </div>

            <aside className="tips-aside">
              <p className="badge">React • SPA • Vite</p>
              <p>
                Этот блок показывает, как можно использовать боковую колонку для
                выделения ключевой справочной информации.
              </p>
              <ul>
                <li>Одностраничный сайт без переходов на другие URL</li>
                <li>Чёткое деление контента на смысловые блоки</li>
                <li>Современный внешний вид с минималистичными эффектами</li>
              </ul>
            </aside>
          </div>
        </section>

        <section id="day-map" className="section section--alt">
          <div className="section-header narrow">
            <p className="section-label">КАРТА ДНЯ</p>
            <h2>Пример сбалансированного цифрового дня</h2>
            <p className="section-description">
              Этот блок показывает, как можно визуально разложить обычный день на
              интервалы и заранее решить, где уместны гаджеты, а где лучше переключиться
              в офлайн.
            </p>
          </div>

          <div className="day-toggle">
            <button
              type="button"
              className={`day-toggle-btn ${activeDaySegment === 'morning' ? 'day-toggle-btn--active' : ''}`}
              onClick={() => setActiveDaySegment('morning')}
            >
              Утро
            </button>
            <button
              type="button"
              className={`day-toggle-btn ${activeDaySegment === 'day' ? 'day-toggle-btn--active' : ''}`}
              onClick={() => setActiveDaySegment('day')}
            >
              День
            </button>
            <button
              type="button"
              className={`day-toggle-btn ${activeDaySegment === 'evening' ? 'day-toggle-btn--active' : ''}`}
              onClick={() => setActiveDaySegment('evening')}
            >
              Вечер
            </button>
          </div>

          <div className="steps">
            <div className={`step ${activeDaySegment === 'morning' ? 'step--active' : ''}`}>
              <div className="step-number">Утро</div>
              <div className="step-body">
                <h3>Цифровой «зазор» после пробуждения</h3>
                <p>
                  Первые 30–60 минут после подъёма — без ленты новостей. Интерфейс может
                  напомнить об этом через мягкий виджет на стартовом экране.
                </p>
              </div>
            </div>

            <div className={`step ${activeDaySegment === 'day' ? 'step--active' : ''}`}>
              <div className="step-number">День</div>
              <div className="step-body">
                <h3>Фокус‑интервалы и короткие проверки</h3>
                <p>
                  Рабочие блоки по 45–50 минут с отключёнными уведомлениями. Сайт может
                  визуально отмечать такие интервалы как «оконные» зоны концентрации.
                </p>
              </div>
            </div>

            <div className={`step ${activeDaySegment === 'evening' ? 'step--active' : ''}`}>
              <div className="step-number">Вечер</div>
              <div className="step-body">
                <h3>Мягкое снижение экранного времени</h3>
                <p>
                  За 1–2 часа до сна — минимум яркого контента и мессенджеров. В интерфейсе
                  это может быть отдельный режим «спокойный вечер» с приглушёнными цветами.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="faq" className="section">
          <div className="section-header narrow">
            <p className="section-label">ВОПРОСЫ</p>
            <h2>Краткий FAQ по проекту «Цифровой баланс»</h2>
          </div>

          <div className="steps">
            <div
              className={`step faq-step ${faqOpen === 'Q1' ? 'faq-step--open' : ''}`}
              onClick={() => setFaqOpen(faqOpen === 'Q1' ? null : 'Q1')}
            >
              <div className="step-number">Q1</div>
              <div className="step-body">
                <h3>Для чего нужен этот сайт?</h3>
                <p className="faq-answer">
                  Это учебный пример UI/UX‑дизайна: на нём удобно показывать работу с
                  сеткой, типографикой и смысловыми блоками на React.
                </p>
              </div>
            </div>

            <div
              className={`step faq-step ${faqOpen === 'Q2' ? 'faq-step--open' : ''}`}
              onClick={() => setFaqOpen(faqOpen === 'Q2' ? null : 'Q2')}
            >
              <div className="step-number">Q2</div>
              <div className="step-body">
                <h3>Можно ли его расширить?</h3>
                <p className="faq-answer">
                  Да, можно добавить реальные данные, авторизацию или интеграцию с API
                  экранного времени — архитектура лендинга это позволяет.
                </p>
              </div>
            </div>

            <div
              className={`step faq-step ${faqOpen === 'Q3' ? 'faq-step--open' : ''}`}
              onClick={() => setFaqOpen(faqOpen === 'Q3' ? null : 'Q3')}
            >
              <div className="step-number">Q3</div>
              <div className="step-body">
                <h3>Почему одностраничный формат?</h3>
                <p className="faq-answer">
                  Такой формат удобен для самостоятельной работы: все решения по дизайну и
                  структуре видны сразу, без сложной навигации.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="page-footer">
        <span>Учебный React‑проект · «Цифровой баланс» · 2026</span>
        <span>Акцент на фронтенд и визуальную часть интерфейса</span>
      </footer>
    </div>
  )
}

export default App

