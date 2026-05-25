<script setup>
import { Inbox } from 'lucide-vue-next'

defineProps({
  title: {
    type: String,
    default: '暂无内容'
  },
  description: {
    type: String,
    default: '换个条件再试试。'
  }
})
</script>

<template>
  <div class="empty-state">
    <Inbox :size="36" stroke-width="1.7" />
    <strong>{{ title }}</strong>
    <span>{{ description }}</span>
  </div>
</template>
