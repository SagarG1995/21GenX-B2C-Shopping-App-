import { View, Text, StyleSheet, BackHandler, Image } from 'react-native'
import React, { FC, memo, useCallback, useEffect, useMemo, useRef } from 'react'
import { BottomSheetBackdrop, BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { colors } from '../../../shared/constants/colors'
import { ms, nf } from '../../../shared/constants/scale'
import { useAppSelector } from '../../../redux/store'
import { SCREEN_HEIGHT } from '../../../shared/constants/dimensions'
import { fonts } from '../../../shared/constants/fonts'
import { icons } from '../../../shared/constants/icons'
import moment from 'moment'
import ActivityTimeline from './ActivityTimeline'

interface TrackOrderBottomSheet {
    onClose?: () => void
}

const TrackOrderBottomSheet: FC<TrackOrderBottomSheet> = ({
    onClose
}) => {

    const insets = useSafeAreaInsets()
    const sheetRef = useRef<BottomSheetModal>(null);
    const { orderDetails } = useAppSelector(s => s?.order)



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

    const tracking = useMemo(
        () => orderDetails?.track_activities ?? [],
        [orderDetails?.track_activities]
    );

    const formatHeading = useMemo(() => {
        const label = tracking?.[tracking?.length - 1]?.label ?? ''
        return label
            .trim()
            .replace(/_/g, ' ')
            .replace(/\b\w/g, (c: string) => c.toUpperCase());
    }, [tracking])

    const renderBackdrop = (props: any) => (
        <BottomSheetBackdrop
            {...props}
            appearsOnIndex={0}
            disappearsOnIndex={-1}
            pressBehavior="close"
            onPress={closeSheet}
        />
    )

    return (
        <BottomSheetModal
            ref={sheetRef}
            enableDynamicSizing
            index={0}
            enablePanDownToClose
            backdropComponent={renderBackdrop}
            onDismiss={closeSheet}
            handleIndicatorStyle={styles.indicator}
            enableBlurKeyboardOnGesture
            keyboardBehavior='interactive'
            keyboardBlurBehavior="restore"
            topInset={insets.top}
            style={styles.sheet}
        >
            <BottomSheetView style={styles.content}>
                <View style={styles.row}>
                    <View style={styles.truckIconContainer}>
                        <Image source={icons.truck3} resizeMode='contain' style={styles.truck} />
                    </View>
                    <View style={{ paddingLeft: 10 }}>
                        <Text style={styles.heading}>Track Your Order</Text>
                        <Text style={styles.subHeading}>{formatHeading} On: {
                            moment(tracking[tracking?.length - 1]?.date).format('DD MMM YY')
                        }</Text>
                    </View>
                </View>
                <ActivityTimeline
                    activities={tracking}
                />
            </BottomSheetView>
        </BottomSheetModal>
    )
}

export default memo(TrackOrderBottomSheet)

const styles = StyleSheet.create({
    sheet: {
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        overflow: 'hidden',
    },
    indicator: {
        backgroundColor: colors.grey1,
        width: ms(90),
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    content: {
        paddingTop: 10,
        paddingBottom: 30,
        paddingHorizontal: ms(15),
        maxHeight: SCREEN_HEIGHT * 0.8,
    },
    scroll: {
        paddingBottom: 20,
    },
    heading: {
        fontFamily: fonts.bold,
        fontSize: nf(14),
        color: colors.black
    },
    truckIconContainer: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors.blue6
    },
    truck: {
        width: 20,
        height: 20
    },
    subHeading: {
        fontFamily: fonts.regular,
        fontSize: nf(12),
        color: colors.black,
        marginTop: 3
    }
})