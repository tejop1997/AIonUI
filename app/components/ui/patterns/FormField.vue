<script setup lang="ts">
defineOptions({
  inheritAttrs: false,
});

type Size = "sm" | "md" | "lg";

const props = withDefaults(
  defineProps<{
    id?: string;
    label?: string;
    helper?: string;
    error?: string;
    required?: boolean;
    hideLabel?: boolean;
    size?: Size;
    invalid?: boolean;
  }>(),
  {
    size: "md",
    required: false,
    hideLabel: false,
  }
);

const _id = useId?.() ?? `ff-${Math.random().toString(36).slice(2, 8)}`;
const idValue = computed(() => props.id ?? _id);
const labelId = computed(() => `${idValue.value}-label`);
const helperId = computed(() => `${idValue.value}-helper`);
const errorId = computed(() => `${idValue.value}-error`);

const isInvalid = computed(() => props.invalid ?? Boolean(props.error));
const slots = useSlots();

const describedBy = computed(() => {
  const ids: string[] = [];
  if (props.helper || slots.helper) ids.push(helperId.value);
  if (props.error || slots.error) ids.push(errorId.value);
  return ids.length ? ids.join(" ") : undefined;
});

const rootClasses = computed(() => {
  const classes = ["aion-field", `aion-field-size-${props.size}`];
  if (isInvalid.value) classes.push("is-invalid");
  return classes;
});
</script>

<template>
  <div :class="rootClasses" :data-invalid="isInvalid || undefined">
    <template v-if="label || $slots.label">
      <label
        :id="labelId"
        :for="idValue"
        :class="['aion-field-label', hideLabel && 'aion-visually-hidden']"
      >
        <slot name="label">
          {{ label }}<span v-if="required" aria-hidden="true">*</span>
        </slot>
      </label>
    </template>

    <div class="aion-field-control">
      <slot
        :id="idValue"
        :describedBy="describedBy"
        :invalid="isInvalid"
        :required="required"
        :size="size"
        :labelId="labelId"
        :helperId="helperId"
        :errorId="errorId"
      />
    </div>

    <template v-if="helper || $slots.helper">
      <p :id="helperId" class="aion-field-helper">
        <slot name="helper">{{ helper }}</slot>
      </p>
    </template>

    <template v-if="error || $slots.error">
      <p :id="errorId" class="aion-field-error" role="alert">
        <slot name="error">{{ error }}</slot>
      </p>
    </template>
  </div>
</template>
