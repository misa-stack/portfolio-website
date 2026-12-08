import React from 'react';
import { FiTerminal, FiRadio, FiMusic, FiGrid, FiLayers, FiTarget, FiArrowRight, FiArrowUpRight, FiMail, FiGithub, FiInstagram } from 'react-icons/fi';
import copy from '../copy.json';
import projects from '../projects.json';
import { Hint } from './Navigation';

const github = 'https://github.com/misa-stack';
const email = 'misamichal.k@gmail.com';
const mail = 'mailto:' + email;
export function Home({ t }) {
  return <section className="home" id="projects">
    <h1 className="pixel">Michal<br/>Krbec<b>.</b></h1>
    <div><p>{t(...copy.index[0])}</p><a className="text-link" href="/works.html#mylang">{t('View my work', 'Moje projekty')} <FiArrowRight/></a></div>
  </section>;
}
const projectIcons = { fbmanager: FiTerminal, chess: FiGrid, komplex: FiLayers, 'iron-duel': FiTarget };

export function Works({ t }) {
  return <div className="works">
    <section id="mylang"><h1 className="eyebrow">{t('What I’m working on', 'Na čem pracuju')}</h1>
      <h2 className="current">mylang</h2>
      <p>{t('I’m building a compiler in Rust for my own programming language. The parser handles operator precedence and parentheses, and I’ve started adding semantic checks.', 'V Rustu píšu překladač pro vlastní programovací jazyk. Parser už zvládá prioritu operátorů a závorky a začal jsem přidávat sémantické kontroly.')}</p>
      <a className="text-link" href={github + '/custom-language'}>{t('View source on GitHub', 'Zdrojový kód na GitHubu')} <FiArrowUpRight/></a>
    </section>
    <section><h2 className="eyebrow">{t('What I’ve worked on', 'Na čem jsem pracoval')}</h2>
      <div className="project-browser" onPointerLeave={event => {
        if (event.pointerType === 'mouse') {
          const open = event.currentTarget.querySelector('details[open]');
          if (open && !open.matches(':focus-within')) open.open = false;
          event.currentTarget.style.removeProperty('min-height');
        }
      }}>
      {projects.map(project => {
        const Icon = projectIcons[project.id];
        return <details className="project" name="past-projects" id={project.id} key={project.id}
          onKeyDown={event => {
            if (event.key === 'Escape') {
              event.currentTarget.open = false;
              event.currentTarget.querySelector('summary').focus();
            }
          }}>
        <summary className="project-row" aria-label={t(...project.name)} onPointerEnter={event => {
          if (event.pointerType !== 'mouse') return;
          const row = event.currentTarget.parentElement;
          const list = row.parentElement;
          if (!list.querySelector('[open]')) list.style.minHeight = list.offsetHeight + 'px';
          row.open = true;
        }}><Icon aria-hidden="true"/><strong>{t(...project.name)}</strong>
          <span>{t(...project.summary)}</span>
        </summary>
        <div className="project-preview">
          <img src={'/assets/' + project.image} alt={t(...project.alt)} loading="lazy"/>
          <div><h3>{t(...project.name)}</h3><p>{t(...project.description)}</p>
            <a className="text-link" href={github + '/' + project.repo}>{t('View source on GitHub', 'Zdrojový kód na GitHubu')} <FiArrowUpRight/></a>
          </div>
        </div>
      </details>;})}
      </div>
    </section>
  </div>;
}
export function About({ t, czech }) {
  return <article className="about">
    <header className="about-intro">
      <h1>{t('I use', 'Používám')} <span className="arch-word">Arc<span className="arch-tail">h,<em>btw.</em></span></span></h1>
      <p className="bio">{t(...copy.about[0]).split('SSPŠ')[0]}<a href="https://ssps.cz/skola/obory/it/">SSPŠ</a>{t(...copy.about[0]).split('SSPŠ')[1]}</p>
    </header>
    <div className="topics">
      <section id="linux"><FiTerminal aria-hidden="true"/><h2>Linux</h2><p>{t(...copy.about[1])}</p></section>
      <section id="fpv"><FiRadio aria-hidden="true"/><h2>FPV</h2><p>{t(...copy.about[2])}</p><a className="text-link" href={'https://ldi.zer0.cz/' + (czech ? 'cs' : 'en') + '/about'}>{t('Visit LDI','Web LDI')} ↗</a></section>
      <section id="outside-code"><FiMusic aria-hidden="true"/><h2>{t('Outside code','Mimo kód')}</h2><p>{t(...copy.about[3])}</p></section>
    </div>
    
  </article>;
}
export function Services({ t }) {
  return <article className="services"><h1 className="sr">{t('Services','Služby')}</h1>
    <section className="service tutoring"><h2>{t('Maths & programming tutoring','Doučování matematiky a programování')}</h2>
      <strong>{t('400 CZK / hour','400 Kč / hodinu')}</strong><p>{t('Online or in Prague · Individual or small-group lessons','Online nebo v Praze · Individuálně i v malé skupině')}</p>
      <p>{t(...copy.pricing[0])}</p><a className="text-link" href={mail}>{t('Ask about tutoring','Napsat o doučování')} <FiArrowUpRight/></a>
    </section>
    <section className="service apps"><h2>{t('Small C++ apps','Menší aplikace v C++')}</h2><strong>{t('Free outline','Návrh zdarma')}</strong>
      <p>{t('We agree on the scope and price before I start coding.', 'Na rozsahu a ceně se domluvíme, než začnu psát kód.')}</p>
      <p>{t(...copy.pricing[1])}</p><a className="text-link" href={mail}>{t('Tell me about your app','Napiš mi o své aplikaci')} <FiArrowUpRight/></a>
    </section></article>;
}
const contacts = [
  [FiMail, 'Email', mail, email], [FiGithub, 'GitHub', github, 'misa-stack'],
  [FiInstagram, 'Instagram', 'https://www.instagram.com/mich.aaa.l/', '@mich.aaa.l'],
];
export function Contact({ t }) {
  return <section className="contact">
    <h1><em>{t('Talk soon,','Brzy na slyšenou,')}</em><span className="pixel">Michal</span></h1>
    <div className="contact-links">{contacts.map(([Icon,name,url,destination]) =>
      <Hint key={name} text={destination} side="top"><a href={url}><Icon aria-hidden="true"/>{name}</a></Hint>)}</div>
  </section>;
}
