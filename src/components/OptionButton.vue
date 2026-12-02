<script setup lang="ts">
const props = defineProps<{
  radioName: string,
  radioValue: string,
  highlightSize: string
}>();

const model = defineModel();
</script>

<template>
  <label class="option-button">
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

input:checked + :slotted(*):before {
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
</style>
