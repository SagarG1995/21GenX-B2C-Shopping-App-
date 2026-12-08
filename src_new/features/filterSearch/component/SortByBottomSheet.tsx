import { Text, BackHandler, StyleSheet, TouchableOpacity, Image } from 'react-native'
import React, { FC, memo, useCallback, useEffect, useRef } from 'react'
import { BottomSheetBackdrop, BottomSheetModal, BottomSheetScrollView } from '@gorhom/bottom-sheet'
import { colors } from '../../../shared/constants/colors'
import { ms, nf } from '../../../shared/constants/scale'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { sortoption } from '../variables'
import { fonts } from '../../../shared/constants/fonts'
import { useAppDispatch, useAppSelector } from '../../../redux/store'
import { icons } from '../../../shared/constants/icons'
import { recordClevertapEvent } from '../../../shared/clevertap/events'
import CustomButton from '../../../shared/component/CustomButton'
import { setSelectedSearchProductSort } from '../filterSearchSlice'

interface SortByBottomSheet {
    onClose?: () => void
    onApply?: () => void
}

const SortByBottomSheet: FC<SortByBottomSheet> = ({
    onClose,
    onApply
}) => {

    const dispatch = useAppDispatch()
    const insets = useSafeAreaInsets()
    const sheetRef = useRef<BottomSheetModal>(null);
    const { selectedSort } = useAppSelector(s => s?.filtersearch)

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

    const onPressOption = (d: string) => {
        dispatch(setSelectedSearchProductSort(d))
        recordClevertapEvent('sort_applied')
        onApply?.()
        closeSheet()
    }

    const onClear = () => {
        dispatch(setSelectedSearchProductSort('nosort'))
        closeSheet()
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
            snapPoints={['45%']}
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
            <BottomSheetScrollView contentContainerStyle={styles.content}>
                {
                    sortoption.map((item) => {

                        const isSelected = selectedSort === item?.slug || item?.tag?.includes(selectedSort);
                        return (
                            <TouchableOpacity key={item?.slug} style={styles.option} onPress={() => onPressOption(item?.tag[0])}>
                                <Text style={[styles.optionLabel, isSelected && styles.activeOption]}>{item?.title}</Text>
                                {
                                    isSelected &&
                                    <Image source={icons.tickactive} style={styles.icon} resizeMode='contain' />
                                }
                            </TouchableOpacity>
                        )
                    }
                    )
                }
                <CustomButton
                    label='Clear'
                    labelStyle={{ color: colors.black }}
                    containerStyle={styles.button}
                    onPress={onClear}
                />
            </BottomSheetScrollView>
        </BottomSheetModal>
    )
}

export default memo(SortByBottomSheet)


const styles = StyleSheet.create({
    row: {
        flexDirection: 'row',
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
    content: {
        flex: 1,
    },
    icon: {
        width: 20,
        height: 20
    },
    option: {
        paddingVertical: ms(15),
        borderBottomColor: colors.grey9,
        borderBottomWidth: 1,
        paddingHorizontal: 10,
        flexDirection: 'row',
        alignItems: 'center'
    },
    optionLabel: {
        flex: 1,
        fontFamily: fonts.regular,
        fontSize: nf(12),
        color: colors.black
    },
    activeOption: {
        fontFamily: fonts.bold
    },
    button: {
        height: ms(35),
        marginTop: 20,
        borderColor: colors.grey1,
        borderWidth: 1,
        backgroundColor: colors.bgcolor,
        marginHorizontal: 15
    }
})