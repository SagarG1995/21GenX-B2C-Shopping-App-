import { View, StyleSheet } from 'react-native'
import React, { memo, useCallback } from 'react'
import { BottomSheetFlatList } from '@gorhom/bottom-sheet'
import { useAppSelector } from '../../../redux/store';
import FilterRightOptions from './FilterRightOptions';
import { colors } from '../../../shared/constants/colors';
import { FilterKey } from '../promotionSlice';
import { prices } from '../../../shared/constants/listFilterOptions';

const FilterRightMenu = () => {

    const { selectedLeftPromotionFilter, promotionFilterLists } = useAppSelector(state => state.promotion);
    const { awards } = useAppSelector(state => state?.award)
    const { country } = useAppSelector(state => state?.country)
    const { utilityMenu } = useAppSelector(state => state?.utility)


    const data: any[] = selectedLeftPromotionFilter as FilterKey === 'category' ? promotionFilterLists?.category
        : selectedLeftPromotionFilter as FilterKey === 'gender' ? promotionFilterLists?.gender
            : selectedLeftPromotionFilter as FilterKey === 'brand' ? promotionFilterLists?.brand
                : selectedLeftPromotionFilter as FilterKey === 'award' ? awards
                    : selectedLeftPromotionFilter as FilterKey === 'country' ? country
                        : selectedLeftPromotionFilter as FilterKey === 'utility' ? utilityMenu
                            : selectedLeftPromotionFilter as FilterKey === 'price' ? prices : []

    const renderItem = useCallback(({ item }: any) => {
        return (
            <FilterRightOptions data={item} />
        )
    }, [])

    return (
        <View style={styles.container}>
            <BottomSheetFlatList
                data={data}
                keyExtractor={(item,) => item?._id + ''}
                renderItem={renderItem}
            />
        </View>
    )
}

export default memo(FilterRightMenu)

const styles = StyleSheet.create({
    container: {
        flex: 0.65,
        backgroundColor: colors.bgcolor,
        paddingLeft: 8
    }
})