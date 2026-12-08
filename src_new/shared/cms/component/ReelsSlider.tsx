import {
    View,
    Text,
    FlatList,
    StyleSheet,
    TouchableOpacity,
    Image
} from 'react-native'

import React, {
    FC,
    memo,
    useCallback,
    useEffect,
    useRef,
    useState,
} from 'react'

import Modal from 'react-native-modal'
import Video from 'react-native-video'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useNavigation } from '@react-navigation/native'
import { SCREEN_HEIGHT } from '../../constants/dimensions'
import { colors } from '../../constants/colors'
import { fonts } from '../../constants/fonts'
import CacheImage from '../../component/CacheImage'
import { icons } from '../../constants/icons'
import { getProductDetails } from '../../../features/product/productApi'

interface ReelsSliderInterface {
    reels: any[]
    selectedReel?: Record<string, any>
    onClose?: () => void
}

const ReelsSlider: FC<ReelsSliderInterface> = ({ reels, onClose }) => {

    const navigation = useNavigation<any>()
    const insets = useSafeAreaInsets()
    const flatListRef = useRef<FlatList>(null)
    const videoRefs = useRef<Record<number, any>>({})

    const [currentIndex, setCurrentIndex] = useState(0)
    const [manuallyPaused, setManuallyPaused] = useState(false)
    const [progressPercent, setProgressPercent] = useState(0)
    const [loading, setLoading] = useState(false)
    const [productDetails, setProductDetails] = useState<any>(null)
    const [muted, setMuted] = useState(true)

    const currentIndexRef = useRef(0)
    const progressRef = useRef(0)
    const animFrameRef = useRef<number | null>(null)

    // Cleanup on unmount
    useEffect(() => {
        return () => {
            if (animFrameRef.current) {
                cancelAnimationFrame(animFrameRef.current)
            }
        }
    }, [])

    const getDetails = async (productId: string) => {
        if (!productId) return
        setLoading(true)
        const res = await getProductDetails(productId, false)
        setLoading(false)
        if (res?.success) {
            setProductDetails(res?.data?.[0] || null)
        }
    }

    // Stable handler — reads only refs, no stale closure risk
    const handleProgress = useCallback((
        index: number,
        currentTime: number,
        duration: number
    ) => {
        if (index !== currentIndexRef.current) return
        if (duration <= 0) return

        const pct = (currentTime / duration) * 100
        progressRef.current = pct

        if (animFrameRef.current) {
            cancelAnimationFrame(animFrameRef.current)
        }
        animFrameRef.current = requestAnimationFrame(() => {
            setProgressPercent(pct)
        })
    }, [])

    // Stable handler — resets progress when new video loads
    const handleLoad = useCallback((index: number, _duration: number) => {
        if (index !== currentIndexRef.current) return
        progressRef.current = 0
        setProgressPercent(0)
    }, [])

    const changeReel = useCallback(async (index: number) => {
        if (index < 0 || index >= reels.length) return

        // Update ref FIRST — before any setState — so in-flight callbacks
        // from the previous video are immediately blocked
        currentIndexRef.current = index

        setCurrentIndex(index)
        setManuallyPaused(false)
        setProductDetails(null)

        // Reset progress synchronously
        progressRef.current = 0
        setProgressPercent(0)
        if (animFrameRef.current) {
            cancelAnimationFrame(animFrameRef.current)
            animFrameRef.current = null
        }

        videoRefs.current[index]?.seek(0)

        const p_id = reels[index]?.productLinks?.[0]?.split('/')?.pop()
        if (p_id) {
            await getDetails(p_id)
        }
    }, [reels])

    useEffect(() => {
        if (reels?.length) {
            changeReel(0)
        }
    }, [changeReel, reels])

    const renderItem = useCallback(({ item, index }: any) => {
        const isActive = index === currentIndex
        const paused = !isActive || manuallyPaused

        return (
            <TouchableOpacity
                activeOpacity={1}
                style={styles.page}
                onPress={() => {
                    if (index === currentIndexRef.current) {
                        setManuallyPaused(p => !p)
                    }
                }}
            >
                <Video
                    ref={(ref) => { videoRefs.current[index] = ref }}
                    source={{ uri: item.video }}
                    style={styles.video}
                    resizeMode="contain"
                    repeat
                    muted={muted}
                    paused={paused}
                    playInBackground={false}
                    playWhenInactive={false}
                    onLoad={(e) => handleLoad(index, e.naturalSize?.width ? e.duration : 0)}
                    onProgress={(e) => {
                        if (!manuallyPaused) {
                            handleProgress(index, e.currentTime, e.seekableDuration)
                        }
                    }}
                />

                {paused && isActive && (
                    <View style={styles.circle}>
                        <Text style={styles.icon}>▶</Text>
                    </View>
                )}
            </TouchableOpacity>
        )
    }, [currentIndex, manuallyPaused, handleProgress, handleLoad, muted])

    return (
        <Modal
            isVisible
            style={{ margin: 0 }}
        >
            <View style={{ flex: 1 }}>

                <View style={[styles.timerContainer, { top: insets.top + 10 }]}>
                    <View style={[styles.timer, { width: `${progressPercent}%` }]} />
                </View>

                <TouchableOpacity
                    onPress={() => setMuted(!muted)}
                    style={[styles.muteButton, { top: insets.top + 20 }]}
                >
                    <Image source={muted ? icons.mute : icons.unmute} resizeMode='contain' style={{ width: 20, height: 20 }} />
                </TouchableOpacity>

                <TouchableOpacity
                    onPress={onClose}
                    style={[styles.closeButton, { top: insets.top + 20 }]}
                >
                    <Text style={styles.closeText}>ㄨ</Text>
                </TouchableOpacity>

                <FlatList
                    ref={flatListRef}
                    data={reels}
                    renderItem={renderItem}
                    keyExtractor={(item, i) => item?.video || `${i}`}
                    pagingEnabled
                    snapToInterval={SCREEN_HEIGHT}
                    snapToAlignment="start"
                    decelerationRate="fast"
                    disableIntervalMomentum
                    showsVerticalScrollIndicator={false}
                    onMomentumScrollEnd={(e) => {
                        const index = Math.round(
                            e.nativeEvent.contentOffset.y / SCREEN_HEIGHT
                        )
                        changeReel(index)
                    }}
                    extraData={currentIndex}
                    getItemLayout={(_, index) => ({
                        length: SCREEN_HEIGHT,
                        offset: SCREEN_HEIGHT * index,
                        index
                    })}
                />

                {!loading && productDetails && (
                    <TouchableOpacity style={styles.productViewContainer} onPress={() => {
                        onClose?.()
                        navigation.navigate("productdetails", { product_id: productDetails?._id })
                    }}>
                        <CacheImage
                            uri={productDetails?.product_images?.main_img}
                            style={styles.pImage}
                            resizeMode='cover'
                        />
                        <View style={{ flex: 1, paddingLeft: 10 }}>
                            <Text style={styles.pName}>
                                {productDetails?.item_name}
                            </Text>
                            <Text style={styles.pPrice}>
                                ₹{productDetails?.list_price}
                            </Text>
                        </View>
                    </TouchableOpacity>
                )}

            </View>
        </Modal>
    )
}

export default memo(ReelsSlider)

const styles = StyleSheet.create({
    page: {
        height: SCREEN_HEIGHT,
        backgroundColor: colors.black
    },
    video: {
        width: '100%',
        height: '100%'
    },
    timerContainer: {
        position: 'absolute',
        left: 12,
        right: 12,
        height: 4,
        zIndex: 99,
        borderRadius: 10,
        backgroundColor: '#555'
    },
    timer: {
        height: 4,
        borderRadius: 10,
        backgroundColor: colors.white
    },
    muteButton: {
        position: 'absolute',
        right: 60,
        width: 40,
        height: 40,
        zIndex: 100,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors.transparentWhite
    },
    closeButton: {
        position: 'absolute',
        right: 12,
        width: 40,
        height: 40,
        zIndex: 100,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors.transparentWhite
    },
    closeText: {
        color: colors.black
    },
    circle: {
        position: 'absolute',
        alignSelf: 'center',
        top: '45%',
        width: 70,
        height: 70,
        borderRadius: 40,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors.transparentBlack
    },
    icon: {
        color: colors.white,
        fontSize: 24
    },
    productViewContainer: {
        position: 'absolute',
        bottom: 40,
        width: '90%',
        alignSelf: 'center',
        flexDirection: 'row',
        padding: 10,
        borderRadius: 10,
        backgroundColor: colors.transparentBlack
    },
    pImage: {
        width: 40,
        height: 40,
        borderRadius: 6
    },
    pName: {
        color: colors.white,
        fontFamily: fonts.semiBold,
        fontSize: 13
    },
    pPrice: {
        color: colors.white,
        marginTop: 4,
        fontSize: 12
    }
})