<script setup lang="ts">
const siteName = 'Tejo Prabowo';
const defaultTitle = siteName;
const defaultDescription = 'Fullstack Developer — Vue/Nuxt + Node.js. Building high-performance web apps with clean code, solid DX, and humane UX.';
const avatarOg = 'https://api.dicebear.com/7.x/bottts/svg?seed=Tejo%20Prabowo&backgroundType=gradientLinear&backgroundColor=6d28d9,c026d3&size=512';

const url = useRequestURL();
const origin = `${url.protocol}//${url.host}`;
const canonical = `${origin}${url.pathname}${url.search}`.replace(/[#?]$/,'');

useHead({
  titleTemplate: (titleChunk?: string) => (titleChunk ? `${titleChunk} · ${siteName}` : defaultTitle),
  meta: [
    { name: 'description', content: defaultDescription },
    { name: 'viewport', content: 'width=device-width, initial-scale=1' },
    { name: 'theme-color', content: '#0a0a0a', media: '(prefers-color-scheme: dark)' },
    { name: 'theme-color', content: '#ffffff', media: '(prefers-color-scheme: light)' },
    // Open Graph
    { property: 'og:title', content: defaultTitle },
    { property: 'og:description', content: defaultDescription },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: canonical },
    { property: 'og:site_name', content: siteName },
    { property: 'og:image', content: avatarOg },
    // Twitter
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: defaultTitle },
    { name: 'twitter:description', content: defaultDescription },
    { name: 'twitter:image', content: avatarOg },
  ],
  link: [
    { rel: 'canonical', href: canonical },
    { rel: 'preconnect', href: 'https://api.dicebear.com', crossorigin: '' },
    { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
    { rel: 'manifest', href: '/site.webmanifest' },
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: 'Tejo Prabowo',
        url: origin,
        image: avatarOg,
        jobTitle: 'Fullstack Developer',
        sameAs: [
          'https://github.com/tejop1997',
          'https://www.linkedin.com/in/tejop1997'
        ]
      })
    },
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: siteName,
        url: origin,
        potentialAction: {
          '@type': 'SearchAction',
          target: `${origin}/?q={search_term_string}`,
          'query-input': 'required name=search_term_string'
        }
      })
    }
  ]
});
</script>

<template>
  <div>
    <NuxtRouteAnnouncer />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>
