/* eslint-disable react-hooks/exhaustive-deps */
import React, {
    useCallback,
    useEffect,
    useRef,
    useState,
} from 'react';
import {
    View,
    StyleSheet,
    FlatList,
    Text,
    ActivityIndicator,
    NativeSyntheticEvent,
    NativeScrollEvent,
    ImageBackground,
} from 'react-native';
import { useRoute } from '@react-navigation/native';
import { KeyboardAvoidingView } from 'react-native-keyboard-controller';
import MessageBubble from '../component/MessageBubble';
import { isIOS } from '../../../shared/constants/dimensions';
import { images } from '../../../shared/constants/images';
import MessageInputBar from '../component/MessageInputBar';
import ImageZoomModal from '../component/ImageZoomModal';
import { colors } from '../../../shared/constants/colors';
import { fonts } from '../../../shared/constants/fonts';
import { getChatHistory } from '../chatApi';
import { registerChatListeners, unregisterChatListeners } from '../../../socket/chatSocketListeners';
import { connectSocket, getSocket } from '../../../socket/socket';
import { emitEvent } from '../../../socket/socketEvent';
import ChatRoomHeader from '../component/ChatRoomHeader';
import IndividualChatSkeleton from '../../../shared/skeleton/IndividualChatSkeleton';


const IndividualChat = () => {
    const params = useRoute<any>()?.params;

    const flatListRef = useRef<FlatList>(null);
    const isFetchingRef = useRef(false);
    const scrollTimeoutRef = useRef<any>(null);

    const [chatId, setChatId] = useState<string | null>(null);
    const [messages, setMessages] = useState<any[]>([]);
    const [cursor, setCursor] = useState<string | null>(null);
    const [hasMore, setHasMore] = useState(true);
    const [zoomImage, setZoomImage] = useState<string | null>(null);
    const [initialLoading, setInitialLoading] = useState(false);
    const [paginationLoading, setPaginationLoading] = useState(false);


    useEffect(() => {
        return () => {
            if (scrollTimeoutRef.current) {
                clearTimeout(scrollTimeoutRef.current);
            }
        };
    }, []);
    /* ---------------- JOIN ROOM ---------------- */
    useEffect(() => {
        emitEvent('joinBrandRoom', {
            brand_id: params?.brand_id,
            sender: 'user',
        });
    }, []);

    /* ---------------- SOCKET ---------------- */
    useEffect(() => {
        const socket = connectSocket();

        registerChatListeners(socket, {
            onRoomJoined: (data: any) => setChatId(data ?? null),
            onNewMessage: appendNewMessage,
            receiveOffer: appendNewMessage,
        });

        return () => {
            const s = getSocket();
            if (s) { unregisterChatListeners(s); }
        };
    }, []);

    useEffect(() => {
        if (chatId) {
            fetchMessages(true);
            markAsRead();
        }
    }, [chatId]);

    /* ---------------- FORMAT API ---------------- */

    const flattenApiResponse = (sections: any[]) => {
        const result: any[] = [];

        sections.forEach((section) => {
            result.push({
                type: 'date',
                id: `date-${section.dateKey}`,
                dateKey: section.dateKey,
                label: section.label,
            });

            section.messages.forEach((msg: any) => {
                result.push({
                    type: 'message',
                    id: msg._id,
                    dateKey: section.dateKey,
                    ...msg,
                });
            });
        });

        return result;
    };

    /* ---------------- NEW MESSAGE ---------------- */

    function appendNewMessage(msg: any) {
        // markAsRead();

        const formatted = {
            type: 'message',
            id: msg._id,
            ...msg,
        };
        // setMessages(prev => [...prev, formatted]);
        setMessages(prev => {
            console.log('[INCOMING]', { tempId: msg.tempId, messageType: msg.messageType, attachmentFile: msg.attachmentFile });
            console.log('[CURRENT LIST]', prev.map(m => ({ id: m.id, tempId: m.tempId, uploading: m.attachmentFile?.uploading, name: m.attachmentFile?.name })));

            const idx = prev.findIndex(m => {
                if (m.tempId && msg.tempId) {
                    return m.tempId === msg.tempId;
                }
                // fallback match: same sender, file message, still "uploading"
                return (
                    m.attachmentFile?.uploading &&
                    m.messageType === 'file' &&
                    msg.messageType === 'file' &&
                    m.sender === msg.sender &&
                    m.attachmentFile?.name === msg.attachmentFile?.name
                );
            });

            if (idx !== -1) {
                const next = [...prev];
                next[idx] = formatted;
                return next;
            }
            return [...prev, formatted];
        });
        scrollToBottom(true)
    }

    /* ---------------- MARK AS READ ---------------- */

    const markAsRead = () => {
        if (!chatId) { return; }
        // console.log('markAsRead called');

        emitEvent('markAsRead', {
            chatId,
            sender: 'user',
        });
    };

    /* ---------------- FETCH MESSAGES ---------------- */

    const fetchMessages = async (initial = false) => {

        if (!chatId) { return; }
        if (isFetchingRef.current) { return; }
        if ((!hasMore && !initial)) { return; }

        isFetchingRef.current = true;
        // console.log('initial. ', initial);

        // setLoading(true);
        if (initial) {
            setInitialLoading(true);
        } else {
            setPaginationLoading(true);
        }


        try {
            const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;

            const res = await getChatHistory({
                chatId,
                tz,
                limit: 10,
                cursor: initial ? null : cursor,
            });

            const sections = res?.data?.response ?? [];

            if (!sections.length) {
                setHasMore(false);
                return;
            }

            const flattened = flattenApiResponse(sections);
            console.log('flattened', flattened);

            if (initial) {
                setMessages(flattened);

                scrollToBottom(true)
            } else {
                // prepend older messages
                // setMessages(prev => [...flattened, ...prev]);
                setMessages(prev => {
                    if (!prev.length) { return flattened; }

                    const firstPrev = prev[0];
                    const lastNew = flattened[flattened.length - 1];

                    // Case: Same date boundary
                    if (
                        firstPrev?.type === 'date' &&
                        lastNew?.type === 'message' &&
                        firstPrev.dateKey === lastNew.dateKey
                    ) {
                        // Remove duplicate boundary date
                        return [...flattened, ...prev.slice(1)];
                    }

                    return [...flattened, ...prev];
                });
            }

            setCursor(res?.data?.nextCursor ?? null);
            setHasMore(!!res?.data?.nextCursor);
        } catch (e) {
            console.log('Chat fetch error', e);
        } finally {
            setInitialLoading(false);
            setPaginationLoading(false);
            isFetchingRef.current = false;
        }
    };

    const scrollToBottom = (animated = true) => {
        if (scrollTimeoutRef.current) {
            clearTimeout(scrollTimeoutRef.current);
        }

        scrollTimeoutRef.current = setTimeout(() => {
            flatListRef.current?.scrollToEnd({ animated });
        }, 100);
    };

    /* ---------------- SCROLL ---------------- */

    const handleMomentumEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
        const { contentOffset } = e.nativeEvent;

        // only trigger when user FINISHED scrolling
        if (contentOffset.y <= 20 && hasMore && !isFetchingRef.current) {
            fetchMessages(false);
        }
    };

    const addOptimisticMessage = useCallback((msg: any) => {
        setMessages(prev => [...prev, msg]);
        scrollToBottom(true);
    }, []);

    /* ---------------- RENDER ---------------- */

    const renderItem = useCallback(({ item }: any) => {
        if (item.type === 'date') {
            return (
                <View style={styles.dateBubble}>
                    <Text style={styles.dateText}>{item.label}</Text>
                </View>
            );
        }
        // console.log(item);


        return (
            <MessageBubble
                data={item}
                onImagePress={(url: string) => setZoomImage(url)}
            />
        );
    }, []);

    const keyExtractor = useCallback((item: any) => item.id, []);

    const ListHeaderComponent = useCallback(() => {
        if (!paginationLoading) { return null; }

        return (
            <View style={styles.loader}>
                <ActivityIndicator size={'small'} color={colors.white} />
            </View>
        );
    }, [paginationLoading])

    return (
        <KeyboardAvoidingView
            // behavior='padding'
            //  style={{ flex: 1 }} 
            //  keyboardVerticalOffset={isIOS ? 40 : 0}
            style={[styles.container]}
            behavior={isIOS ? 'padding' : 'height'}
        >
            <ImageBackground source={images.chatbg} resizeMode="cover" style={{ flex: 1 }}>
                <ChatRoomHeader
                    brandLogo={params?.brand_logo}
                    brandName={params?.brand_name}
                    brandSlug={params?.slug}
                />
                {
                    initialLoading ?
                        <IndividualChatSkeleton />
                        :
                        <FlatList
                            ref={flatListRef}
                            data={messages}
                            keyExtractor={keyExtractor}
                            renderItem={renderItem}
                            // onScroll={handleScroll}
                            onMomentumScrollEnd={handleMomentumEnd}
                            scrollEventThrottle={16}
                            // ListHeaderComponent={ListHeaderComponent}
                            removeClippedSubviews
                            initialNumToRender={15}
                            maxToRenderPerBatch={10}
                            windowSize={10}
                            contentContainerStyle={styles.listContent}
                            maintainVisibleContentPosition={{
                                minIndexForVisible: 1,
                            }}
                            onContentSizeChange={() => {
                                if (initialLoading) {
                                    flatListRef.current?.scrollToEnd({ animated: false });
                                }
                            }}
                        />
                }
                <MessageInputBar
                    chatId={chatId}
                    brandId={params?.brand_id}
                    onOptimisticMessage={addOptimisticMessage}
                />
                {
                    // paginationLoading &&
                    <ListHeaderComponent />
                }
                {zoomImage && (
                    <ImageZoomModal
                        imageUri={zoomImage}
                        onClose={() => setZoomImage(null)}
                    />
                )}
            </ImageBackground>
        </KeyboardAvoidingView>
    );
};

export default IndividualChat;

/* ---------------- STYLES ---------------- */

const styles = StyleSheet.create({
    container: {
        flex: 1,
        // backgroundColor: colors.white,
    },
    listContent: {
        flexGrow: 1,
        paddingVertical: 12,
        paddingHorizontal: 10,
        paddingBottom: 30
        // paddingTop: 50,
        // backgroundColor: 'red'
    },
    dateBubble: {
        alignSelf: 'center',
        backgroundColor: colors.grey2,
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 100,
        marginVertical: 10,
    },
    dateText: {
        fontFamily: fonts.medium,
        fontSize: 12,
        color: colors.white,
    },
    loader: {
        paddingVertical: 12,
        alignSelf: 'center',
        paddingHorizontal: 15,
        borderRadius: 100,
        backgroundColor: colors.transparentBlack,
        position: 'absolute',
        zIndex: 999,
        top: 100
    },
});