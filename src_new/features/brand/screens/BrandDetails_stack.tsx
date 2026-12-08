import { View, StyleSheet } from 'react-native'
import React, { useCallback, useEffect, useState } from 'react'
import { useRoute } from '@react-navigation/native'
import { addToRecentViewBrand, getBrandCMSData } from '../brandApi'
import Header from '../component/Header'
import { useAppSelector } from '../../../redux/store'
import CacheImage from '../../../shared/component/CacheImage'
import { useImageAspectRatio } from '../../../shared/hooks/useImageAspectRatio'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../../shared/constants/dimensions'
import { colors } from '../../../shared/constants/colors'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import HomeTab from '../component/HomeTab'
import ProductTab from '../component/ProductTab'
import TabButton from '../component/TabButton_stack'

const Tab = createMaterialTopTabNavigator();

const BrandDetails = () => {

    const route = useRoute<any>()
    const brand_slug = route?.params?.brand_slug;
    const showProduct = route?.params?.show_product
    const { isLoggedIn } = useAppSelector(state => state?.auth)

    const [banner, setBanner] = useState('')
    const aspectRatio = useImageAspectRatio(banner) || 1

    const getCms = useCallback(async () => {
        const res = await getBrandCMSData(brand_slug)
        if (res?.success) {
            setBanner(res?.data?.data?.brand_banner)
            if (isLoggedIn)
                addToRecentViewBrand(res?.data?.data?.brand_id)
        }
    }, [brand_slug, isLoggedIn])


    useEffect(() => {
        getCms()
    }, [getCms])


    const renderTabBar = (props: any) => <TabButton {...props} />;

    return (
        <View style={styles.container}>
            <Header />
            <View style={styles.bannerContainer}>
                <CacheImage
                    uri={banner}
                    resizeMode='contain'
                    style={[styles.banner, { aspectRatio }]}
                />
            </View>
            <Tab.Navigator
                // detachInactiveScreens={false}
                screenOptions={{
                    lazy: true,
                    swipeEnabled: false,
                }}
                tabBar={renderTabBar}
                initialRouteName={showProduct ? 'Products' : 'Home'}
            >
                <Tab.Screen
                    name="Home"
                    component={HomeTab}
                    initialParams={{
                        brandSlug: brand_slug,
                    }}
                />
                {/* {() => (
                        <HomeTab
                            brandSlug={brand_slug}
                        />
                    )}
                </Tab.Screen> */}

                <Tab.Screen
                    name="Products"
                    component={ProductTab}
                    initialParams={{
                        brandSlug: brand_slug,
                    }}
                />
                {/* {() => (
                        <ProductTab
                            brandSlug={brand_slug}
                        />
                    )}
                </Tab.Screen> */}
            </Tab.Navigator>
        </View>
    )
}

export default BrandDetails

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.bgcolor
    },
    bannerContainer: {
        width: SCREEN_WIDTH,
        maxHeight: SCREEN_HEIGHT * 0.16,
        overflow: 'hidden'
    },
    banner: {
        width: '100%'
    },
})