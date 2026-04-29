<script setup>
import {toRefs} from "vue";
import PresidentItem from './president-item.component.vue'

const props = defineProps({
  presidents: { type: Array, required: true }
})

const { presidents } = toRefs(props)
</script>

<template>
  <div class="flex flex-wrap gap-3 p-3"
       aria-label="Presidents list">
    <div v-for="president in presidents"
         :key="president.id"
         style="width: 280px;">
      <president-item :president="president"/>
    </div>
  </div>
</template>

<style scoped>

</style>