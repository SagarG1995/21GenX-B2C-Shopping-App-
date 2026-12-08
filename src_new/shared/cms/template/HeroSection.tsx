import { Linking, StyleSheet } from 'react-native'
import React, { FC, memo } from 'react'
import FlatListImageCarousel from '../../component/FlatListImageCarousel'
import { useAppSelector } from '../../../redux/store'
import { SCREEN_WIDTH } from '../../constants/dimensions'
import { appDeeplinkUrl } from '../../../deeplink/config'

interface HeroSectionInterface {
    sectionId?: string
}

const HeroSection: FC<HeroSectionInterface> = ({
    sectionId = ''
}) => {

    const { cmsData } = useAppSelector(state => state.home)
    const heroSection = cmsData?.[sectionId]

    const onPress = async (data: any) => {
        if (data?.app_url) {
            const res = await Linking.canOpenURL(appDeeplinkUrl + data?.app_url)
            if (res) {
                Linking.openURL(appDeeplinkUrl + data?.app_url)
            }
        }
    }

    // if (!heroSection) { return null }
    return (
        <FlatListImageCarousel
            data={heroSection?.slider}
            autoPlay
            mode="vertical-stack"
            bannerWidth={SCREEN_WIDTH - 30}
            resizeMode="contain"
            containerStyle={styles.container}
            onPress={onPress}
        />
    )
}

export default memo(HeroSection)

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        // backgroundColor: 'red'
    }
})
