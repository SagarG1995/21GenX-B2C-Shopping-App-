import { View, Text, StyleSheet, TouchableOpacity } from 'react-native'
import React, { memo } from 'react'
import { colors } from '../../../shared/constants/colors'
import { fonts } from '../../../shared/constants/fonts'
import { nf } from '../../../shared/constants/scale'
import { useAppDispatch, useAppSelector } from '../../../redux/store'
import { setSelectedLeftPromotionFilter } from '../promotionSlice'

const FilterLeftMenu = () => {

    const dispatch = useAppDispatch()
    const { selectedLeftPromotionFilter, selectedPromotionFilters } = useAppSelector(state => state.promotion);
    const is_category = selectedLeftPromotionFilter === 'category'
    const is_brand = selectedLeftPromotionFilter === 'brand'
    const is_price = selectedLeftPromotionFilter === 'price'
    const is_award = selectedLeftPromotionFilter === 'award'
    const is_country = selectedLeftPromotionFilter === 'country'
    const is_utility = selectedLeftPromotionFilter === 'utility'
    const is_gender = selectedLeftPromotionFilter === 'gender'

    return (
        <View style={styles.container}>
            <TouchableOpacity style={[styles.menu]} onPress={() => dispatch(setSelectedLeftPromotionFilter('category'))}>
                {
                    is_category &&
                    <View style={[styles.activeBorder]} />
                }
                <Text style={styles.menuLabel}>Categories</Text>
                {
                    selectedPromotionFilters?.category?.length > 0 &&
                    <View style={styles.counter}>
                        <Text style={styles.counterLabel}>{selectedPromotionFilters?.category?.length}</Text>
                    </View>
                }
            </TouchableOpacity>
            <TouchableOpacity style={[styles.menu]} onPress={() => dispatch(setSelectedLeftPromotionFilter('gender'))}>
                {
                    is_gender &&
                    <View style={[styles.activeBorder]} />
                }
                <Text style={styles.menuLabel}>Gender</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.menu,]} onPress={() => dispatch(setSelectedLeftPromotionFilter('brand'))}>
                {
                    is_brand &&
                    <View style={[styles.activeBorder]} />
                }
                <Text style={styles.menuLabel}>Brand</Text>
                {
                    selectedPromotionFilters?.brand?.length > 0 &&
                    <View style={styles.counter}>
                        <Text style={styles.counterLabel}>{selectedPromotionFilters?.brand?.length}</Text>
                    </View>
                }
            </TouchableOpacity>
            <TouchableOpacity style={[styles.menu,]} onPress={() => dispatch(setSelectedLeftPromotionFilter('price'))}>
                {
                    is_price &&
                    <View style={[styles.activeBorder]} />
                }
                <Text style={styles.menuLabel}>Price</Text>
                {
                    selectedPromotionFilters?.price?.length > 0 &&
                    <View style={styles.counter}>
                        <Text style={styles.counterLabel}>{selectedPromotionFilters?.price?.length}</Text>
                    </View>
                }
            </TouchableOpacity>
            <TouchableOpacity style={[styles.menu]} onPress={() => dispatch(setSelectedLeftPromotionFilter('award'))}>
                {
                    is_award &&
                    <View style={[styles.activeBorder]} />
                }
                <Text style={styles.menuLabel}>Awards</Text>
                {
                    selectedPromotionFilters?.award?.length > 0 &&
                    <View style={styles.counter}>
                        <Text style={styles.counterLabel}>{selectedPromotionFilters?.award?.length}</Text>
                    </View>
                }
            </TouchableOpacity>
            <TouchableOpacity style={[styles.menu,]} onPress={() => dispatch(setSelectedLeftPromotionFilter('country'))}>
                {
                    is_country &&
                    <View style={[styles.activeBorder]} />
                }
                <Text style={styles.menuLabel}>Countries</Text>
                {
                    selectedPromotionFilters?.country?.length > 0 &&
                    <View style={styles.counter}>
                        <Text style={styles.counterLabel}>{selectedPromotionFilters?.country?.length}</Text>
                    </View>
                }
            </TouchableOpacity>
            <TouchableOpacity style={[styles.menu,]} onPress={() => dispatch(setSelectedLeftPromotionFilter('utility'))}>
                {
                    is_utility &&
                    <View style={[styles.activeBorder]} />
                }
                <Text style={styles.menuLabel}>Utility</Text>
                {
                    selectedPromotionFilters?.utility?.length > 0 &&
                    <View style={styles.counter}>
                        <Text style={styles.counterLabel} adjustsFontSizeToFit numberOfLines={1}>{selectedPromotionFilters?.utility?.length}</Text>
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