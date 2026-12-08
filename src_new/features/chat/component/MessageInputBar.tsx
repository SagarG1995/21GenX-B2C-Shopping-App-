/* eslint-disable react-hooks/exhaustive-deps */
import { View, StyleSheet, TextInput, TouchableOpacity, Image, Keyboard } from 'react-native'
import React, { FC, memo, useCallback, useState } from 'react'
import ImageCropPicker from 'react-native-image-crop-picker'
import { emitEvent } from '../../../socket/socketEvent'
import { getAllBrands } from '../chatApi'
import { icons } from '../../../shared/constants/icons'
import { colors } from '../../../shared/constants/colors'
import { fonts } from '../../../shared/constants/fonts'
// import { Buffer } from '@craftzdog/react-native-buffer';

interface MessageInputBarInterface {
    chatId?: string | null,
    brandId?: string,
    onOptimisticMessage?: (msg: any) => void,
}

const MessageInputBar: FC<MessageInputBarInterface> = ({
    chatId,
    brandId,
    onOptimisticMessage
}) => {


    const [text, setText] = useState('')

    const onSend = useCallback(async () => {
        if (!text) { return }

        const payload = {
            brand_id: brandId,
            sender: 'user',
            chat_id: chatId,
            message: text
        }
        setText('')
        Keyboard.dismiss()
        emitEvent('sendMessage', payload)
        getAllBrands()
    }, [text])

    const _pickImage = () => {
        ImageCropPicker.openPicker({
            width: 300,
            height: 400,
            mediaType: 'photo',
            includeBase64: true
        }).then((image: any) => {
            sendFile(image)
        }).catch(err => {
            console.log(err);
        })
    };

    const sendFile = async (image: any) => {
        const tempId = `temp-${Date.now()}-${Math.random().toString(36).slice(2)}`;
        const fileName = image.filename || `image_${Date.now()}.jpg`;
        const optimisticMsg = {
            type: 'message',
            id: tempId,
            tempId,
            messageType: 'file',
            sender: 'user',
            attachmentFile: {
                url: image.path,
                uploading: true,
                name: fileName,
            },
        };

        console.log('[OPTIMISTIC ADD]', optimisticMsg);
        onOptimisticMessage?.(optimisticMsg);

        const payload = {
            brand_id: brandId,
            sender: 'user',
            chat_id: chatId,
            attachment: image.data,
            name: image.filename || `image_${Date.now()}.jpg`,
            type: image.mime,
            size: image.size,
        }
        // console.log(payload);

        emitEvent('fileUpload', payload)
        getAllBrands()
    }



    return (
        <View style={styles.container}>
            <View style={styles.inputContainer}>
                <TouchableOpacity style={styles.sendButton} onPress={_pickImage}>
                    <Image
                        source={icons.pluscircle}
                        style={styles.plusIcon}
                        resizeMode="contain"
                    />
                </TouchableOpacity>
                <TextInput
                    value={text}
                    placeholder="Type here..."
                    style={styles.input}
                    onChangeText={setText}
                    placeholderTextColor={colors.grey3}
                    // scrollEnabled
                    textAlignVertical="center"
                />
                <TouchableOpacity onPress={onSend} style={styles.sendButton}>
                    <Image source={icons.send} resizeMode="contain" style={styles.sendIcon} />
                </TouchableOpacity>
            </View>
        </View>
    )
}

export default memo(MessageInputBar)

const styles = StyleSheet.create({
    container: {
        paddingVertical: 10,
        paddingHorizontal: 10,
        backgroundColor: colors.white,
        // backgroundColor: 'red'
    },
    rowBetween: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    inputContainer: {
        width: '100%',
        borderRadius: 100,
        backgroundColor: colors.grey8,
        flexDirection: 'row',
        overflow: 'hidden',
        paddingHorizontal: 10,
    },
    plusIcon: {
        width: 30,
        height: 30,
        bottom: -1,
    },
    input: {
        flex: 1,
        minHeight: 50,
        maxHeight: 60,
        margin: 0,
        paddingTop: 0,
        paddingBottom: 0,
        fontFamily: fonts.regular,
        fontSize: 12,
        color: colors.black,
        marginHorizontal: 10,
        textAlignVertical: 'center',
        // backgroundColor: 'pink'
    },
    sendButton: {
        paddingHorizontal: 10,
        justifyContent: 'center',
        // backgroundColor: 'red'
    },
    sendIcon: {
        width: 25,
        height: 25
    }
})
