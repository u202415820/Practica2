<script setup>
import {presidentStore} from "../../../exploration/application/president.store.js";
import {computed, onMounted} from "vue";
import {useI18n} from "vue-i18n";
import LanguageSwitcher from "./language-switcher.component.vue";
import FooterContent from "./footer-content.component.vue";
import PresidentList from "../../../exploration/presentation/components/president-list.component.vue";

const { t } = useI18n()

const presidents = computed(() => presidentStore.presidents)

onMounted(() => {
  presidentStore.loadPresidents()
})
</script>

<template>
  <div>
    <!-- Toolbar -->
    <pv-toolbar aria-label="Main toolbar">
      <template #start>
        <img src="https://img.logo.dev/whitehousehistory.org?token=COLOCA_TU_TOKEN_AQUI"
             alt="White House Historical Association logo"
             height="40"
             class="mr-2"/>
        <span class="text-xl font-bold">{{ t('toolbar.name') }}</span>
      </template>
      <template #end>
        <language-switcher/>
      </template>
    </pv-toolbar>

    <!-- Título sección -->
    <div class="p-3">
      <h2>{{ t('presidents.title') }}</h2>
    </div>

    <!-- Lista de presidentes -->
    <president-list :presidents="presidents"/>

    <!-- Footer -->
    <footer-content/>
  </div>
</template>
<style scoped>

</style>