import {brand} from '@/lib/config/brand';
export default function DirectContact(){const c=brand.contact;return <div className="direct-contact"><h3>Prefer to talk directly?</h3><p>Speak with {c.name} about a partnership.</p><a href={`mailto:${c.email}`}>{c.email}</a><a href={c.phoneHref}>{c.phone}</a><a href={c.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a></div>}
