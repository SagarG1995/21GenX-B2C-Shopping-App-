import { View, StyleSheet } from 'react-native'
import React, { memo, useCallback } from 'react'
import { BottomSheetFlatList } from '@gorhom/bottom-sheet'
import { useAppSelector } from '../../../redux/store';
import FilterRightOptions from './FilterRightOptions';
import { colors } from '../../../shared/constants/colors';
import { FilterKey } from '../filterSlice';
import { gendersForProductList } from '../../profile/gender';
import { prices } from '../../../shared/constants/listFilterOptions';

const FilterRightMenu = () => {

    const { selectedLeftFilter } = useAppSelector(state => state.filter);
    const { allCateogries } = useAppSelector(state => state?.category)
    const { brands } = useAppSelector(state => state?.brand)
    const { awards } = useAppSelector(state => state?.award)
    const { country } = useAppSelector(state => state?.country)
    const { utilityMenu } = useAppSelector(state => state?.utility)


    const data: any[] = selectedLeftFilter as FilterKey === 'category' ?
        // selectedSubCategory?.subCategories
        allCateogries
        : selectedLeftFilter as FilterKey === 'gender' ? gendersForProductList
            : selectedLeftFilter as FilterKey === 'brand' ? brands
                : selectedLeftFilter as FilterKey === 'award' ? awards
                    : selectedLeftFilter as FilterKey === 'country' ? country
                        : selectedLeftFilter as FilterKey === 'utility' ? utilityMenu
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