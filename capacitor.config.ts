import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.ebyzom.guiamigraccionesperu',
  appName: 'Guía Migraciones Perú',
  webDir: 'dist',
  server: {
    androidScheme: 'https'
  },
  plugins: {
    LocalNotifications: {
      smallIcon: 'ic_stat_notification',
      iconColor: '#0B2840'
    },
    StatusBar: {
      style: 'DARK',
      backgroundColor: '#0B2840'
    }
  }
};

export default config;
