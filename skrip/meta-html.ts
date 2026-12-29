import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Plugin } from 'vite';
import { META, type MetaHalaman } from '../src/desain/data/meta';

/**
 * WhatsApp, Instagram, dan X membaca HTML tanpa menjalankan JavaScript, dan butuh alamat gambar yang lengkap.
 * Di Vercel domainnya terisi sendiri. Untuk domain lain, isi SITE_URL saat build.
 */
const domain = process.env.SITE_URL ?? process.env.VERCEL_PROJECT_PRODUCTION_URL ?? '';
const SITUS = domain && !/^https?:/.test(domain) ? `https://${domain}` : domain.replace(/\/$/, '');

const aman = (teks: string) => teks.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function tag({ alamat, judul, ringkasan, gambar, alt }: MetaHalaman): string {
  const og: [string, string][] = [
    ['og:type', 'website'],
    ['og:site_name', 'NomadScholar'],
    ['og:locale', 'id_ID'],
    ['og:locale:alternate', 'en_US'],
    ['og:title', judul],
    ['og:description', ringkasan],
    ['og:image', SITUS + gambar],
    ['og:image:type', 'image/jpeg'],
    ['og:image:width', '1200'],
    ['og:image:height', '630'],
    ['og:image:alt', alt],
  ];
  if (SITUS) og.push(['og:url', SITUS + alamat]);
  const twitter: [string, string][] = [
    ['twitter:card', 'summary_large_image'],
    ['twitter:title', judul],
    ['twitter:description', ringkasan],
    ['twitter:image', SITUS + gambar],
    ['twitter:image:alt', alt],
  ];
  return [
    `<title>${aman(judul)}</title>`,
    `<meta name="description" content="${aman(ringkasan)}" />`,
    ...(SITUS ? [`<link rel="canonical" href="${SITUS}${alamat}" />`] : []),
    ...og.map(([nama, isi]) => `<meta property="${nama}" content="${aman(isi)}" />`),
    ...twitter.map(([nama, isi]) => `<meta name="${nama}" content="${aman(isi)}" />`),
  ].join('\n    ');
}

const TANDA = '<!-- META -->';

/** Mengisi tanda META di index.html, dan saat build membuat satu HTML untuk tiap halaman yang bisa dibagikan. */
export function metaHtml(): Plugin {
  let hasil = 'dist';
  let polos = '';
  return {
    name: 'meta-html',
    configResolved(config) {
      hasil = join(config.root, config.build.outDir);
      if (config.command === 'build' && !SITUS) {
        config.logger.warn('SITE_URL kosong: gambar share memakai alamat relatif dan tidak akan muncul di WhatsApp.');
      }
    },
    transformIndexHtml(html, ctx) {
      if (!html.includes(TANDA)) throw new Error(`Tanda ${TANDA} hilang dari index.html`);
      return ctx.bundle ? html : html.replace(TANDA, tag(META[0]));
    },
    writeBundle() {
      polos = readFileSync(join(hasil, 'index.html'), 'utf8');
      for (const meta of META) {
        const folder = join(hasil, meta.alamat);
        mkdirSync(folder, { recursive: true });
        writeFileSync(join(folder, 'index.html'), polos.replace(TANDA, tag(meta)));
      }
    },
  };
}
