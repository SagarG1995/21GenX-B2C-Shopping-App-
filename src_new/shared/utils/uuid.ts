import AsyncStorage from '@react-native-async-storage/async-storage';
import uuid from 'react-native-uuid';

const UUID_KEY = 'device_uuid';
const UUID_TIMESTAMP_KEY = 'device_uuid_timestamp';

const THIRTY_DAYS = 30 * 24 * 60 * 60 * 1000;

export const getOrCreateUUID = async () => {
    try {
        const storedUUID = await AsyncStorage.getItem(UUID_KEY);
        const storedTimestamp = await AsyncStorage.getItem(UUID_TIMESTAMP_KEY);

        const now = Date.now();

        if (
            storedUUID &&
            storedTimestamp &&
            now - Number(storedTimestamp) < THIRTY_DAYS
        ) {
            return storedUUID;
        }

        const newUUID = uuid.v4().toString();

        await AsyncStorage.multiSet([
            [UUID_KEY, newUUID],
            [UUID_TIMESTAMP_KEY, now.toString()],
        ]);

        return newUUID;
    } catch (error) {
        console.error(error);

        // Fallback if storage fails
        return uuid.v4().toString();
    }
};