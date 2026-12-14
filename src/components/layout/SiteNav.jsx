'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {routes} from '@/config/routes.mjs';
export function SiteNav(){const current=usePathname();return <nav aria-label="Main navigation"><a className="skip" href="#main">Skip to content</a>{routes.map(r=><Link key={r.href} href={r.href} aria-current={current===r.href?'page':undefined}>{r.label}</Link>)}</nav>;}
