<script setup lang="ts"></script>

<template>
  <main class="space-y-0">
    <!-- Basic -->
    <div class="space-y-3">
      <UiCoreButton size="md" variant="solid" color="primary"
        >Primary Action</UiCoreButton
      >
    </div>

    <!-- Sizes -->
    <div class="flex flex-wrap gap-3 items-center">
      <UiCoreButton size="sm" :variant="'solid'" color="primary"
        >Sm</UiCoreButton
      >
      <UiCoreButton size="md" :variant="'solid'" color="primary"
        >Md</UiCoreButton
      >
      <UiCoreButton size="lg" :variant="'solid'" color="primary"
        >Lg</UiCoreButton
      >
    </div>

    <!-- Variants & Colors -->
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
      <UiCoreButton size="md" variant="solid" color="primary"
        >Solid / Primary</UiCoreButton
      >
      <UiCoreButton size="md" variant="soft" color="secondary"
        >Soft / Secondary</UiCoreButton
      >
      <UiCoreButton size="md" variant="ghost" color="danger"
        >Ghost / Danger</UiCoreButton
      >
    </div>

    <!-- States -->
    <div class="flex flex-wrap gap-3 items-center">
      <UiCoreButton size="md" variant="solid" color="primary" disabled
        >Disabled</UiCoreButton
      >
      <UiCoreButton size="md" variant="outline" color="primary" block
        >Block (full width)</UiCoreButton
      >
    </div>
  </main>
</template>
