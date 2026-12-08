import { Text, TouchableOpacity, StyleSheet, View, ActivityIndicator } from 'react-native'
import React, { memo } from 'react'
import { colors } from '../../../shared/constants/colors'
import { SCREEN_WIDTH } from '../../../shared/constants/dimensions'
import { fonts } from '../../../shared/constants/fonts'
import CacheImage from '../../../shared/component/CacheImage'

const FileBubble = ({
    data,
    displayTime,
    onImagePress,
    isMessageOwner
}: any) => {

    const isUploading = data?.uploading;
    const isFailed = data?.failed;

    return (
        <TouchableOpacity
            activeOpacity={0.8}
            disabled={isUploading}
            style={[styles.container, styles.cardContainer, isMessageOwner ? styles.ownerContainer : styles.receiverContainer]}
            onPress={() => onImagePress?.(data.url)}
        >
            <View style={styles.imageWrapper}>
                <CacheImage
                    uri={data?.url}
                    style={{ aspectRatio: 1, opacity: isUploading ? 0.5 : 1 }}
                    resizeMode="contain"
                />

                {isUploading && (
                    <View style={styles.overlay}>
                        <View style={styles.loaderCircle}>
                            <ActivityIndicator size="small" color={colors.white} />
                        </View>
                    </View>
                )}

                {isFailed && (
                    <View style={styles.overlay}>
                        <Text style={styles.failedText}>Failed to send{'\n'}tap to retry</Text>
                    </View>
                )}
            </View>

            <Text style={[styles.time, styles.mt_5, { textAlign: 'right' }]}>
                {isUploading ? 'Sending...' : displayTime}
            </Text>
        </TouchableOpacity>
    )
}

export default memo(FileBubble)

const styles = StyleSheet.create({
    container: { marginVertical: 4, overflow: 'hidden' },
    ownerContainer: { alignSelf: 'flex-end' },
    receiverContainer: { alignSelf: 'flex-start' },
    cardContainer: {
        padding: 10,
        borderWidth: 1,
        borderColor: colors.grey8,
        alignSelf: 'flex-start',
        borderRadius: 10,
        width: SCREEN_WIDTH * 0.8
    },
    imageWrapper: { position: 'relative' },
    overlay: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'center',
        alignItems: 'center',
    },
    loaderCircle: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: 'rgba(0,0,0,0.45)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    failedText: {
        color: colors.white,
        fontFamily: fonts.medium,
        fontSize: 11,
        textAlign: 'center',
        backgroundColor: 'rgba(0,0,0,0.6)',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 6,
    },
    time: { fontFamily: fonts.medium, fontSize: 10, color: colors.black2, marginLeft: 4 },
    ml_5: { marginLeft: 5 },
    mt_3: { marginTop: 3 },
    mt_5: { marginTop: 5 },
    mt_10: { marginTop: 10 },
})