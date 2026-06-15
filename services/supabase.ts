import AsyncStorage from '@react-native-async-storage/async-storage'
import { createClient } from '@supabase/supabase-js'
import * as SecureStore from 'expo-secure-store'
import * as aesjs from 'aes-js'
import 'react-native-get-random-values'

class LargeSecureStore {
    private async _encrypt(key: string, value: string) {
        try {
            const encryptionKey = crypto.getRandomValues(new Uint8Array(256 / 8));
            const cipher = new aesjs.ModeOfOperation.ctr(encryptionKey, new aesjs.Counter(1));
            const encryptedBytes = cipher.encrypt(aesjs.utils.utf8.toBytes(value));

            await SecureStore.setItemAsync(key, aesjs.utils.hex.fromBytes(encryptionKey));

            return aesjs.utils.hex.fromBytes(encryptedBytes);
        } catch (error) {
            console.error('LargeSecureStore _encrypt error:', error);
            throw error;
        }
    }

    private async _decrypt(key: string, value: string) {
        try {
            const encryptionKeyHex = await SecureStore.getItemAsync(key);
            if (!encryptionKeyHex) {
                return encryptionKeyHex;
            }

            const cipher = new aesjs.ModeOfOperation.ctr(
                aesjs.utils.hex.toBytes(encryptionKeyHex),
                new aesjs.Counter(1)
            );
            const decryptedBytes = cipher.decrypt(aesjs.utils.hex.toBytes(value));

            return aesjs.utils.utf8.fromBytes(decryptedBytes);
        } catch (error) {
            console.error('LargeSecureStore _decrypt error:', error);
            throw error;
        }
    }

    async getItem(key: string) {
        try {
            const encrypted = await AsyncStorage.getItem(key);
            if (!encrypted) {
                // FALLBACK: check if the old unencrypted session is still in SecureStore
                const oldSession = await SecureStore.getItemAsync(key);
                if (oldSession) {
                    console.log('Found old unencrypted session in SecureStore, migrating...');
                    // Migrate it to new encrypted format
                    await this.setItem(key, oldSession);
                    return oldSession;
                }
                return encrypted;
            }

            return await this._decrypt(key, encrypted);
        } catch (error) {
            console.error('LargeSecureStore getItem error:', error);
            return null;
        }
    }

    async removeItem(key: string) {
        try {
            await AsyncStorage.removeItem(key);
            await SecureStore.deleteItemAsync(key);
        } catch (error) {
            console.error('LargeSecureStore removeItem error:', error);
        }
    }

    async setItem(key: string, value: string) {
        try {
            const encrypted = await this._encrypt(key, value);
            await AsyncStorage.setItem(key, encrypted);
        } catch (error) {
            console.error('LargeSecureStore setItem error:', error);
        }
    }
}

const expoSecureStoreAdapter = new LargeSecureStore()

export const supabase = createClient(
    process.env.EXPO_PUBLIC_SUPABASE_URL ?? '',
    process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? '',
    {
        auth: {
            storage: expoSecureStoreAdapter as any,
            autoRefreshToken: true,
            persistSession: true,
            detectSessionInUrl: false,
        },
    }
)