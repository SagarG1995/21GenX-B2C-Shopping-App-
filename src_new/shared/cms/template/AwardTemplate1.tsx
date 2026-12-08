import { View, StyleSheet, FlatList, TouchableOpacity } from 'react-native'
import React, { FC, memo, useCallback, useEffect, useRef, useState } from 'react'
import { useAppSelector } from '../../../redux/store'
import HeadingSection from '../component/HeadingSection'
import CacheImage from '../../component/CacheImage'
import { SCREEN_WIDTH } from '../../constants/dimensions'
import { colors } from '../../constants/colors'
import { useImageAspectRatio } from '../../hooks/useImageAspectRatio'
import { ms } from '../../constants/scale'
import { getRandomProduct } from '../../../features/home/homeApi'
import HorizontalProductView from '../../component/HorizontalProductView'

interface AwardTemplate1Interface {
    sectionId?: string
}

const AwardTemplate1: FC<AwardTemplate1Interface> = ({
    sectionId = ''
}) => {

    const { cmsData } = useAppSelector(state => state.home)
    const awardTemplate1 = cmsData?.[sectionId]

    const selectedAward = useRef<any>(awardTemplate1?.awards?.[0] || null)
    const awardAspectRatio = useImageAspectRatio(awardTemplate1?.awards?.[0]?.image) || 1;
    const [productList, setProductList] = useState(awardTemplate1?.productList || [])

    useEffect(() => {
        // console.log(awardTemplate1);

        if (awardTemplate1?.productList?.length) {
            selectedAward.current = awardTemplate1?.awards?.[0]
            setProductList(awardTemplate1.productList)
        }
    }, [awardTemplate1])


    const getProducts = (brand_id: string) => {
        getRandomProduct('awards', brand_id).then(res => {
            if (res?.success) {
                setProductList(res?.data?.productList || [])
            }
        })
    }

    const onPressAward = useCallback((data: any) => {
        selectedAward.current = data
        getProducts(data?._id)
    }, [selectedAward])


    const renderItem = useCallback(({ item }: any) => {
        return (
            <TouchableOpacity style={[styles.awardCard, selectedAward?.current?._id === item?._id && styles.selectedAwardCard]} onPress={() => onPressAward(item)}>
                <CacheImage
                    uri={item?.image}
                    style={[styles.brandImage, { aspectRatio: awardAspectRatio }]}
                    resizeMode="contain"
                />
            </TouchableOpacity>
        )
    }, [awardAspectRatio, onPressAward])


    const separator = () => <View style={styles.separator} />

    return (
        <View style={styles.container}>
            <HeadingSection
                heading={awardTemplate1?.subHeading}
                subHeading={awardTemplate1?.heading}
                headingStyle={{
                    textTransform: 'uppercase'
                }}
            />
            <FlatList
                data={awardTemplate1?.awards}
                keyExtractor={(item, index) => item?._id + index}
                renderItem={renderItem}
                horizontal
                ItemSeparatorComponent={separator}
                style={{
                    marginTop: 25,
                }}
                contentContainerStyle={styles.listContainerStyle}
                windowSize={4}
                initialNumToRender={4}
                maxToRenderPerBatch={4}
                removeClippedSubviews
                showsHorizontalScrollIndicator={false}
                extraData={selectedAward}
            />

            <HorizontalProductView
                data={productList}
                listStyle={{ marginTop: ms(15) }}
                listContainerStyle={{ paddingHorizontal: ms(15) }}
            />

        </View>
    )
}

export default memo(AwardTemplate1)

const styles = StyleSheet.create({
    container: {

    },
    listContainerStyle: {
        flexGrow: 1,
        paddingHorizontal: ms(15),
    },
    awardCard: {
        borderRadius: 10,
        width: SCREEN_WIDTH * 0.15,
        backgroundColor: colors.white,
        justifyContent: 'center',
        overflow: 'hidden'
    },
    selectedAwardCard: {
        borderColor: colors.grey1,
        borderWidth: 2,
        borderRadius: 20
    },
    brandImage: {
        width: '100%'
    },
    separator: {
        marginRight: ms(8)
    },
    productCard: {
        width: (SCREEN_WIDTH - ms(45)) / 2,
        borderRadius: 10,
        overflow: 'hidden'
    },
    productImage: {
        width: '100%'
    },
})
