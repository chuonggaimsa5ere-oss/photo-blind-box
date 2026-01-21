import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
    appId: 'com.photoblindbox.app',
    appName: '照片盲盒',
    webDir: 'dist',
    server: {
        androidScheme: 'https',
        // Allow connecting to local backend dev server
        cleartext: true,
        allowNavigation: [
            "localhost",
            "127.0.0.1",
            "0.0.0.0"
        ]
    },
    plugins: {
        PhotoLibrary: {
            permissionType: "camera",
        }
    }
};

export default config;
