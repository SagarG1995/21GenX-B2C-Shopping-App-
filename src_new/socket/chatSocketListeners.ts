// chatSocketListeners.ts
import { Socket } from 'socket.io-client';

export const registerChatListeners = (
    socket: Socket,
    handlers: {
        onRoomJoined?: (data: any) => void;
        onNewMessage?: (data: any) => void;
        receiveOffer?: (data: any) => void;
    }
) => {

    if (handlers?.onRoomJoined) {
        socket.on('chatJoined', handlers.onRoomJoined);
    }

    if (handlers?.onNewMessage) {
        // console.log('receiveMessage fired ');

        socket.on('receiveMessage', handlers.onNewMessage)
    }

    if (handlers?.receiveOffer) {
        // console.log('receiveOffer fired ');
        socket.on('receiveOffer', handlers?.receiveOffer)
    }

};

export const unregisterChatListeners = (socket: Socket) => {
    socket.off('chatJoined')
    socket.off('receiveMessage')
};