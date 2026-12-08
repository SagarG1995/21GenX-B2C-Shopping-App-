import { View, Text, BackHandler, StyleSheet, TouchableOpacity } from 'react-native'
import React, { FC, memo, useCallback, useEffect, useRef } from 'react'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useAppDispatch } from '../../../redux/store'
import { BottomSheetBackdrop, BottomSheetModal } from '@gorhom/bottom-sheet'
import { colors } from '../../../shared/constants/colors'
import { ms, nf } from '../../../shared/constants/scale'
import { fonts } from '../../../shared/constants/fonts'
import FilterLeftMenu from './FilterLeftMenu'
import FilterRightMenu from './FilterRightMenu'
import CustomButton from '../../../shared/component/CustomButton'
import { recordClevertapEvent } from '../../../shared/clevertap/events'
import { clearSearchProductAllFilters } from '../filterSearchSlice'

interface FilterBottomSheet {
    onClose?: () => void
    onApply?: () => void
}

const FilterBottomSheet: FC<FilterBottomSheet> = ({
    onClose,
    onApply
}) => {
    const insets = useSafeAreaInsets()
    const dispatch = useAppDispatch()
    const sheetRef = useRef<BottomSheetModal>(null);


    const closeSheet = useCallback(() => {
        sheetRef.current?.dismiss();
        onClose?.()
        return true;
    }, [onClose]);

    useEffect(() => {
        sheetRef.current?.present();
        const backHandler = BackHandler.addEventListener(
            'hardwareBackPress',
            closeSheet
        );
        return () => {
            backHandler.remove();
        };
    }, [closeSheet]);


    const clearFilter = () => {
        dispatch(clearSearchProductAllFilters())
        onApply?.()
    }

    const renderBackdrop = (props: any) => (
        <BottomSheetBackdrop
            {...props}
            appearsOnIndex={0}
            disappearsOnIndex={-1}
            pressBehavior="close"
            onPress={closeSheet}
        />
    );

    return (
        <BottomSheetModal
            ref={sheetRef}
            snapPoints={['70%']}
            enableDynamicSizing={false}
            index={0}
            enablePanDownToClose
            backdropComponent={renderBackdrop}
            onDismiss={closeSheet}
            handleIndicatorStyle={styles.indicator}
            enableBlurKeyboardOnGesture
            keyboardBehavior="extend"
            keyboardBlurBehavior="restore"
            topInset={insets.top}
            style={styles.sheet}
        >
            <View style={styles.rowBtw}>
                <Text style={styles.heading}>Filter</Text>
                <TouchableOpacity style={styles.clearButton} onPress={clearFilter}>
                    <Text style={styles.clearButtonLabel} >Clear All</Text>
                </TouchableOpacity>
            </View>
            <View style={[styles.row, { flex: 1, marginTop: 8 }]}>
                <FilterLeftMenu />
                <FilterRightMenu />
            </View>
            <View style={[styles.row, { paddingVertical: 8, gap: 10, justifyContent: 'flex-end' }]}>
                <CustomButton
                    label='Cancel'
                    labelStyle={{ color: colors.black }}
                    containerStyle={[styles.button, styles.wButton]}
                    onPress={closeSheet}
                />
                <CustomButton
                    label='Apply'
                    containerStyle={[styles.button]}
                    onPress={() => {
                        recordClevertapEvent('filter_applied')
                        closeSheet()
                        onApply?.()
                    }}
                />
            </View>

        </BottomSheetModal>
    )
}

export default memo(FilterBottomSheet)


const styles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        paddingHorizontal: 15
    },
    rowBtw: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 15
    },
    sheet: {
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        overflow: 'hidden',
    },
    indicator: {
        backgroundColor: colors.grey1,
        width: ms(90),
    },
    heading: {
        fontFamily: fonts.semiBold,
        fontSize: nf(14),
        color: colors.black
    },
    clearButton: {
        paddingHorizontal: 7,
        paddingVertical: 5
    },
    clearButtonLabel: {
        fontFamily: fonts.semiBold,
        fontSize: nf(12),
        color: colors.black
    },
    button: {
        width: ms(80),
        height: 35,
        borderRadius: 8
    },
    wButton: {
        backgroundColor: colors.white,
        borderWidth: 1,
        borderColor: colors.grey1
    }
})