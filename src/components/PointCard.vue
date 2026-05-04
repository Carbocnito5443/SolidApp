<template>
  <article class="point-card">
    <div class="point-card-header">
      <span class="type-pill" :class="point.type">
        {{ pointType.label }}
      </span>
      <span>{{ point.district }}</span>
    </div>
    <h3>{{ point.name }}</h3>
    <p>{{ point.description }}</p>
    <address>{{ point.address }}</address>
  </article>
</template>

<script setup>
import { computed } from 'vue'
import { getPointType } from '../utils/pointTypes'

const props = defineProps({
  point: {
    type: Object,
    required: true,
  },
})

const pointType = computed(() => getPointType(props.point.type))
</script>
