<script setup lang="ts">
const index = ref(0)
const shown = ref(tipAt(0))
function next() {
  index.value = (index.value + 1) % tips.length
  shown.value = tipAt(index.value)
}
</script>

<template>
  <main>
    <h1>Trip tips</h1>
    <p>Small tips for a short trip, one at a time.</p>
    <p>{{ shown }}</p>
    <button @click="next">Next tip</button>
  </main>
</template>
