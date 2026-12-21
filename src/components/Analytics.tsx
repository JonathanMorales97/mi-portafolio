'use client';

import Link from "next/link";
import { sendGAEvent } from "@next/third-parties/google";
import type { ReactNode } from "react";
import { WHATSAPP_URL } from "@/lib/contacto";

export function WhatsappLink({
  children,
  className,
  origin,
}: {
  children: ReactNode;
  className?: string;
  origin: string;
}) {
  return (
    <a
      className={className}
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => sendGAEvent("event", "click_whatsapp", { origin })}
    >
      {children}
    </a>
  );
}

export function BlogCardLink({
  children,
  className,
  href,
  titulo,
}: {
  children: ReactNode;
  className?: string;
  href: string;
  titulo: string;
}) {
  return (
    <Link
      className={className}
      href={href}
      onClick={() => sendGAEvent("event", "blog_open", { titulo })}
    >
      {children}
    </Link>
  );
}