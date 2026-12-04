<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{
  radioName: string,
  radioValue: string,
  highlightSize: string,
  highlightColor?: string
}>();

const model = defineModel();
const highlightClass = computed(() => props.highlightSize === "fitted" ? "fitted-highlight" : "circle-highlight");
const parsedHighlightColor = computed(() => props.highlightColor || "unset");
</script>

<template>
  <label :class="`option-button ${highlightClass}`">
    <input type="radio" :name="radioName" :value="radioValue" v-model="model" />
    <slot />
  </label>
</template>

<style scoped>
label {
  display: flex;
}

input {
  appearance: none;
  margin: 0;
}

:slotted(*) {
  margin-top: 0;
  position: relative;
}

input:checked + :slotted(p) {
  font-weight: bold;
}

.circle-highlight input:checked + :slotted(*):before {
  border-color: v-bind(parsedHighlightColor);
  border-radius: 100px;
  border-style: solid;
  border-width: 2px;
  content: "";

  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);

  width: v-bind(highlightSize);
  height: v-bind(highlightSize);
}

.fitted-highlight input:checked + :slotted(*) {
  outline-color: v-bind(parsedHighlightColor);
  outline-offset: 4px;
  outline-style: solid;
  outline-width: 3px;
}
</style>
