import { View, StyleSheet } from 'react-native'
import React, { FC, memo, useMemo, useState } from 'react'
import { colors } from '../../../shared/constants/colors'
import CustomButton from '../../../shared/component/CustomButton'
import { ms, nf } from '../../../shared/constants/scale'
import { icons } from '../../../shared/constants/icons'
import SortByBottomSheet from './SortByBottomSheet'
import { useAppSelector } from '../../../redux/store'
import FilterBottomSheet from './FilterBottomSheet'

interface FilterButtons {
    onApply?: () => void
}

const FilterButtons: FC<FilterButtons> = ({
    onApply
}) => {
    const { selectedPromotionFilters, selectedPromotionSort } = useAppSelector(state => state.promotion);

    const [filterModal, setFilterModal] = useState(false)
    const [sortByModal, setSortByModal] = useState(false)

    const totalFilterApplied = useMemo(() => {
        return selectedPromotionFilters?.award?.length + selectedPromotionFilters?.brand?.length + selectedPromotionFilters?.category?.length + selectedPromotionFilters?.country?.length + selectedPromotionFilters?.gender?.length + selectedPromotionFilters?.price?.length + selectedPromotionFilters?.utility?.length
    }, [selectedPromotionFilters])

    const totalSortApplied = useMemo(() => {
        return selectedPromotionSort !== 'nosort' ? 1 : 0
    }, [selectedPromotionSort])


    return (
        <View style={styles.container}>
            <CustomButton
                label={totalSortApplied > 0 ? `Sort (${totalSortApplied})` : 'Sort'}
                image={icons.sort}
                imageStyle={styles.icon}
                labelStyle={[styles.buttonLabel, styles.bButtonLabel]}
                containerStyle={[styles.button, styles.wButton]}
                onPress={() => setSortByModal(true)}
            />
            <CustomButton
                label={totalFilterApplied > 0 ? `Filter (${totalFilterApplied})` : 'Filter'}
                image={icons.filter}
                imageStyle={[styles.icon, { transform: [{ rotate: '90deg' }] }]}
                labelStyle={[styles.buttonLabel]}
                containerStyle={[styles.button]}
                onPress={() => setFilterModal(true)}
            />
            {
                filterModal &&
                <FilterBottomSheet onApply={onApply} onClose={() => setFilterModal(false)} />
            }
            {
                sortByModal &&
                <SortByBottomSheet onClose={() => setSortByModal(false)} onApply={onApply} />
            }
        </View>
    )
}

export default memo(FilterButtons)

const styles = StyleSheet.create({
    container: {
        backgroundColor: colors.white,
        paddingVertical: 10,
        paddingHorizontal: 15,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 15
    },
    button: {
        flex: 1,
        height: ms(35)
    },
    wButton: {
        backgroundColor: colors.white,
        borderColor: colors.grey1,
        borderWidth: 1
    },
    buttonLabel: {
        fontSize: nf(12)
    },
    bButtonLabel: {
        color: colors.black,
    },
    icon: {
        width: 10,
        height: 10
    }
})