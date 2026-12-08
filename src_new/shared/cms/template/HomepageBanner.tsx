import { StyleSheet, TouchableOpacity, Linking } from 'react-native'
import React, { FC, memo, useCallback } from 'react'
import CacheImage from '../../component/CacheImage'
import { useAppSelector } from '../../../redux/store'
import { useImageAspectRatio } from '../../hooks/useImageAspectRatio'
import { SCREEN_WIDTH } from '../../constants/dimensions'
import { showToast } from '../../utils/toastConfig'

interface HomepageBannerInterface {
    sectionId?: string
}

const HomepageBanner: FC<HomepageBannerInterface> = ({
    sectionId = ''
}) => {

    const { cmsData } = useAppSelector(state => state.home)
    const homepageBanner = cmsData?.[sectionId]
    const aspectRatio = useImageAspectRatio(homepageBanner?.data?.mob_image || '') || 1

    const onPress = useCallback(async () => {
        const url = homepageBanner?.data?.redirect_url
        if (!url) return
        const res = await Linking.canOpenURL(url)
        if (res) {
            Linking.openURL(url)
        } else {
            showToast("Cannot Open The Page. We are Working On It.")
        }
    }, [homepageBanner])

    return (
        <TouchableOpacity style={styles.container} onPress={onPress}>
            {
                homepageBanner?.data?.mob_image &&
                <CacheImage
                    uri={homepageBanner?.data?.mob_image}
                    style={[styles.image, { aspectRatio }]}
                    resizeMode="contain"
                />
            }
        </TouchableOpacity>
    )
}

export default memo(HomepageBanner)

const styles = StyleSheet.create({
    container: {
        width: (SCREEN_WIDTH - 30),
        alignSelf: 'center',
        // backgroundColor: 'pink'
    },
    image: {
        width: '100%',
        borderRadius: 10
    }
})
