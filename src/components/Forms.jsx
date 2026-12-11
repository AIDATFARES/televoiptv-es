'use client';

import Link from 'next/link';
import { useId, useState } from 'react';
import Icon from './Icon';
import { supportedDevices } from '@/data/devices';
import { whatsappUrl } from '@/lib/whatsapp';

const regions = ['España', 'Portugal', 'Francia', 'Italia', 'Alemania', 'Reino Unido', 'Irlanda', 'Países Bajos', 'Bélgica', 'Suiza', 'Austria', 'Suecia', 'Noruega', 'Dinamarca', 'Finlandia', 'Polonia', 'Otro país europeo', 'Otro lugar'];
const players = ['Aún no lo sé, recomendadme uno', 'IPTV Smarters Pro', 'TiviMate', 'IBO Player', 'XCIPTV', 'Smart IPTV', 'GSE Smart IPTV', 'VLC (lista M3U)', 'Caja MAG (portal)', 'Otro'];
const loginTypes = [
  { id: 'xtream', label: 'Xtream Codes', sub: 'Servidor, usuario y contraseña' },
  { id: 'm3u', label: 'Enlace M3U', sub: 'Un enlace que aceptan casi todas las apps' },
  { id: 'mag', label: 'Portal MAG', sub: 'Solo para cajas MAG' },
  { id: 'unsure', label: 'No lo sé', sub: 'Elegimos el adecuado por ti' },
];

function openWhatsApp(lines) {
  const msg = lines.filter((l) => l !== null && l !== undefined).join('\n');
  window.open(whatsappUrl(msg), '_blank', 'noopener,noreferrer');
}

function Field({ id, label, required, error, hint, children }) {
  return (
    <div className="field">
      <label htmlFor={id}>
        {label} {required ? <span className="req" aria-hidden="true">*</span> : <span className="field__opt">(opcional)</span>}
      </label>
      {children}
      {hint && !error && <span className="field__hint" id={`${id}-hint`}>{hint}</span>}
      {error && <span className="field__error" id={`${id}-err`}>{error}</span>}
    </div>
  );
}

/** Free-trial request. Validates, then opens WhatsApp with every answer filled in. */
export function TrialForm() {
  const id = useId();
  const devices = supportedDevices();
  const [v, setV] = useState({ name: '', region: '', device: '', player: players[0], login: 'unsure', note: '' });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const set = (k) => (e) => setV((s) => ({ ...s, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const errs = {};
    if (v.name.trim().length < 2) errs.name = 'Escribe tu nombre de pila.';
    if (!v.region) errs.region = 'Selecciona el país desde el que ves la tele.';
    if (!v.device) errs.device = 'Selecciona tu dispositivo principal.';
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) { document.getElementById(`${id}-${first}`)?.focus(); return; }
    openWhatsApp([
      'Hola Televo IPTV, quiero una prueba gratis, por favor.',
      '',
      `Nombre: ${v.name.trim()}`,
      `Veo desde: ${v.region}`,
      `Dispositivo principal: ${v.device}`,
      `App de reproductor: ${v.player}`,
      `Tipo de acceso preferido: ${loginTypes.find((l) => l.id === v.login)?.label}`,
      v.note.trim() ? `Canales que quiero probar: ${v.note.trim()}` : null,
    ]);
    setSent(true);
  };

  const err = (k) => (errors[k] ? { 'aria-invalid': true, 'aria-describedby': `${id}-${k}-err` } : {});

  return (
    <form className="card form-card" onSubmit={submit} noValidate>
      <h2 className="form-card__title">Pide tu prueba gratis</h2>
      <p className="form__note">Los campos con <span className="req">*</span> son obligatorios. Al enviar se abre WhatsApp con tus respuestas ya escritas; esta web no guarda nada.</p>
      <div className="form">
        <div className="form-row">
          <Field id={`${id}-name`} label="Nombre de pila" required error={errors.name}>
            <input id={`${id}-name`} autoComplete="given-name" value={v.name} onChange={set('name')} {...err('name')} />
          </Field>
          <Field id={`${id}-region`} label="País desde el que ves" required error={errors.region}>
            <select id={`${id}-region`} value={v.region} onChange={set('region')} {...err('region')}>
              <option value="">Selecciona un país</option>
              {regions.map((r) => <option key={r}>{r}</option>)}
            </select>
          </Field>
        </div>
        <div className="form-row">
          <Field id={`${id}-device`} label="Dispositivo principal" required error={errors.device}>
            <select id={`${id}-device`} value={v.device} onChange={set('device')} {...err('device')}>
              <option value="">Selecciona un dispositivo</option>
              {devices.map((d) => <option key={d.slug}>{d.name}</option>)}
              <option>Otro dispositivo</option>
            </select>
          </Field>
          <Field id={`${id}-player`} label="App de reproductor (si ya tienes una)" hint="¿Aún no tienes ninguna? Deja la primera opción y te sugerimos una.">
            <select id={`${id}-player`} value={v.player} onChange={set('player')} aria-describedby={`${id}-player-hint`}>
              {players.map((p) => <option key={p}>{p}</option>)}
            </select>
          </Field>
        </div>
        <fieldset className="field">
          <legend>Tipo de acceso que prefieres</legend>
          <div className="option-grid">
            {loginTypes.map((l) => (
              <label key={l.id} className="option">
                <input type="radio" name={`${id}-login`} value={l.id} checked={v.login === l.id} onChange={set('login')} />
                <span className="option__title">{l.label}</span>
                <span className="option__sub">{l.sub}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <Field id={`${id}-note`} label="Canales, ligas o programas que quieres probar">
          <textarea id={`${id}-note`} value={v.note} onChange={set('note')} maxLength={400} placeholder="p. ej. LaLiga, noticias, dibujos animados" />
        </Field>
        <button type="submit" className="btn btn--wa btn--lg btn--block">
          <Icon name="whatsapp" /> Enviar solicitud de prueba
        </button>
        <p className="form__note" aria-live="polite">
          {sent ? 'Tu solicitud está lista en WhatsApp. Pulsa enviar y te respondemos con el acceso de prueba.' : <>Al enviar aceptas las <Link href="/terms-of-service/">condiciones</Link> y la <Link href="/privacy-policy/">política de privacidad</Link>.</>}
        </p>
      </div>
    </form>
  );
}

const topics = ['Elegir un plan', 'Prueba gratis', 'Instalar en un dispositivo', 'Reproducción o cortes', 'Renovación o pantalla extra', 'Programa de revendedores', 'Otra consulta'];

/** Contact form → prefilled WhatsApp message. */
export function ContactForm() {
  const id = useId();
  const [v, setV] = useState({ name: '', topic: '', device: '', message: '' });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const set = (k) => (e) => setV((s) => ({ ...s, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const errs = {};
    if (v.name.trim().length < 2) errs.name = 'Escribe tu nombre.';
    if (!v.topic) errs.topic = 'Selecciona un tema.';
    if (v.message.trim().length < 10) errs.message = 'Escribe una frase corta (al menos 10 caracteres).';
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) { document.getElementById(`${id}-${first}`)?.focus(); return; }
    openWhatsApp([
      `Hola Televo IPTV, me llamo ${v.name.trim()}.`,
      `Tema: ${v.topic}`,
      v.device.trim() ? `Dispositivo: ${v.device.trim()}` : null,
      '',
      v.message.trim(),
    ]);
    setSent(true);
  };
  const err = (k) => (errors[k] ? { 'aria-invalid': true, 'aria-describedby': `${id}-${k}-err` } : {});

  return (
    <form className="card form-card" onSubmit={submit} noValidate>
      <h2 className="form-card__title">Escribe al equipo de Televo IPTV</h2>
      <div className="form">
        <div className="form-row">
          <Field id={`${id}-name`} label="Tu nombre" required error={errors.name}>
            <input id={`${id}-name`} autoComplete="name" value={v.name} onChange={set('name')} {...err('name')} />
          </Field>
          <Field id={`${id}-topic`} label="Tema" required error={errors.topic}>
            <select id={`${id}-topic`} value={v.topic} onChange={set('topic')} {...err('topic')}>
              <option value="">Selecciona un tema</option>
              {topics.map((t) => <option key={t}>{t}</option>)}
            </select>
          </Field>
        </div>
        <Field id={`${id}-device`} label="Dispositivo y app">
          <input id={`${id}-device`} value={v.device} onChange={set('device')} placeholder="p. ej. Fire TV Stick 4K con TiviMate" />
        </Field>
        <Field id={`${id}-message`} label="Mensaje" required error={errors.message}>
          <textarea id={`${id}-message`} value={v.message} onChange={set('message')} maxLength={800} {...err('message')} />
        </Field>
        <button type="submit" className="btn btn--wa btn--lg btn--block">
          <Icon name="whatsapp" /> Enviar por WhatsApp
        </button>
        <p className="form__note" aria-live="polite">
          {sent ? 'Tu mensaje está listo en WhatsApp. Pulsa enviar para llegar al equipo.' : 'Al enviar se abre WhatsApp con tu mensaje ya escrito. Esta web no guarda nada.'}
        </p>
      </div>
    </form>
  );
}
