import fs from 'node:fs';
import { escapeHtml as e, configuredOrigin, orderDogNavigation } from '../../../shared/utilities/public-content.mjs';
import { property, navigation, publicProperties, route, base, dogs, dogRoute } from './content.mjs';
import { paw, arrow } from '../components/editorial.mjs';

const shell = fs.readFileSync('apps/house-of-boxer/index.html', 'utf8');
const origin = configuredOrigin();

function navItems(items, current) {
  return items.filter(i => i.href && i.status === 'implemented').map(i => {
    const children = orderDogNavigation((i.children || []).filter(c => c.href && c.status === 'implemented'), dogs, dogRoute);
    return `<div class="nav-group"><a href="${e(i.href)}"${i.href === current ? ' aria-current="page"' : ''}>${e(i.label)}</a>${children.length ? `<details><summary aria-label="More in ${e(i.label)}"><span aria-hidden="true">⌄</span></summary><div class="nav-dropdown">${children.map(c => `<a href="${e(c.href)}"${c.href === current ? ' aria-current="page"' : ''}>${e(c.label)}</a>`).join('')}</div></details>` : ''}</div>`;
  }).join('');
}

export function layout({ title, description, content, suffix = '', article = false }) {
  const current = route(suffix);
  const ecosystem = publicProperties.filter(p => p.id !== property.id);
  const primary = navigation.primaryAction;
  const headerCta = primary?.href && primary.status === 'implemented'
    ? `<a class="button button--yellow header-cta" href="${e(primary.href)}">${e(primary.label)} ${arrow}</a>`
    : '';
  const header = `<header class="site-header"><a class="brand" href="${base}" aria-label="The House of Boxer home">${paw}<span><strong>HOUSE OF BOXER<span class="brand-period">.</span></strong></span></a><nav id="primary-nav" aria-label="Primary navigation">${navItems(navigation.items, current)}</nav><div class="header-tools"><button type="button" class="search-toggle" data-open-search aria-label="Search the archive"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="6.5"/><path d="m15 15 6 6"/></svg></button>${headerCta}<button type="button" id="menu-toggle" aria-expanded="false" aria-controls="primary-nav" aria-label="Toggle navigation"><span></span><span></span></button></div></header>`;
  const footer = `<footer class="site-footer"><div class="footer-top"><a class="footer-wordmark" href="${base}">THE HOUSE<br>OF BOXER<span>.</span></a><p>${e(property.tagline)}</p><div class="footer-links"><a href="${route('about/')}">About the House ${arrow}</a><a href="${route('legacy/')}">Family legacy ${arrow}</a><details class="ecosystem"><summary>In Good Paws / Explore</summary><div>${ecosystem.map(p => `<a href="${e(p.route)}">${e(p.name)} ${arrow}</a>`).join('')}</div></details></div></div><div class="footer-bottom"><span>A life shared with good dogs.</span><span>Family photographs · Illustrative hero</span><a href="#main">Back to top ↑</a></div></footer>`;
  const canonical = origin ? `<link rel="canonical" href="${e(new URL(current, origin).href)}"><meta property="og:url" content="${e(new URL(current, origin).href)}">` : '';
  const values = { title: e(title), description: e(description), ogType: article ? 'article' : 'website', canonical, header, content, footer };
  return shell.replace(/\{\{(\w+)\}\}/g, (_, key) => values[key] || '');
}

export const breadcrumbs = (label, parent = null) => `<nav class="breadcrumbs" aria-label="Breadcrumb"><a href="${base}">The House</a><span aria-hidden="true">/</span>${parent ? `<a href="${e(parent.href)}">${e(parent.label)}</a><span aria-hidden="true">/</span>` : ''}<span aria-current="page">${e(label)}</span></nav>`;

export const pageIntro = (eyebrow, title, description, extra = '') => `<section class="page-intro"><div><p class="eyebrow">${e(eyebrow)}</p><h1>${title}</h1><p class="intro-deck">${e(description)}</p>${extra}</div><span class="intro-star" aria-hidden="true">✳</span></section>`;
