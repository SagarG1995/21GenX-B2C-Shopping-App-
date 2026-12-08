import { View, Text, StyleSheet, TouchableOpacity } from 'react-native'
import React, { memo } from 'react'
import { colors } from '../../../shared/constants/colors'
import { fonts } from '../../../shared/constants/fonts'
import { nf } from '../../../shared/constants/scale'
import { useAppDispatch, useAppSelector } from '../../../redux/store'
import { setSelectedSearchProductLeftFilter } from '../filterSearchSlice'

const FilterLeftMenu = () => {

    const dispatch = useAppDispatch()
    const { selectedLeftFilter, selectedFilters, filters } = useAppSelector(state => state.filtersearch);
    const is_category = selectedLeftFilter === 'category'
    const is_gender = selectedLeftFilter === 'gender'
    const is_brand = selectedLeftFilter === 'brand'
    const is_price = selectedLeftFilter === 'price'

    const has_categories = filters?.category?.length > 0
    const has_genders = filters?.gender?.length > 1
    const has_brands = filters?.brand?.length > 0

    // console.log(has_categories, selectedLeftFilter);


    return (
        <View style={styles.container}>
            {
                has_categories &&
                <TouchableOpacity style={[styles.menu]} onPress={() => dispatch(setSelectedSearchProductLeftFilter('category'))}>
                    {
                        is_category &&
                        <View style={[styles.activeBorder]} />
                    }
                    <Text style={styles.menuLabel}>Categories</Text>
                    {
                        selectedFilters?.category?.length > 0 &&
                        <View style={styles.counter}>
                            <Text style={styles.counterLabel}>{selectedFilters?.category?.length > 10 ? '10+' : selectedFilters?.category?.length}</Text>
                        </View>
                    }
                </TouchableOpacity>
            }
            {
                has_genders &&
                <TouchableOpacity style={[styles.menu]} onPress={() => dispatch(setSelectedSearchProductLeftFilter('gender'))}>
                    {
                        is_gender &&
                        <View style={[styles.activeBorder]} />
                    }
                    <Text style={styles.menuLabel}>Gender</Text>
                    {
                        selectedFilters?.gender?.length > 0 &&
                        <View style={styles.counter}>
                            <Text style={styles.counterLabel}>{selectedFilters?.gender?.length > 10 ? '10+' : selectedFilters?.gender?.length}</Text>
                        </View>
                    }
                </TouchableOpacity>
            }
            {
                has_brands &&
                <TouchableOpacity style={[styles.menu,]} onPress={() => dispatch(setSelectedSearchProductLeftFilter('brand'))}>
                    {
                        is_brand &&
                        <View style={[styles.activeBorder]} />
                    }
                    <Text style={styles.menuLabel}>Brand</Text>
                    {
                        selectedFilters?.brand?.length > 0 &&
                        <View style={styles.counter}>
                            <Text style={styles.counterLabel}>{selectedFilters?.brand?.length > 10 ? '10+' : selectedFilters?.brand?.length}</Text>
                        </View>
                    }
                </TouchableOpacity>
            }
            <TouchableOpacity style={[styles.menu,]} onPress={() => dispatch(setSelectedSearchProductLeftFilter('price'))}>
                {
                    is_price &&
                    <View style={[styles.activeBorder]} />
                }
                <Text style={styles.menuLabel}>Price</Text>
                {
                    selectedFilters?.price?.length > 0 &&
                    <View style={styles.counter}>
                        <Text style={styles.counterLabel}>{selectedFilters?.price?.length > 10 ? '10+' : selectedFilters?.price?.length}</Text>
                    </View>
                }
            </TouchableOpacity>
        </View>
    )
}

export default memo(FilterLeftMenu)

const styles = StyleSheet.create({
    container: {
        flex: 0.35,
    },
    activeBorder: {
        width: 4,
        height: '100%',
        backgroundColor: colors.black,
        borderTopRightRadius: 4,
        borderBottomRightRadius: 4
    },
    menu: {
        height: 40,
        flexDirection: 'row',
        alignItems: 'center',
    },
    activeMenu: {
        borderLeftWidth: 3,
        borderLeftColor: colors.black,
        paddingLeft: 8
    },
    menuLabel: {
        flex: 1,
        fontFamily: fonts.medium,
        fontSize: nf(13),
        color: colors.black,
        marginLeft: 8
    },
    submenu: {
        height: 32,
        justifyContent: 'center',
        marginTop: 8,
        marginLeft: 12,
        // backgroundColor: 'pink'
    },
    sublabel: {
        fontFamily: fonts.regular,
        fontSize: nf(10),
        color: colors.black,
    },
    activeSubLabel: {
        fontFamily: fonts.bold,
    },
    counter: {
        width: 20,
        height: 20,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors.black,
        marginRight: 5
    },
    counterLabel: {
        fontFamily: fonts.regular,
        fontSize: nf(10),
        color: colors.white
    }
})