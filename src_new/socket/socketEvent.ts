
import { getAccessToken } from '../api';
import { getSocket } from './socket';

export const emitEvent = <T>(
    event: string,
    payload?: T,
    ack?: (response: any) => void
) => {
    const socket = getSocket();

    if (!socket || !socket.connected) {
        console.warn(`⚠️ Socket not connected. Emit skipped: ${event}`);
        return;
    }

    if (ack) {
        socket.emit(event, { ...payload, token: getAccessToken() }, ack);
    } else {
        socket.emit(event, { ...payload, token: getAccessToken() });
    }
};