import { useEffect, useState } from "react";
import {
  ArrowUpRight, Code2, Menu, Send, Shirt, Youtube, X, Layers3, Bot, Github, MessageCircle, BrainCircuit, AudioLines, Monitor, Laptop, Smartphone
} from "lucide-react";

const socials = [
  { name: "YouTube", detail: "Видео о программировании и технологиях", url: "https://www.youtube.com/@artem-IT404", icon: Youtube },
  { name: "Telegram", detail: "Новости и общение", url: "https://t.me/artem_IT404", icon: Send },
  { name: "Boosty", detail: "Поддержать IT404 и эксклюзивные материалы", url: "https://boosty.to/artem.it404", icon: Layers3 },
 // { name: "ВКонтакте", detail: "Сообщество IT404", url: "https://vk.ru/artem_it404", icon: MessageCircle }
];

const projects = [
  {
    name: "JARVIS Desktop",
    type: "Голосовой AI-ассистент для ПК",
    description: "Голосовой помощник для рабочего стола: распознаёт речь, отвечает с помощью локальной AI-модели и озвучивает ответы. Проект активно развивается.",
    status: "В разработке",
    href: "https://github.com/artemkolba321-spec/JARVIS",
    icon: Bot
  },
  {
    name: "Zuno",
    type: "Социальная сеть",
    description: "Собственная социальная сеть: публикации, сообщества, профили, комментарии и личные сообщения.",
    status: "MVP",
    href: "https://zuno-com.onrender.com",
    icon: Layers3
  },
  {
    name: "Zuno Android",
    type: "Мобильное приложение",
    description: "Мобильное направление проекта Zuno. Подробности и ссылки появятся здесь.",
    status: "Beta",
    href: " https://zuno-com.onrender.com/download",
    icon: Code2
  },
  {
    name: "IT404 Merch",
    type: "Фирменная продукция",
    description: "«От программистов для программистов». Мерч IT404 — идея на будущее.",
    status: "В планах",
    href: "#",
    icon: Shirt
  }
];

function Header({ onJarvisPage = false }) {
  const [open, setOpen] = useState(false);
  const links = onJarvisPage ? [["Главная", "/#home"], ["Проекты", "/#projects"], ["Соцсети", "/#socials"], ["Контакты", "/#contact"]] : [["Главная", "#home"], ["Проекты", "#projects"], ["Соцсети", "#socials"], ["Контакты", "#contact"]];
  return (
    <header className="header">
      <a className="brand" href={onJarvisPage ? "/" : "#home"} aria-label="IT404 — главная"><span className="brand-mark">404</span><span>IT404</span></a>
      <nav className={open ? "nav nav-open" : "nav"}>
        {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
      </nav>
      <a className="header-cta" href="#socials">Мои площадки <ArrowUpRight size={16}/></a>
      <button className="menu-button" onClick={() => setOpen(!open)} aria-label="Открыть меню">{open ? <X/> : <Menu/>}</button>
    </header>
  );
}

function App() {
  const [apiStatus, setApiStatus] = useState("Проверяем соединение…");
  useEffect(() => {
    fetch("/api/health").then(r => r.json()).then(data => {
      setApiStatus(data.databaseConfigured ? "Сервер и Supabase подключены" : "Демонстрационный режим");
    }).catch(() => setApiStatus("Лендинг работает автономно"));
  }, []);

  return (
    <div className="site-shell">
      <Header />
      <main>
        <section className="hero section" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="pulse"/> НЕЗАВИСИМЫЙ IT-ПРОЕКТ</div>
            <h1>От программистов<br/><span>для программистов.</span></h1>
            <p className="hero-text">Я Артём — автор IT404. Здесь собраны мои видео, социальные сети и проекты, над которыми я работаю.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Мои проекты <ArrowUpRight size={17}/></a>
              <a className="button button-ghost" href="#socials">Найти меня <ArrowUpRight size={17}/></a>
            </div>
            <div className="hero-note"><Code2 size={16}/> Программирование · технологии · создание продуктов</div>
          </div>
          <div className="hero-art" aria-label="Декоративная графика IT404">
            <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
            <div className="hero-logo"><span>IT</span><strong>404</strong><small>NOT FOUND? BUILD IT.</small></div>
            <div className="floating-chip chip-top">{"{ code }"}</div>
            <div className="floating-chip chip-bottom">hello, world_</div>
          </div>
        </section>

        <section className="ticker" aria-label="Слоган"><div>IT404 <span>✳</span> CODE <span>✳</span> CREATE <span>✳</span> SHARE <span>✳</span> ОТ ПРОГРАММИСТОВ ДЛЯ ПРОГРАММИСТОВ <span>✳</span> </div></section>

        <section className="section projects-section" id="projects">
          <div className="section-heading">
            <div><div className="eyebrow">ЧТО Я СОЗДАЮ</div><h2>Проекты<span className="accent">.</span></h2></div>
            <p>Не только рассказываю о технологиях,<br/>но и создаю собственные продукты — от веб-сервисов до desktop AI.</p>
          </div>
          <div className="project-grid">
            {projects.map((project, index) => {
              const Icon = project.icon;
              return <article className={`project-card project-${index}`} key={project.name}>
                <div className="project-top"><span className="project-icon"><Icon size={21}/></span><span className="status">{project.status}</span></div>
                <div className="project-type">{project.type}</div>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <a className="text-link" href={project.href}>Подробнее <ArrowUpRight size={16}/></a>
              </article>;
            })}
          </div>
        </section>

        <section className="social-section" id="socials">
          <div className="section social-inner">
            <div className="section-heading">
              <div><div className="eyebrow">ОСТАЁМСЯ НА СВЯЗИ</div><h2>Мои соцсети<span className="accent">.</span></h2></div>
              <p>Подписывайся, следи за разработкой<br/>и заглядывай за новыми видео.</p>
            </div>
            <div className="social-list">
              {socials.map(({name, detail, url, icon: Icon}) => <a className="social-item" href={url} key={name} target={url === "#" ? undefined : "_blank"} rel="noreferrer">
                <span className="social-icon"><Icon size={22}/></span><span className="social-info"><strong>{name}</strong><small>{detail}</small></span><ArrowUpRight className="social-arrow" size={19}/>
              </a>)}
            </div>
          </div>
        </section>

        <section className="contact section" id="contact">
          <div className="contact-box">
            <div className="eyebrow">ЕСТЬ ИДЕЯ ИЛИ ПРЕДЛОЖЕНИЕ?</div>
            <h2>Давай создавать<br/><span>что-то интересное.</span></h2>
            <p>По вопросам сотрудничества и проектов напиши мне в Telegram.</p>
            <a className="button button-primary" href="mailto:info.it404@mail.ru" target="_blank" rel="noreferrer">Связаться <ArrowUpRight size={17}/></a>
            <div className="contact-decoration">404</div>
          </div>
        </section>
      </main>
      <footer className="footer">
        <a className="brand" href="#home"><span className="brand-mark">404</span><span>IT404</span></a>
        <span>© {new Date().getFullYear()} IT404. От программистов для программистов.</span>
        <span className="api-status"><i/> {apiStatus}</span>
      </footer>
    </div>
  );
}

export default App;
