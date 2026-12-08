/* eslint-disable react-hooks/exhaustive-deps */
import { View, StyleSheet } from 'react-native'
import React, { FC, useMemo } from 'react'
import { gestureHandlerRootHOC } from 'react-native-gesture-handler';
import { ImageZoom } from '@likashefqet/react-native-image-zoom';
import Modal from 'react-native-modal';
import { SCREEN_WIDTH } from '../../../shared/constants/dimensions';
import CustomButton from '../../../shared/component/CustomButton';
import { colors } from '../../../shared/constants/colors';

interface ImageZoomModalInterface {
    imageUri?: string,
    onClose?: () => void
}

const ImageZoomModal: FC<ImageZoomModalInterface> = ({
    imageUri,
    onClose
}) => {

    console.log(imageUri);


    const ModalContent = useMemo(
        () =>
            gestureHandlerRootHOC(() => (

                <View style={styles.content}>
                    <ImageZoom
                        uri={imageUri}
                        doubleTapScale={3}
                        isSingleTapEnabled
                        isDoubleTapEnabled
                        style={{ width: SCREEN_WIDTH, height: '100%' }}
                        resizeMode="contain"
                    />
                    <CustomButton
                        label="Close"
                        containerStyle={styles.button}
                        onPress={onClose}
                    />
                </View>
            )),
        [imageUri]
    );
    if (!imageUri) { return null; }
    return (
        <Modal
            key={imageUri}
            isVisible={!!imageUri}
            hasBackdrop={false}
            onBackdropPress={onClose}
            onBackButtonPress={onClose}
            style={{
                margin: 0,
            }}
        >
            <View style={styles.container}>
                <ModalContent />

            </View>
        </Modal>
    )
}

export default ImageZoomModal

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.white,
        justifyContent: 'center',
        alignItems: 'center'
    },
    content: {
        // padding: 10,
        // backgroundColor: colors.white
    },
    button: {
        position: 'absolute',
        bottom: 60,
        width: '90%',
        alignSelf: 'center',
    }
})
