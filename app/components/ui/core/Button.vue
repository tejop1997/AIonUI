<script setup lang="ts">
defineOptions({ inheritAttrs: false });

type Color = "primary" | "secondary" | "danger" | "neutral";
type Variant = "solid" | "soft" | "outline" | "ghost" | "plain";
type Size = "sm" | "md" | "lg";
type BtnType = "button" | "submit" | "reset";

const props = withDefaults(
  defineProps<{
    color?: Color;
    variant?: Variant;
    size?: Size;
    block?: boolean;
    disabled?: boolean;
    loading?: boolean;
    type?: BtnType;
  }>(),
  {
    color: "primary",
    variant: "solid",
    size: "md",
    block: false,
    disabled: false,
    loading: false,
    type: "button",
  }
);

const SIZE = {
  sm: "aion-button-size-sm",
  md: "aion-button-size-md",
  lg: "aion-button-size-lg",
} as const;
const VARIANT = {
  solid: "aion-button-variant-solid",
  soft: "aion-button-variant-soft",
  outline: "aion-button-variant-outline",
  ghost: "aion-button-variant-ghost",
  plain: "aion-button-variant-plain",
} as const;
const COLOR = {
  primary: "aion-button-color-primary",
  secondary: "aion-button-color-secondary",
  danger: "aion-button-color-danger",
  neutral: "aion-button-color-neutral",
} as const;

const { size, variant, color, block, disabled, loading, type } = toRefs(props);
</script>

<template>
  <button
    class="aion-button"
    :class="[SIZE[size], VARIANT[variant], COLOR[color], block && 'w-full']"
    :data-size="size"
    :data-variant="variant"
    :data-color="color"
    :data-loading="loading"
    :disabled="disabled || loading"
    :aria-busy="loading || undefined"
    :type="type"
    v-bind="$attrs"
  >
    <slot />
  </button>
</template>
