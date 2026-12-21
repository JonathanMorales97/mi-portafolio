'use server';

import { Resend } from 'resend';

export type ContactState = {
  ok: boolean;
  message: string;
};

function valorNegocio(valor: string) {
  return valor || 'No especificado';
}

export async function enviarContacto(
  prevState: ContactState,
  formData: FormData
): Promise<ContactState> {
  const nombre = String(formData.get('nombre') ?? '').trim();
  const negocio = String(formData.get('negocio') ?? '').trim();
  const correo = String(formData.get('correo') ?? '').trim();
  const servicio = String(formData.get('servicio') ?? '').trim();
  const mensaje = String(formData.get('mensaje') ?? '').trim();

  // Honeypot: los bots llenan este campo oculto; una persona no.
  if (formData.get('empresa')) {
    return { ok: true, message: '¡Listo! Te respondo pronto.' };
  }

  if (!nombre || !correo || !mensaje || !correo.includes('@')) {
    return {
      ok: false,
      message: 'Completa nombre, correo y mensaje.',
    };
  }

  if (mensaje.length > 1000) {
    return {
      ok: false,
      message: 'El mensaje es demasiado largo (máx. 1000 caracteres).',
    };
  }

  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    return {
      ok: false,
      message: 'Falta configurar RESEND_API_KEY.',
    };
  }

  const to = process.env.CONTACT_TO_EMAIL || 'jona_emt@hotmail.com';
  const resend = new Resend(apiKey);

  const { error } = await resend.emails.send({
    from: 'Portafolio <onboarding@resend.dev>',
    to,
    replyTo: correo,
    subject: `Nuevo contacto: ${nombre}`,
    text: [
      `Nombre: ${nombre}`,
      `Negocio: ${valorNegocio(negocio)}`,
      `Correo: ${correo}`,
      `Servicio: ${servicio || 'No especificado'}`,
      '',
      'Mensaje:',
      mensaje,
    ].join('\n'),
  });

  if (error) {
    return {
      ok: false,
      message: 'No se pudo enviar. Escríbeme por WhatsApp.',
    };
  }

  return { ok: true, message: '¡Listo! Te respondo pronto.' };
}