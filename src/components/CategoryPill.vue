<script setup>
defineProps({
  category: {
    type: Object,
    required: true
  },
  active: {
    type: Boolean,
    default: false
  }
})
</script>

<template>
  <button
    class="category-pill"
    :class="{ active }"
    :style="{ '--category-color': category.color || '#2563eb' }"
    type="button"
  >
    <span class="category-dot" />
    {{ category.name }}
  </button>
</template>
