'use client';

import { useActionState } from 'react';
import { enviarContacto, type ContactState } from '@/app/actions';

const initialState: ContactState = { ok: false, message: '' };

export default function FormularioContacto() {
  const [state, action, pending] = useActionState(enviarContacto, initialState);

  return (
    <form action={action} className="contact-form">
      <div className="form-row">
        <label>
          Nombre
          <input name="nombre" type="text" required placeholder="Tu nombre" />
        </label>

        <label>
          Negocio
          <input name="negocio" type="text" placeholder="Nombre de tu negocio" />
        </label>
      </div>

      <div className="form-row">
        <label>
          Correo
          <input name="correo" type="email" required placeholder="tu@correo.com" />
        </label>

        <label>
          Servicio
          <select name="servicio" defaultValue="">
            <option value="" disabled>Elige un servicio</option>
            <option value="CRM">CRM</option>
            <option value="ERP">ERP</option>
            <option value="Página web">Página web</option>
            <option value="App full stack">App full stack</option>
            <option value="Digitalización">Digitalización</option>
          </select>
        </label>
      </div>

      <label>
        Mensaje
        <textarea
          name="mensaje"
          rows={5}
          required
          placeholder="Cuéntame qué necesitas..."
        />
      </label>

      {/* Honeypot: oculto con CSS, los bots lo llenan */}
      <div className="honeypot" aria-hidden="true">
        <input name="empresa" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <button className="button button-primary" type="submit" disabled={pending}>
        {pending ? 'Enviando…' : 'Enviar mensaje'}
      </button>

      {state.message && (
        <p className={state.ok ? 'form-ok' : 'form-error'}>
          {state.message}
        </p>
      )}
    </form>
  );
}