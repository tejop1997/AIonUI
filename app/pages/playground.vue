<script setup lang="ts">
const ids = reactive({
  username: "username-input",
});

const state = reactive({
  username: "",
  sizeSm: "",
  sizeMd: "",
  sizeLg: "",
  v1: "",
  v2: "",
  v3: "",
  disabled: "Cannot edit",
  readonly: "Read me",
  error: "",
  search: "",
  amount: 0 as number | null,
});

const size = ref<"sm" | "md" | "lg">("md");
const variant = ref<"solid" | "soft" | "outline" | "ghost" | "plain">(
  "outline"
);
const color = ref<"primary" | "secondary" | "danger" | "neutral">("primary");
const btnBlock = ref(false);
const btnDisabled = ref(false);

// Map global controls to UiCoreInput-supported values
const inputVariant = computed<"solid" | "soft" | "outline" | "ghost">(
  () => (variant.value === "plain" ? "outline" : variant.value)
);
const inputColor = computed<"primary" | "secondary" | "danger">(() =>
  color.value === "neutral" ? "primary" : color.value
);
</script>

<template>
  <div class="px-6 py-8 max-w-3xl mx-auto space-y-10">
    <h1 class="text-2xl font-semibold">UI Playground</h1>

    <!-- Buttons -->
    <section class="space-y-4">
      <h2 class="text-lg font-medium">Buttons</h2>

      <!-- Basic -->
      <div class="space-y-3">
        <UiCoreButton
          :size="size"
          :variant="variant"
          :color="color"
          :block="btnBlock"
          :disabled="btnDisabled"
        >
          Primary Action
        </UiCoreButton>
      </div>

      <!-- Sizes -->
      <div class="flex flex-wrap gap-3 items-center">
        <UiCoreButton size="sm" variant="solid" :color="color">Sm</UiCoreButton>
        <UiCoreButton size="md" variant="solid" :color="color">Md</UiCoreButton>
        <UiCoreButton size="lg" variant="solid" :color="color">Lg</UiCoreButton>
      </div>

      <!-- Variants & Colors -->
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <UiCoreButton size="md" variant="solid" color="primary">
          Solid / Primary
        </UiCoreButton>
        <UiCoreButton size="md" variant="soft" color="secondary">
          Soft / Secondary
        </UiCoreButton>
        <UiCoreButton size="md" variant="ghost" color="danger">
          Ghost / Danger
        </UiCoreButton>
        <UiCoreButton size="md" variant="plain" color="neutral">
          Plain / Neutral
        </UiCoreButton>
      </div>

      <!-- States -->
      <div class="flex flex-wrap gap-3 items-center">
        <UiCoreButton size="md" variant="solid" :color="color" disabled>
          Disabled
        </UiCoreButton>
        <UiCoreButton size="md" variant="outline" :color="color" block>
          Block (full width)
        </UiCoreButton>
      </div>
    </section>

    <!-- Basic -->
    <section class="space-y-4">
      <h2 class="text-lg font-medium">Basic</h2>
      <UiPatternsFormField
        label="Username"
        helper="Your public handle"
        :id="ids.username"
        :size="size"
      >
        <template #default="sp">
          <UiCoreInput
            v-model="state.username"
            :id="sp.id"
            placeholder="johndoe"
            type="text"
            :size="size"
            :variant="inputVariant"
            :color="inputColor"
            :invalid="sp.invalid"
            :aria-describedby="sp.describedBy"
          >
            <template #leading>
              <svg
                class="size-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M20 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M4 21v-2a4 4 0 0 1 3-3.87" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </template>
          </UiCoreInput>
        </template>
      </UiPatternsFormField>
    </section>

    <!-- Sizes -->
    <section class="space-y-4">
      <h2 class="text-lg font-medium">Sizes</h2>
      <div class="grid gap-4">
        <UiPatternsFormField label="Small" size="sm">
          <template #default="sp">
            <UiCoreInput
              v-model="state.sizeSm"
              :id="sp.id"
              placeholder="Small"
              type="text"
              size="sm"
              :variant="inputVariant"
              :color="inputColor"
              :aria-describedby="sp.describedBy"
            />
          </template>
        </UiPatternsFormField>

        <UiPatternsFormField label="Medium" size="md">
          <template #default="sp">
            <UiCoreInput
              v-model="state.sizeMd"
              :id="sp.id"
              placeholder="Medium"
              type="text"
              size="md"
              :variant="inputVariant"
              :color="inputColor"
              :aria-describedby="sp.describedBy"
            />
          </template>
        </UiPatternsFormField>

        <UiPatternsFormField label="Large" size="lg">
          <template #default="sp">
            <UiCoreInput
              v-model="state.sizeLg"
              :id="sp.id"
              placeholder="Large"
              type="text"
              size="lg"
              :variant="inputVariant"
              :color="inputColor"
              :aria-describedby="sp.describedBy"
            />
          </template>
        </UiPatternsFormField>
      </div>
    </section>

    <!-- Variants & Colors -->
    <section class="space-y-4">
      <h2 class="text-lg font-medium">Variants & Colors</h2>
      <div class="grid gap-4">
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <UiPatternsFormField label="Outline / Primary">
            <template #default="sp">
              <UiCoreInput
                v-model="state.v1"
                :id="sp.id"
                placeholder="Outline Primary"
                type="text"
                size="md"
                variant="outline"
                color="primary"
                :aria-describedby="sp.describedBy"
              />
            </template>
          </UiPatternsFormField>

          <UiPatternsFormField label="Soft / Secondary">
            <template #default="sp">
              <UiCoreInput
                v-model="state.v2"
                :id="sp.id"
                placeholder="Soft Secondary"
                type="text"
                size="md"
                variant="soft"
                color="secondary"
                :aria-describedby="sp.describedBy"
              />
            </template>
          </UiPatternsFormField>

          <UiPatternsFormField label="Ghost / Danger">
            <template #default="sp">
              <UiCoreInput
                v-model="state.v3"
                :id="sp.id"
                placeholder="Ghost Danger"
                type="text"
                size="md"
                variant="ghost"
                color="danger"
                :aria-describedby="sp.describedBy"
              />
            </template>
          </UiPatternsFormField>

          <UiPatternsFormField label="Outline / Neutral">
            <template #default="sp">
              <UiCoreInput
                v-model="state.v3"
                :id="sp.id"
                placeholder="Outline Neutral"
                type="text"
                size="md"
                variant="outline"
                color="secondary"
                :aria-describedby="sp.describedBy"
              />
            </template>
          </UiPatternsFormField>
        </div>
      </div>
    </section>

    <!-- States -->
    <section class="space-y-4">
      <h2 class="text-lg font-medium">States</h2>
      <div class="grid gap-4">
        <UiPatternsFormField label="Disabled">
          <template #default="sp">
            <UiCoreInput
              v-model="state.disabled"
              :id="sp.id"
              placeholder="Disabled"
              type="text"
              size="md"
              :variant="inputVariant"
              :color="inputColor"
              disabled
              :aria-describedby="sp.describedBy"
            />
          </template>
        </UiPatternsFormField>

        <UiPatternsFormField
          label="Read-only"
          helper="You cannot edit this value"
        >
          <template #default="sp">
            <UiCoreInput
              v-model="state.readonly"
              :id="sp.id"
              placeholder="Read only"
              type="text"
              size="md"
              :variant="inputVariant"
              :color="inputColor"
              readonly
              :aria-describedby="sp.describedBy"
            />
          </template>
        </UiPatternsFormField>

        <UiPatternsFormField
          label="With error"
          :error="'This field has an error'"
          :invalid="true"
        >
          <template #default="sp">
            <UiCoreInput
              v-model="state.error"
              :id="sp.id"
              placeholder="Invalid"
              type="text"
              size="md"
              :variant="inputVariant"
              color="danger"
              :invalid="true"
              :aria-describedby="sp.describedBy"
            />
          </template>
        </UiPatternsFormField>
      </div>
    </section>

    <!-- Leading / Trailing -->
    <section class="space-y-4">
      <h2 class="text-lg font-medium">Leading / Trailing</h2>

      <UiPatternsFormField label="Search" helper="Type to search">
        <template #default="sp">
          <UiCoreInput
            v-model="state.search"
            :id="sp.id"
            placeholder="Search..."
            type="search"
            size="md"
            variant="outline"
            color="secondary"
            :aria-describedby="sp.describedBy"
          >
            <template #leading>
              <svg
                class="size-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
            </template>
            <template #trailing>
              <kbd class="text-[10px] px-1.5 py-0.5 rounded border">Ctrl K</kbd>
            </template>
          </UiCoreInput>
        </template>
      </UiPatternsFormField>

      <UiPatternsFormField label="Amount" helper="Enter a number">
        <template #default="sp">
          <UiCoreInput
            v-model="state.amount"
            :id="sp.id"
            placeholder="0"
            type="number"
            size="md"
            variant="outline"
            color="primary"
            :aria-describedby="sp.describedBy"
          >
            <template #leading>
              <span class="text-sm text-gray-500">IDR</span>
            </template>
            <template #trailing>
              <span class="text-sm text-gray-500">.00</span>
            </template>
          </UiCoreInput>
        </template>
      </UiPatternsFormField>
    </section>

    <!-- Controls -->
    <section class="space-y-4">
      <h2 class="text-lg font-medium">Controls</h2>
      <div class="flex flex-wrap gap-3 items-center">
        <label class="flex items-center gap-2 text-sm">
          <span>Size</span>
          <select v-model="size" class="border rounded px-2 py-1 text-sm">
            <option value="sm">sm</option>
            <option value="md">md</option>
            <option value="lg">lg</option>
          </select>
        </label>

        <label class="flex items-center gap-2 text-sm">
          <span>Variant</span>
          <select v-model="variant" class="border rounded px-2 py-1 text-sm">
            <option value="outline">outline</option>
            <option value="solid">solid</option>
            <option value="soft">soft</option>
            <option value="ghost">ghost</option>
            <option value="plain">plain</option>
          </select>
        </label>

        <label class="flex items-center gap-2 text-sm">
          <span>Color</span>
          <select v-model="color" class="border rounded px-2 py-1 text-sm">
            <option value="primary">primary</option>
            <option value="secondary">secondary</option>
            <option value="danger">danger</option>
            <option value="neutral">neutral</option>
          </select>
        </label>

        <label class="flex items-center gap-2 text-sm">
          <input type="checkbox" v-model="btnBlock" />
          <span>Button block (w-full)</span>
        </label>

        <label class="flex items-center gap-2 text-sm">
          <input type="checkbox" v-model="btnDisabled" />
          <span>Button disabled</span>
        </label>
      </div>
    </section>
  </div>
</template>
