<script setup lang="ts">
defineOptions({
  inheritAttrs: false,
});

type Size = "sm" | "md" | "lg";
type Variant = "solid" | "soft" | "outline" | "ghost";
type Color = "primary" | "secondary" | "danger";
type InputType =
  | "text"
  | "email"
  | "password"
  | "search"
  | "number"
  | "url"
  | "tel";

const props = withDefaults(
  defineProps<{
    modelValue: string | number | null | undefined;
    type?: InputType;
    size?: Size;
    variant?: Variant;
    color?: Color;
    name?: string;
    disabled?: boolean;
    readonly?: boolean;
    invalid?: boolean;
    placeholder?: string;
    id?: string;
    autocomplete?: string;
  }>(),
  {
    type: "text",
    size: "md",
    variant: "outline",
    color: "primary",
    disabled: false,
    readonly: false,
    invalid: false,
    autocomplete: "off",
  }
);

const emit = defineEmits<{
  "update:modelValue": [value: string | number | null | undefined];
  focus: [e: FocusEvent];
  blur: [e: FocusEvent];
  change: [e: Event];
  input: [e: Event];
}>();

const slots = useSlots();

const SIZE = {
  sm: "aion-input-size-sm",
  md: "aion-input-size-md",
  lg: "aion-input-size-lg",
} as const;

const VARIANT = {
  solid: "aion-input-variant-solid",
  soft: "aion-input-variant-soft",
  outline: "aion-input-variant-outline",
  ghost: "aion-input-variant-ghost",
} as const;

const COLOR = {
  primary: "aion-input-color-primary",
  secondary: "aion-input-color-secondary",
  danger: "aion-input-color-danger",
} as const;

const rootClasses = computed(() => {
  const classes = [
    "aion-input",
    SIZE[props.size],
    VARIANT[props.variant],
    COLOR[props.color],
  ];
  if (slots.leading) classes.push("with-leading");
  if (slots.trailing) classes.push("with-trailing");
  if (props.invalid) classes.push("is-invalid");
  return classes;
});

function onInput(e: Event) {
  emit("input", e);
  const target = e.target as HTMLInputElement | null;
  if (!target) return;

  let value: string | number | null = target.value;
  if (props.type === "number") {
    value = target.value === "" ? null : Number(target.value);
  }

  emit("update:modelValue", value);
}

function onChange(e: Event) {
  emit("change", e);
}

function onFocus(e: FocusEvent) {
  emit("focus", e);
}

function onBlur(e: FocusEvent) {
  emit("blur", e);
}

const valueAttr = computed(() =>
  props.modelValue == null ? "" : String(props.modelValue)
);
</script>

<template>
  <div class="aion-input-wrap">
    <span v-if="slots.leading" class="aion-input-leading">
      <slot name="leading" />
    </span>

    <!-- hanya potongan perubahan pada template -->
    <input
      :id="id"
      :name="name"
      :type="type"
      :placeholder="placeholder"
      :disabled="disabled"
      :readonly="readonly"
      :aria-invalid="invalid ? 'true' : undefined"
      :class="rootClasses"
      :value="valueAttr"
      :data-size="size"
      :data-variant="variant"
      :data-color="color"
      :data-invalid="invalid || undefined"
      :inputmode="type === 'number' ? 'decimal' : undefined"
      :autocomplete="autocomplete"
      v-bind="$attrs"
      @input="onInput"
      @change="onChange"
      @focus="onFocus"
      @blur="onBlur"
    />

    <span v-if="slots.trailing" class="aion-input-trailing">
      <slot name="trailing" />
    </span>
  </div>
</template>
