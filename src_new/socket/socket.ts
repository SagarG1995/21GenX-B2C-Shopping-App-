/* eslint-disable @typescript-eslint/no-shadow */
import { io, Socket } from 'socket.io-client';
import { getAccessToken } from '../api';
import env from '../api/env';
import { store } from '../redux/store';
import { setUnReadChatsCount } from '../features/chat/chatSlice';
import { getAllBrands } from '../features/chat/chatApi';

let socket: Socket | null = null;

const SOCKET_URL = env.soket + 'chat'; // ⚠️ use https / wss in prod


export const connectSocket = () => {
    if (!socket) {
        const token = getAccessToken();

        socket = io(SOCKET_URL, {
            transports: ['websocket'],
            autoConnect: false,
            reconnection: true,
            reconnectionAttempts: Infinity,
            reconnectionDelay: 1000,
            timeout: 10000,
            auth: {
                token, // JWT if needed
            },
        })

        registerErrorHandlers(socket)

    }

    if (!socket.connected) {
        socket.connect();
    }

    return socket;
};

export const getSocket = () => socket;

export const disconnectSocket = () => {
    if (socket) {
        socket.offAny();
        socket.removeAllListeners();
        socket.disconnect();
        socket = null;
    }
};

const registerErrorHandlers = (socket: Socket) => {

    // if (__DEV__) {
    socket.onAny((event, ...args) => {
        // console.log('event called : ', event);

        if (event === 'unread_count') {
            store.dispatch(setUnReadChatsCount(args?.[0]?.unreadCount))
        }
        if (event === 'conversationUpdated' || event === 'receiveMessage' || event === 'brand_unread_updated') {
            getAllBrands()
        }
    });
    // }

    socket.on('connect', () => {
        console.log('✅ Socket connected:', socket.id);
        const token = getAccessToken()
        if (store.getState()?.auth?.isLoggedIn && token) {
            socket.emit('userConnected', { token: getAccessToken() })
        }
    });


    socket.on('connect_error', (error) => {
        console.error('❌ Connect error:', error.message);

        if (error.message === 'Unauthorized') {
            // token expired / invalid
            // dispatch logout or refresh token
        }
    });

    socket.on('connect_timeout', () => {
        console.error('⏱️ Connection timeout');
    });

    socket.on('disconnect', (reason) => {
        console.warn('⚠️ Disconnected:', reason);

        if (reason === 'io server disconnect') {
            socket.connect(); // manual reconnect required
        }
    });

    socket.on('reconnect_attempt', (attempt) => {
        console.log('🔁 Reconnect attempt:', attempt);
    });

    socket.on('reconnect_failed', () => {
        console.error('🚫 Reconnect failed');
    });

    socket.on('error', (err) => {
        console.error('🔥 Socket error:', err);
    });
};