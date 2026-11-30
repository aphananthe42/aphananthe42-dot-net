import { defineConfig, fontProviders } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import sitemap from "@astrojs/sitemap";
import rlc from 'remark-link-card'
import rehypeRaw from 'rehype-raw'
import rehypeExternalLinks from 'rehype-external-links'
import tailwindcss from '@tailwindcss/vite';

// Web fonts cover Latin only; Japanese glyphs come from the visitor's system.
const japaneseFallbacks = [
  "Hiragino Sans",
  "Noto Sans JP",
  "Noto Sans CJK JP",
  "BIZ UDPGothic",
  "Meiryo",
  "sans-serif",
];

export default defineConfig({
  site: "https://aphananthe42.net",
  redirects: {
    "/ja/": "/",
  },
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
  markdown: {
    processor: unified({
      remarkPlugins: [
        [
          rlc,
          { shortenUrl: true },
        ],
      ],
      rehypePlugins: [
        rehypeRaw,
        [
          rehypeExternalLinks,
          { target: '_blank' },
        ],
      ],
    }),
  },
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: "Bricolage Grotesque",
      cssVariable: "--font-bricolage",
      weights: [700],
      styles: ["normal"],
      subsets: ["latin"],
      fallbacks: japaneseFallbacks,
    },
    {
      provider: fontProviders.fontsource(),
      name: "Roboto",
      cssVariable: "--font-roboto",
      weights: [400, 700],
      styles: ["normal"],
      subsets: ["latin"],
      fallbacks: japaneseFallbacks,
    },
  ],
});
