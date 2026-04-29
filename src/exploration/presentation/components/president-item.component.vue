<script setup>
import {useI18n} from "vue-i18n";
import {computed, toRefs} from "vue";
import {President} from "../../domain/model/president.entity.js";

const {t} = useI18n();
const props = defineProps({president: {type: President, required: true}})
const {president} = toRefs(props)
function toKebabCase(name) {
  return name
      .toLowerCase()
      .trim()
      .replace(/\s+/g, '-')
}

const biographyUrl = computed(() => {
  return `https://www.whitehousehistory.org/bios/${toKebabCase(president.value.name)}`
})
function openBiography() {
  window.open(biographyUrl.value, '_blank')
}
</script>

<template>
  <pv-card aria-label="President card">

    <template #header>
      <img v-if="president.photo"
           :src="president.photo"
           :alt="president.name"
           style="width: 100%; height: 200px; object-fit: cover;"/>
      <div v-else
           class="flex align-items-center justify-content-center"
           style="width: 100%; height: 200px; background-color: #e0e0e0;">
        <span>{{ t('card.placeholder') }}</span>
      </div>
    </template>

    <template #title>
      {{ president.ordinal }} — {{ president.name }}
    </template>

    <template #content>
      <p><strong>Years in office:</strong> {{ president.yearsInOffice }}</p>
      <p><strong>Vice presidents:</strong> {{ president.vicePresidents.join(', ') }}</p>
    </template>

    <template #footer>
      <pv-button
          :label="t('card.button')"
          @click="openBiography"
          aria-label="See biography"/>
    </template>

  </pv-card>
</template>
<style scoped>

</style>