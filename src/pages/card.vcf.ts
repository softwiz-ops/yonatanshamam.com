import type { APIRoute } from 'astro';
import { FIRM } from '../data/firm.ts';

/*
 * The "save contact" download behind /card/.
 *
 * An endpoint rather than a file in public/, so every field comes from
 * src/data/firm.ts. A hand-written .vcf would drift the first time a phone
 * number changes, and it would drift silently: nothing builds or renders it,
 * so no check would catch a stale number sitting in a file people have already
 * saved to their phones.
 *
 * vCard 3.0, not 4.0: it is what iOS and Android Contacts both import without
 * complaint.
 *
 * Hebrew is UTF-8 and needs no escaping here, but commas, semicolons and
 * backslashes are delimiters in vCard and MUST be escaped, which is why the
 * values go through esc() rather than being interpolated raw. The office
 * address contains commas.
 */

export const prerender = true;

const esc = (v: string) => v.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,');

/* vCard requires CRLF line endings. A bare \n parses on some clients and
   fails on others, which is the kind of defect that only shows up on the one
   phone you do not own. */
const CRLF = '\r\n';

export const GET: APIRoute = () => {
  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:${esc('שמם')};${esc('יהונתן')};;${esc('עו״ד')};`,
    `FN:${esc(FIRM.name)}`,
    `TITLE:${esc('עורך דין')}`,
    `ORG:${esc(FIRM.firmName)}`,
    `TEL;TYPE=CELL,VOICE:${FIRM.phone.tel}`,
    `EMAIL;TYPE=WORK,INTERNET:${FIRM.email}`,
    `ADR;TYPE=WORK:;;${esc(`${FIRM.address.building}, ${FIRM.address.street}`)};${esc(FIRM.address.city)};;;${esc('ישראל')}`,
    `URL:${FIRM.firmSite}`,
    /* Plain URL lines, with no TYPE parameter. A vCard TYPE value must be an
       ASCII token, so `TYPE=עו״ד יהונתן שמם` is invalid and strict parsers
       reject the line - which is how a contact arrives on someone's phone with
       fields quietly missing. Unlabelled URLs import everywhere. */
    ...FIRM.profiles
      .filter((p) => p.url !== FIRM.firmSite)
      .map((p) => `URL:${p.url}`),
    `NOTE:${esc('עורך דין. שותף בשמם שילה ושות׳, ומנכ״ל SoftWiz.')}`,
    'END:VCARD',
  ];

  return new Response(lines.join(CRLF) + CRLF, {
    headers: {
      'Content-Type': 'text/vcard; charset=utf-8',
      'Content-Disposition': 'attachment; filename="yonatan-shamam.vcf"',
    },
  });
};
