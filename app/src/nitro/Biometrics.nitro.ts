import { type HybridObject } from 'react-native-nitro-modules';

export interface Biometrics extends HybridObject<{
    ios: 'swift',
    android: 'kotlin'
}> {
    isSupported(): Promise<boolean>;
    authenticate(reason: string): Promise<boolean>;
}
