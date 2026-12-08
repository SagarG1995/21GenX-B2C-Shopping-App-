import { Text, BackHandler, StyleSheet, Modal, View, ScrollView, TouchableOpacity } from 'react-native'
import React, { FC, memo, useCallback, useEffect } from 'react'
import { colors } from '../constants/colors';
import { nf } from '../constants/scale';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppDispatch } from '../../redux/store';
import { setSelectedCountryMeta, setShowCountryCodeModal } from '../../features/auth/authSlice';
import { fonts } from '../constants/fonts';
import { countries } from '../utils/countrycodes';
import { SCREEN_HEIGHT } from '../constants/dimensions';

interface CountryCodeBottomSheet {
    onClose?: () => void
}

const CountryCodeBottomSheet: FC<CountryCodeBottomSheet> = ({

}) => {
    const dispatch = useAppDispatch()
    const insets = useSafeAreaInsets()

    const closeSheet = useCallback(() => {
        dispatch(setShowCountryCodeModal(false))
        return true;
    }, [dispatch]);

    useEffect(() => {
        const backHandler = BackHandler.addEventListener(
            'hardwareBackPress',
            closeSheet
        );
        return () => {
            backHandler.remove();
        };
    }, [closeSheet]);

    const onSelection = (d: any) => {
        dispatch(setSelectedCountryMeta(d))
        closeSheet()
    }

    return (
        <Modal
            visible
            animationType="fade"
            transparent={true}
            style={styles.modal}
        >
            <View style={styles.container}>
                <TouchableOpacity activeOpacity={1} onPress={closeSheet} style={{ flex: 1 }} />
                <View style={[styles.content, { paddingBottom: insets.bottom + 10 }]}>
                    <Text style={styles.heading}>Select Country Code</Text>
                    <ScrollView style={styles.scroll} contentContainerStyle={{ flexGrow: 1, gap: 10 }}>
                        {
                            countries.map((item) =>
                                <TouchableOpacity style={styles.countryCard} key={item?.code} onPress={() => onSelection(item)}>
                                    <Text style={styles.flag}>{item?.flag}</Text>
                                    <Text style={styles.name}>{item?.callingCode}</Text>
                                    <Text style={styles.name}>{item?.name}</Text>
                                </TouchableOpacity>
                            )
                        }
                    </ScrollView>
                </View>
            </View>
        </Modal>
    )
}

export default memo(CountryCodeBottomSheet)


const styles = StyleSheet.create({
    modal: {
    },
    container: {
        flex: 1,
        backgroundColor: colors.transparentBlack,
        justifyContent: 'flex-end',
    },
    content: {
        padding: 10,
        paddingTop: 20,
        borderTopLeftRadius: 10,
        borderTopRightRadius: 10,
        backgroundColor: colors.white
    },
    heading: {
        fontFamily: fonts.semiBold,
        fontSize: nf(16),
        color: colors.black
    },
    scroll: {
        maxHeight: SCREEN_HEIGHT * 0.5,
        marginTop: 15
    },
    countryCard: {
        paddingHorizontal: 15,
        paddingVertical: 10,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        backgroundColor: colors.bgcolor,
        borderColor: colors.grey1,
        borderWidth: 1,
        borderRadius: 8
    },
    flag: {
        fontSize: 14,
    },
    name: {
        fontFamily: fonts.regular,
        fontSize: nf(14),
        color: colors.black
    }
})