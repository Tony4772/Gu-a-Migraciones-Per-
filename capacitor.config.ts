import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.migraperu.app',
  appName: 'Guía Migraciones Perú',
  webDir: 'dist',
  server: {
    androidScheme: 'https'
  },
  plugins: {
    LocalNotifications: {
      smallIcon: 'ic_stat_icon_config_sample',
      iconColor: '#0B2840'
    },
    StatusBar: {
      style: 'DARK',
      backgroundColor: '#0B2840'
    }
  }
};

export default config;
