<template>
  <el-config-provider :locale="locale" :size="size">
    <el-watermark
      v-if="watermarkEnabled"
      :font="{color: fontColor}"
      :content="defaultSettings.watermarkContent"
      :z-index="9999"
      class="wh-full"
      >
        <RouterView />
    </el-watermark>
    <RouterView  v-else/>
  </el-config-provider>
</template>

<script setup lang="ts">
import {useAppStore, useSettingsStore} from '@/store'
import defaultSettings from '@/settings'
import {ThemeEnum} from '@/enums/ThemeEnum'
import {SizeEnum} from '@/enums/SizeEnum'
import MenuAPI, { RouteVO } from "@/api/menu";


import {onMounted} from "vue";
onMounted(() => {
  MenuAPI.getRoutes().then((res: RouteVO[]) => {
    console.log(res)
  })
})

const appStore = useAppStore()
const settingsStore = useSettingsStore()
const locale = computed(() => appStore.locale)
const size = computed(() => appStore.size as SizeEnum)
const watermarkEnabled = computed(() => settingsStore.watermarkEnabled)
const fontColor = computed(() => {
  return settingsStore.theme === ThemeEnum.DARK ? "rgba(255, 255, 255, .15)"
    : "rgba(0, 0, 0, .15)";
})
</script>

<style scoped>

</style>
