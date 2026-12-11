'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import Icon from './Icon';

const fmt = (iso) => new Date(`${iso}T12:00:00Z`).toLocaleDateString('es-ES', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

/**
 * Blog listing with category filter (synced to ?category=) and title search.
 * @param {{ posts: {slug,title,description,category,date,readMinutes,image}[] }} props
 */
export default function BlogList({ posts }) {
  const cats = useMemo(() => ['Todos', ...Array.from(new Set(posts.map((p) => p.category)))], [posts]);
  const [cat, setCat] = useState('Todos');
  const [q, setQ] = useState('');

  useEffect(() => {
    const c = new URLSearchParams(window.location.search).get('category');
    const match = cats.find((x) => x.toLowerCase() === (c || '').toLowerCase());
    if (match) setCat(match);
  }, [cats]);

  const choose = (c) => {
    setCat(c);
    const url = new URL(window.location.href);
    if (c === 'Todos') url.searchParams.delete('category');
    else url.searchParams.set('category', c.toLowerCase());
    window.history.replaceState(null, '', url);
  };

  const shown = posts.filter((p) => (cat === 'Todos' || p.category === cat) && (`${p.title} ${p.description}`.toLowerCase().includes(q.trim().toLowerCase())));
  const [featured, ...rest] = shown;

  return (
    <div className="blog-list">
      <div className="blog-list__bar">
        <div className="chip-row" role="group" aria-label="Filtrar artículos por categoría">
          {cats.map((c) => (
            <button key={c} type="button" className={`chip${cat === c ? ' chip--active' : ''}`} aria-pressed={cat === c} onClick={() => choose(c)}>
              {c} <span className="chip__count">{c === 'Todos' ? posts.length : posts.filter((p) => p.category === c).length}</span>
            </button>
          ))}
        </div>
        <div className="blog-list__search">
          <Icon name="search" />
          <label htmlFor="blog-q" className="sr-only">Buscar artículos</label>
          <input id="blog-q" type="search" placeholder="Buscar artículos" value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
      </div>
      <p className="sr-only" aria-live="polite">{shown.length} {shown.length === 1 ? 'artículo mostrado' : 'artículos mostrados'}</p>

      {!shown.length && <p className="muted">Aún no hay coincidencias. Prueba con otra palabra o categoría.</p>}

      {shown.map((p, i) => (
        <article key={p.slug} className={i % 2 ? "post-feature post-feature--flip" : "post-feature"}>
          <Link href={"/blog/" + p.slug + "/"} className="post-feature__media" tabIndex={-1} aria-hidden="true">
            <Image src={p.image} alt="" width={1200} height={800} sizes="(max-width: 900px) 100vw, 600px" priority={i === 0} />
          </Link>
          <div className="post-feature__body">
            <div className="post-meta">
              {i === 0 && <span className="tag tag--warm">Último</span>}
              <span className="tag">{p.category}</span>
              <time dateTime={p.date}>{fmt(p.date)}</time>
              <span aria-hidden="true">·</span>
              <span>{p.readMinutes} min de lectura</span>
            </div>
            <h2><Link href={"/blog/" + p.slug + "/"}>{p.title}</Link></h2>
            <p>{p.description}</p>
            <Link href={"/blog/" + p.slug + "/"} className="btn btn--secondary">Leer la guía <Icon name="arrow" /><span className="sr-only">: {p.title}</span></Link>
          </div>
        </article>
      ))}

    </div>
  );
}
