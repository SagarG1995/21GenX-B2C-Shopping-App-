import { View, Text, StyleSheet, ImageBackground, TouchableOpacity, Image } from 'react-native'
import React, { FC, memo, useState } from 'react'
import { images } from '../../../shared/constants/images'
import { fonts } from '../../../shared/constants/fonts'
import { colors } from '../../../shared/constants/colors'
import { ms, nf } from '../../../shared/constants/scale'
import { icons } from '../../../shared/constants/icons'
import { showToast } from '../../../shared/utils/toastConfig'
import Clipboard from '@react-native-clipboard/clipboard'

interface CouponCardInterface {
    data?: Record<string, any>
    onShowMore: (data: any) => void
}

const CouponCard: FC<CouponCardInterface> = ({
    data,
    onShowMore
}) => {

    const [textExceeds, setTextExceeds] = useState(false);

    const onTextLayout = (e: any) => {
        setTextExceeds(e.nativeEvent.lines.length > 3);
    };

    const applyCoupon = () => {
        Clipboard.setString(data?.coupon_code)
        showToast('success', "Copied!")
    }

    return (
        <ImageBackground
            source={images.coupon}
            style={[styles.couponBg,
            { opacity: data?.isDisabled ? 0.5 : 1 }
            ]}
            resizeMode="stretch"
        >
            <View style={styles.couponBody}>
                <Text style={styles.name}>{data?.coupon_code}</Text>
                <Text
                    style={[styles.description, { position: 'absolute', opacity: 0, zIndex: -1 }]}
                    onTextLayout={onTextLayout}
                >
                    {data?.description}
                </Text>
                <Text
                    style={[styles.description]}
                    numberOfLines={textExceeds ? 3 : undefined}
                >
                    {data?.description}
                </Text>
                {textExceeds ? (
                    <TouchableOpacity style={{ marginVertical: 4 }} onPress={() => onShowMore?.(data)}>
                        <Text style={styles.showMoreText}>Show more</Text>
                    </TouchableOpacity>
                ) : null}
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Image source={icons.couponfill} style={styles.icon} />
                    <Text style={styles.offer}> Get {data?.discount}{data?.discount_type === 'percentage' && '%'} OFF</Text>
                </View>
            </View>
            <TouchableOpacity style={styles.button} disabled={data?.isDisabled} onPress={applyCoupon}>
                <Text style={styles.buttonLabel}>
                    COPY CODE
                </Text>
            </TouchableOpacity>
        </ImageBackground >
    )
}

export default memo(CouponCard)

const styles = StyleSheet.create({
    container: {

    },
    row: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    couponBg: {
        width: '100%',
        minHeight: 170,
        overflow: 'hidden',
    },
    couponBody: {
        flex: 1,
        justifyContent: 'space-evenly',
        marginHorizontal: '10%',
        marginVertical: '5%',
    },
    name: {
        fontFamily: fonts.bold,
        fontSize: nf(13),
        color: colors.black,
    },
    description: {
        fontFamily: fonts.regular,
        fontSize: nf(12),
        color: colors.grey26,
        // marginTop: 8
    },
    showMoreText: {
        fontFamily: fonts.bold,
        fontSize: nf(13),
        color: colors.blue1,
        textDecorationLine: 'underline'
    },
    offer: {
        fontFamily: fonts.bold,
        fontSize: nf(13),
        color: colors.black,
    },
    icon: {
        width: 15,
        height: 15
    },
    button: {
        height: ms(35),
        backgroundColor: colors.grey22,
        justifyContent: 'center',
        alignItems: 'center',
        borderBottomLeftRadius: 10,
        borderBottomRightRadius: 10
    },
    buttonLabel: {
        fontFamily: fonts.bold,
        fontSize: nf(16),
        letterSpacing: 2,
        color: colors.grey23
    },
})