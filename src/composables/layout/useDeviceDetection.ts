import { watchEffect, computed} from 'vue';
import { useWindowSize} from '@vueuse/core';
import { useAppStore } from '@/store';
import { DeviceEnum } from '@/enums/DeviceEnum';

export function useDeviceDetection () {
  const appStore = useAppStore();
  const { width } = useWindowSize();

  const DESKTOP_BREAKPOINT = 992;

  const isDesktop = computed(() => width.value >= DESKTOP_BREAKPOINT);
  const isMobile = computed(() => appStore.device === DeviceEnum.MOBILE);

  watchEffect(() => {
    const deviceType = isDesktop.value ? DeviceEnum.DESKTOP : DeviceEnum.MOBILE;
    appStore.toggleDevice(deviceType);
    if (isDesktop.value) {
      appStore.openSidebar()
    } else {
      appStore.closeSidebar()
    }
  });
    
  return {
    isDesktop,
    isMobile,
  }
}
