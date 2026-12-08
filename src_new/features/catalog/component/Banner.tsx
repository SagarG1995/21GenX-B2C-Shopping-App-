import { View, StyleSheet } from 'react-native'
import React, { FC, memo, useCallback, useEffect, useState } from 'react'
import { getBannerData } from '../catalogApi'
import { useRoute } from '@react-navigation/native'
import CacheImage from '../../../shared/component/CacheImage'
import { useImageAspectRatio } from '../../../shared/hooks/useImageAspectRatio'
import { SCREEN_WIDTH } from '../../../shared/constants/dimensions'

interface Banner {

}

const Banner: FC<Banner> = ({

}) => {
    const route = useRoute<any>()
    const params = route?.params
    const category_slug = params?.category_slug
    const child_category_slug = params?.child_category_slug
    const country_id = params?.country_id || ''
    const award_id = params?.award_id || ''
    const award_slug = params?.award_slug
    const utility_tag = params?.utility_tag || ''

    const [banner, setBanner] = useState('')
    const aspectRatio = useImageAspectRatio(banner) || 16 / 9

    const getBanner = useCallback(async () => {

        const type = (category_slug ?? child_category_slug) ? 'category' : country_id ? 'country' : award_id ? 'award' : utility_tag ? 'utility' : ''
        const data = {
            category_slug: category_slug ?? child_category_slug,
            country_id: country_id,
            award_id: award_id ?? award_slug,
            utility_tag: utility_tag
        }
        const res = await getBannerData({
            type: type,
            data: data
        })
        if (res?.success) {
            setBanner(res?.data?.mobile_banner ?? res?.data?.category_banner)
        }

    }, [award_id, award_slug, category_slug, child_category_slug, country_id, utility_tag])

    useEffect(() => {
        getBanner()
    }, [getBanner])

    if (!banner) { return null }

    return (
        <View style={[styles.container]}>
            <CacheImage
                uri={banner}
                style={[styles.image, { aspectRatio }]}
                resizeMode='contain'
                showSkeleton
            />
        </View>
    )
}

export default memo(Banner)

const styles = StyleSheet.create({
    container: {
        width: SCREEN_WIDTH - 30,
        minHeight: 50,
        // maxHeight: 150,
        alignSelf: 'center',
        borderRadius: 8,
        overflow: 'hidden',
        marginBottom: 20
    },
    image: {
        width: '100%',
    }
})