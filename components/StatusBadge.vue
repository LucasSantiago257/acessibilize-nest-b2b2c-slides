<script setup lang="ts">
import { computed } from 'vue'
import type { StatusTag } from '../data/businessModel'

const props = defineProps<{
  status: StatusTag
}>()

const variantClass = computed(() => {
  switch (props.status) {
    case 'Implementado':
      return 'is-implemented'
    case 'Piloto proposto':
      return 'is-pilot'
    case 'Meta 2029':
      return 'is-meta'
    case 'Hipótese financeira':
    default:
      return 'is-hypothesis'
  }
})
</script>

<template>
  <span class="status-badge" :class="variantClass">
    {{ status }}
  </span>
</template>
