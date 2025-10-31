import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  css: [
    "~/assets/css/main.css",
    // "~/assets/css/theme.css",
    // "~/assets/css/utilities/button.css",
    // "~/assets/css/utilities/input.css",
    // "~/assets/css/utilities/form-field.css",
  ],

  imports: {
    dirs: ["~/composables/**"],
  },

  vite: {
    plugins: [tailwindcss()],
  },

  modules: [
    "@pinia/nuxt",
    "pinia-plugin-persistedstate",
    "@nuxt/icon",
    "@nuxt/image",
  ],
});
