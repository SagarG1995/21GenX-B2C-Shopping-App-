import { View, StyleSheet } from 'react-native'
import React, { memo, useCallback } from 'react'
import { BottomSheetFlatList } from '@gorhom/bottom-sheet'
import { useAppSelector } from '../../../redux/store';
import FilterRightOptions from './FilterRightOptions';
import { colors } from '../../../shared/constants/colors';
import { FilterKey } from '../filterSearchSlice';
import { prices } from '../../../shared/constants/listFilterOptions';

const FilterRightMenu = () => {

    const { selectedLeftFilter, filters } = useAppSelector(state => state.filtersearch);

    const data: any[] = selectedLeftFilter as FilterKey === 'category' ? filters?.category
        : selectedLeftFilter as FilterKey === 'gender' ? filters?.gender
            : selectedLeftFilter as FilterKey === 'brand' ? filters?.brand
                : selectedLeftFilter as FilterKey === 'price' ? prices : []

    const renderItem = useCallback(({ item }: any) => {
        return (
            <FilterRightOptions data={item} />
        )
    }, [])

    return (
        <View style={styles.container}>
            <BottomSheetFlatList
                data={data}
                keyExtractor={(item,) => item?._id ?? item?.slug ?? item?.name ?? ''}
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