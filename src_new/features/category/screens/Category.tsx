import { View, StyleSheet, FlatList, TouchableOpacity } from 'react-native'
import React, { useCallback, useEffect, useState } from 'react'
import { colors } from '../../../shared/constants/colors'
import Header from '../component/Header'
import { useNavigation, useRoute } from '@react-navigation/native'
import ShopMenu from '../component/ShopMenu'
import { useAppSelector } from '../../../redux/store'
import { getCategoryContent } from '../categoryApi'
import HeadingSection from '../../../shared/cms/component/HeadingSection'
import CacheImage from '../../../shared/component/CacheImage'
import { useImageAspectRatio } from '../../../shared/hooks/useImageAspectRatio'
import { ms } from '../../../shared/constants/scale'
import { SCREEN_WIDTH } from '../../../shared/constants/dimensions'
import DynamicGridSection from '../component/DynamicGridSection'
import CategorySkeleton from '../../../shared/skeleton/CategorySkeleton'
import { recordClevertapEvent } from '../../../shared/clevertap/events'

const Category = () => {

    const navigation = useNavigation<any>()
    const route = useRoute<any>()
    const category_slug = route?.params?.category_slug
    const { parentCategoryMenu } = useAppSelector(state => state?.category)


    const [loading, setLoading] = useState(false)
    const [selectedMenu, setSelectedMenu] = useState(category_slug ?? parentCategoryMenu?.[0]?.slug);
    const [innovation, setInnovation] = useState<any>(null)
    const [categoryData, setCategoryData] = useState<any>([])

    const aspectRatio = useImageAspectRatio(innovation?.img_url) || 1

    const getCategoryData = useCallback(async () => {
        setLoading(true)
        const res = await getCategoryContent(selectedMenu)
        setLoading(false)
        if (res?.success) {
            const parent = res?.data?.parentCategories[0] ?? []
            if (parent?.innovative_banner?.product_url) {
                const split_array = parent?.innovative_banner?.product_url.split('/')
                const product_id = split_array[split_array.length - 1]
                setInnovation({ ...parent?.innovative_banner, product_id: product_id })
            }
            setCategoryData(parent?.subCategories ?? [])
        }
    }, [selectedMenu])

    useEffect(() => {
        getCategoryData()
        recordClevertapEvent('category_viewed', { category_slug: selectedMenu })
    }, [getCategoryData, selectedMenu])



    const header = useCallback(() => {
        return (
            <>
                <HeadingSection
                    heading='Design of the week'
                    subHeading='Innovation'
                />
                <TouchableOpacity style={styles.innvImageContainer} onPress={() => navigation.navigate('productdetails', { product_id: innovation?.product_id })}>
                    <CacheImage
                        uri={innovation?.img_url}
                        style={[styles.innvImage, { aspectRatio }]}
                        resizeMode='contain'
                    />
                </TouchableOpacity>
            </>
        )
    }, [innovation, aspectRatio, navigation])

    const renderItem = useCallback(({ item }: any) => {
        return (
            <DynamicGridSection data={item} />
        )
    }, [])

    const separator = useCallback(() => {
        return (
            <View style={styles.separator} />
        )
    }, [])

    return (
        <View style={styles.container}>
            <Header />
            <ShopMenu
                selectedMenu={selectedMenu}
                onPressMenu={(menu) => setSelectedMenu(menu)}
            />
            {
                loading ?
                    <CategorySkeleton />
                    :
                    <FlatList
                        data={categoryData}
                        keyExtractor={(_, i) => i + ''}
                        renderItem={renderItem}
                        ListHeaderComponent={header}
                        style={{
                            marginTop: 20
                        }}
                        contentContainerStyle={styles.listContainer}
                        ItemSeparatorComponent={separator}
                    />
            }
        </View>
    )
}

export default Category

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.bgcolor
    },
    innvImageContainer: {
        width: SCREEN_WIDTH - 30,
        minHeight: 50,
        borderRadius: 10,
        overflow: 'hidden',
        marginTop: 15,
        marginBottom: 25
    },
    innvImage: {
        width: '100%'
    },
    listContainer: {
        flexGrow: 1,
        paddingHorizontal: ms(15),
        paddingBottom: ms(40)
    },
    separator: {
        marginTop: ms(30)
    }
})