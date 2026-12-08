import { View, Text, StyleSheet, Modal, TouchableOpacity, BackHandler } from 'react-native'
import React, { FC, memo, useCallback, useEffect } from 'react'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../../shared/constants/dimensions'
import { colors } from '../../../shared/constants/colors'
import CacheImage from '../../../shared/component/CacheImage'
import { useImageAspectRatio } from '../../../shared/hooks/useImageAspectRatio'
import { nf } from '../../../shared/constants/scale'

interface FullScreenImageViewer {
    uri: string
    onClose?: () => void
}
const FullScreenImageViewer: FC<FullScreenImageViewer> = ({
    uri = '',
    onClose
}) => {

    const aspectRatio = useImageAspectRatio(uri) || 1

    const closeSheet = useCallback(() => {
        onClose?.()
        return true;
    }, [onClose]);

    useEffect(() => {
        const backHandler = BackHandler.addEventListener(
            'hardwareBackPress',
            closeSheet
        );
        return () => {
            backHandler.remove();
        };
    }, [closeSheet]);

    return (
        <Modal
            visible
            animationType="fade"
            transparent={true}
            style={styles.modal}
        >
            <View style={styles.container}>
                <View style={styles.content}>
                    <TouchableOpacity style={styles.closeBtn} onPress={closeSheet}>
                        <Text style={styles.cancel}>✖️</Text>
                    </TouchableOpacity>
                    <CacheImage
                        uri={uri}
                        style={[
                            styles.image,
                            { aspectRatio }
                        ]}
                        resizeMode='contain'
                    />
                </View>
            </View>
        </Modal>
    )
}

export default memo(FullScreenImageViewer)

const styles = StyleSheet.create({
    modal: {
    },
    container: {
        flex: 1,
        backgroundColor: colors.transparentBlack,
        justifyContent: 'center',
    },
    content: {
        alignItems: 'center',
        marginHorizontal: 15,
        borderRadius: 10,
    },
    image: {
        width: SCREEN_WIDTH - 30,
        borderRadius: 10,
        maxHeight: SCREEN_HEIGHT * 0.5
    },
    closeBtn: {
        width: 30,
        height: 30,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors.white,
        position: 'absolute',
        top: -40,
        right: 0,
        zIndex: 99,
    },
    cancel: {
        fontSize: nf(13),
        color: colors.black
    }
})