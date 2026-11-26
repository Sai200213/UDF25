import { Capacitor } from '@capacitor/core';

/**
 * Platform detection utilities backed by @capacitor/core. (UDF-AUD-186)
 */
export const isNativeApp = (): boolean => {
    try {
        return Capacitor.isNativePlatform();
    } catch {
        return false;
    }
};

export const isAndroid = (): boolean => {
    try {
        return Capacitor.isNativePlatform() && Capacitor.getPlatform() === 'android';
    } catch {
        return false;
    }
};

export const isIOS = (): boolean => {
    try {
        return Capacitor.isNativePlatform() && Capacitor.getPlatform() === 'ios';
    } catch {
        return false;
    }
};

export const isWeb = (): boolean => {
    return !isNativeApp();
};

export const initNativeAppStyles = (): void => {
    if (typeof document === 'undefined' || !isNativeApp()) return;
    document.body.classList.add('native-app');
    if (isAndroid()) document.body.classList.add('native-android');
    if (isIOS()) document.body.classList.add('native-ios');
};
