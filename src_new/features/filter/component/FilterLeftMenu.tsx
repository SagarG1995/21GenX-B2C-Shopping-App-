import { View, Text, StyleSheet, TouchableOpacity } from 'react-native'
import React, { memo } from 'react'
import { colors } from '../../../shared/constants/colors'
import { fonts } from '../../../shared/constants/fonts'
import { nf } from '../../../shared/constants/scale'
import { useAppDispatch, useAppSelector } from '../../../redux/store'
import { setSelectedLeftFilter } from '../../filter/filterSlice'

const FilterLeftMenu = () => {

    const dispatch = useAppDispatch()
    const { selectedLeftFilter, selectedFilters } = useAppSelector(state => state.filter);
    const is_category = selectedLeftFilter === 'category'
    const is_gender = selectedLeftFilter === 'gender'
    const is_brand = selectedLeftFilter === 'brand'
    const is_price = selectedLeftFilter === 'price'
    const is_award = selectedLeftFilter === 'award'
    const is_country = selectedLeftFilter === 'country'
    const is_utility = selectedLeftFilter === 'utility'

    return (
        <View style={styles.container}>
            <TouchableOpacity style={[styles.menu]} onPress={() => dispatch(setSelectedLeftFilter('category'))}>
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
            <TouchableOpacity style={[styles.menu]} onPress={() => dispatch(setSelectedLeftFilter('gender'))}>
                {
                    is_gender &&
                    <View style={[styles.activeBorder]} />
                }
                <Text style={styles.menuLabel}>Gender</Text>
                {
                    selectedFilters?.gender?.length > 0 &&
                    <View style={styles.counter}>
                        <Text style={styles.counterLabel}>{selectedFilters?.category?.length > 10 ? '10+' : selectedFilters?.category?.length}</Text>
                    </View>
                }
            </TouchableOpacity>
            <TouchableOpacity style={[styles.menu,]} onPress={() => dispatch(setSelectedLeftFilter('brand'))}>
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
            <TouchableOpacity style={[styles.menu,]} onPress={() => dispatch(setSelectedLeftFilter('price'))}>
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
            <TouchableOpacity style={[styles.menu]} onPress={() => dispatch(setSelectedLeftFilter('award'))}>
                {
                    is_award &&
                    <View style={[styles.activeBorder]} />
                }
                <Text style={styles.menuLabel}>Awards</Text>
                {
                    selectedFilters?.award?.length > 0 &&
                    <View style={styles.counter}>
                        <Text style={styles.counterLabel}>{selectedFilters?.award?.length > 10 ? '10+' : selectedFilters?.award?.length}</Text>
                    </View>
                }
            </TouchableOpacity>
            <TouchableOpacity style={[styles.menu,]} onPress={() => dispatch(setSelectedLeftFilter('country'))}>
                {
                    is_country &&
                    <View style={[styles.activeBorder]} />
                }
                <Text style={styles.menuLabel}>Countries</Text>
                {
                    selectedFilters?.country?.length > 0 &&
                    <View style={styles.counter}>
                        <Text style={styles.counterLabel}>{selectedFilters?.country?.length > 10 ? '10+' : selectedFilters?.country?.length}</Text>
                    </View>
                }
            </TouchableOpacity>
            <TouchableOpacity style={[styles.menu,]} onPress={() => dispatch(setSelectedLeftFilter('utility'))}>
                {
                    is_utility &&
                    <View style={[styles.activeBorder]} />
                }
                <Text style={styles.menuLabel}>Utility</Text>
                {
                    selectedFilters?.utility?.length > 0 &&
                    <View style={styles.counter}>
                        <Text style={styles.counterLabel} adjustsFontSizeToFit numberOfLines={1}>{selectedFilters?.utility?.length > 10 ? '10+' : selectedFilters?.utility?.length}</Text>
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