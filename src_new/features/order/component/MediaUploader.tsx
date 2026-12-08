import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView } from 'react-native'
import React, { FC, memo, useCallback, useState } from 'react'
import { icons } from '../../../shared/constants/icons'
import { colors } from '../../../../src/utils/colors'
import { fonts } from '../../../shared/constants/fonts'
import ImageCropPicker from 'react-native-image-crop-picker'
import { nf } from '../../../shared/constants/scale'
import CacheImage from '../../../shared/component/CacheImage'
import { useAppDispatch } from '../../../redux/store'
import { setFeedbackMedia } from '../orderSlice'

interface MediaUploader {
    media?: Array<any>
}

const MediaUploader: FC<MediaUploader> = ({
    // media = []
}) => {

    const dispatch = useAppDispatch()
    const [images, setImages] = useState<any[]>([])
    const [video, setVideo] = useState<any>(null)
    const [videoError, setVideoError] = useState('')

    const addPhotos = useCallback(() => {
        ImageCropPicker.openPicker({
            width: 300,
            height: 400,
            mediaType: 'photo',
            multiple: true,
            maxFiles: 4,
            cropping: false,
            includeExif: false,
            includeBase64: false,
            compressImageQuality: 0.8,
            forceJpg: true,
        }).then((img: any) => {
            setImages(prev => {
                // 1. age koto ache + notun koto asche
                const remainingSlots = 4 - prev.length;
                if (remainingSlots <= 0) {
                    console.log('Already 4 images selected');
                    return prev;
                }
                const imagesToAdd = img.slice(0, remainingSlots);
                dispatch(setFeedbackMedia({ type: 'image', media: [...prev, ...imagesToAdd] }))
                return [...prev, ...imagesToAdd];
            });
        }).catch(err => {
            console.log(err);
        })
    }, [dispatch])

    const addVideos = useCallback(() => {
        setVideoError('')
        ImageCropPicker.openPicker({
            width: 300,
            height: 400,
            mediaType: 'video',
            maxFiles: 1
        }).then((vid: any) => {
            if (vid?.duration <= 60000) {
                setVideo(vid)
                dispatch(setFeedbackMedia({ type: 'video', media: vid }))
            } else {
                setVideoError("Video duration must be less than or 1 min.")
            }
        }).catch(err => {
            console.log(err);
        })
    }, [dispatch])

    const removeMedia = useCallback((type: string, index?: number) => {
        if (type === 'image') {
            setImages(prev => {
                dispatch(setFeedbackMedia({ type: 'image', media: prev?.filter((_, i) => i !== index) }))
                return prev?.filter((_, i) => i !== index)
            })
        }
        if (type === 'video') {
            dispatch(setFeedbackMedia({ type: 'video', media: null }))
            setVideo(null)
        }
    }, [dispatch])

    return (
        <View style={styles.container}>
            <View style={styles.buttonContainer}>
                <TouchableOpacity style={[styles.button, images.length >= 4 && { opacity: 0.5 }]} onPress={addPhotos} disabled={images.length >= 4}>
                    <Image source={icons.camera} style={styles.icon} resizeMode='contain' />
                    <View style={{ paddingLeft: 10 }}>
                        <Text style={styles.label1}>Add photos</Text>
                        <Text style={styles.label2}>(Up to 4)</Text>
                    </View>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.button, video && { opacity: 0.5 }]} onPress={addVideos} disabled={!!video}>
                    <Image source={icons.video} style={styles.icon} resizeMode='contain' />
                    <View style={{ paddingLeft: 10 }}>
                        <Text style={styles.label1}>Add a video</Text>
                        <Text style={styles.label2}>(1 min)</Text>
                    </View>
                </TouchableOpacity>
            </View>
            {
                videoError &&
                <Text style={styles.error}>{videoError}</Text>
            }
            {
                images?.length > 0 &&
                <View style={{ marginTop: 20 }}>
                    <Text style={[styles.label1]}>Selected Images:</Text>
                    <ScrollView nestedScrollEnabled horizontal style={{ marginTop: 10 }} contentContainerStyle={{ paddingVertical: 10, gap: 15 }}>
                        {
                            images?.map((item, index) =>
                                <View key={item?.path} style={styles.imageContainer}>
                                    <TouchableOpacity style={styles.deleteMediaButton} onPress={() => removeMedia('image', index)}>
                                        <Image source={icons.cross2} resizeMode='contain' style={styles.cancelIcon} />
                                    </TouchableOpacity>
                                    <CacheImage
                                        uri={'file://' + item?.path}
                                        resizeMode='contain'
                                        style={styles.image}
                                    />
                                </View>
                            )
                        }
                    </ScrollView>
                </View>
            }
            {
                video &&
                <View style={{ marginTop: 20 }}>
                    <Text style={[styles.label1]}>Selected Video:</Text>
                    <View style={[styles.imageContainer, { marginTop: 15 }]}>
                        <TouchableOpacity style={styles.deleteMediaButton} onPress={() => removeMedia('video')}>
                            <Image source={icons.cross2} resizeMode='contain' style={styles.cancelIcon} />
                        </TouchableOpacity>
                        <Image
                            source={icons.video}
                            resizeMode='contain'
                            style={styles.image}
                        />
                    </View>
                    <Text style={[styles.label2]}>{video?.filename}</Text>
                </View>
            }
        </View>
    )
}

export default memo(MediaUploader)

const styles = StyleSheet.create({
    container: {
        marginTop: 20
    },
    buttonContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 15,
    },
    button: {
        flex: 1,
        paddingVertical: 8,
        paddingHorizontal: 10,
        borderRadius: 10,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.grey6
    },
    icon: {
        width: 30,
        height: 30
    },
    label1: {
        fontFamily: fonts.medium,
        fontSize: 12,
        color: colors.black
    },
    label2: {
        fontFamily: fonts.regular,
        fontSize: 10,
        color: colors.black
    },
    error: {
        fontFamily: fonts.regular,
        fontSize: nf(12),
        color: colors.red1,
        textAlign: 'center',
        marginTop: 10
    },
    imageContainer: {
        width: 100,
        height: 100,
        justifyContent: 'center',
        alignItems: 'center',
        borderColor: colors.grey6,
        borderWidth: 1
    },
    image: {
        width: '90%',
        height: '90%'
    },
    deleteMediaButton: {
        width: 30,
        height: 30,
        borderRadius: 20,
        position: 'absolute',
        right: -10,
        top: -10,
        zIndex: 1,
        justifyContent: 'center',
        alignItems: 'center',

    },
    cancelIcon: {
        width: 30,
        height: 30
    }
})