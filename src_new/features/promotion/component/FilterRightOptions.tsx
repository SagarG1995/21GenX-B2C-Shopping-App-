import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native'
import React, { FC, memo } from 'react'
import { ms, nf } from '../../../shared/constants/scale'
import { fonts } from '../../../shared/constants/fonts'
import { colors } from '../../../shared/constants/colors'
import { icons } from '../../../shared/constants/icons'
import { useAppDispatch, useAppSelector } from '../../../redux/store'
import { FilterKey, togglePromotionFilterValue } from '../promotionSlice'
// import CacheImage from '../../../shared/component/CacheImage'

interface FilterRightOptions {
    data?: any
}

const FilterRightOptions: FC<FilterRightOptions> = ({
    data
}) => {
    // console.log(data);
    const dispatch = useAppDispatch()
    const { selectedLeftPromotionFilter, selectedPromotionFilters, } = useAppSelector(state => state.promotion);

    const selectedValues = selectedPromotionFilters?.[selectedLeftPromotionFilter as FilterKey]
    // console.log(selectedFilters);

    const onPress = () => {
        if (selectedLeftPromotionFilter === 'category') {
            dispatch(togglePromotionFilterValue({ key: 'category', value: data?.slug ?? data?.category_slug }))
        }
        if (selectedLeftPromotionFilter === 'brand') {
            dispatch(togglePromotionFilterValue({ key: 'brand', value: data?.slug }))
        }
        if (selectedLeftPromotionFilter === 'award') {
            dispatch(togglePromotionFilterValue({ key: 'award', value: data?.slug }))
        }
        if (selectedLeftPromotionFilter === 'country') {
            dispatch(togglePromotionFilterValue({ key: 'country', value: data?.slug }))
        }
        if (selectedLeftPromotionFilter === 'utility') {
            dispatch(togglePromotionFilterValue({ key: 'utility', value: data?.utility_tag }))
        }
        if (selectedLeftPromotionFilter === 'price') {
            dispatch(togglePromotionFilterValue({ key: 'price', value: data?.value }))
        }
    }

    return (
        <View style={styles.container}>
            <TouchableOpacity style={styles.button} onPress={onPress}>
                <Image source={selectedValues?.includes(data?.category_slug ?? data?.slug ?? data?.utility_tag ?? data?.value) ? icons.checkboxactive : icons.checkboxinactive} style={styles.icon} resizeMode='contain' />
                {/* <CacheImage uri={data?.image ?? data?.category_img} resizeMode='cover' style={styles.image} /> */}
                <Text style={styles.label} numberOfLines={1}>{data?.utility_tag ?? data?.name ?? data?.award_name ?? data?.country ?? data?.category_name ?? data?.label}</Text>
            </TouchableOpacity>
        </View>
    )
}

export default memo(FilterRightOptions)

const styles = StyleSheet.create({
    container: {
        // backgroundColor: 'red'
    },
    button: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: ms(10),
        gap: 5
    },
    label: {
        fontFamily: fonts.regular,
        fontSize: nf(12),
        color: colors.black,
    },
    icon: {
        width: 20,
        height: 20
    },
    image: {
        width: 20,
        height: 20,
        borderRadius: 10
    }
})