import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.example.heroesvillains',
  appName: 'heroes-villains',
  webDir: 'dist/heroes/browser',
  server: {
    androidScheme: 'https',
  },
};

export default config;
