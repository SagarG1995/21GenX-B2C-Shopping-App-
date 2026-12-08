import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native'
import React, { FC, memo, useCallback, useEffect, useState } from 'react'
import moment from 'moment'
import { useAppDispatch } from '../../../redux/store'
import { useIsLoggedIn } from '../../auth/hooks/useIsLoggedIn'
import { useNavigation } from '@react-navigation/native'
import { setShowAuthModal } from '../../auth/authSlice'
import { fonts } from '../../../shared/constants/fonts'
import { icons } from '../../../shared/constants/icons'
import { colors } from '../../../shared/constants/colors'
import CacheImage from '../../../shared/component/CacheImage'

interface BrandCard {
    data?: any
}

const BrandCard: FC<BrandCard> = ({
    data = null
}) => {

    const dispatch = useAppDispatch()
    const isLoggedIn = useIsLoggedIn()
    const navigation = useNavigation<any>()
    const isRead = !(data?.lastMessage?.unreadCount > 0)

    const unReadCount = (data?.lastMessage && !isRead) ? data?.lastMessage?.unreadCount : 0
    const messageType = data?.lastMessage?.messageType ?? 'text'

    const [msgDate, setMsgDate] = useState<any>(null)


    useEffect(() => {
        if (!data?.lastMessage?.sentAt) return;

        const sentAt = new Date(data.lastMessage.sentAt);
        const today = new Date();

        // Remove time for accurate day comparison
        const _msgDate = new Date(sentAt.toDateString());
        const currentDate = new Date(today.toDateString());

        const diffTime = currentDate.getTime() - _msgDate.getTime();
        const diffDays = diffTime / (1000 * 60 * 60 * 24);

        if (diffDays === 0) {
            // Today → show time only
            setMsgDate(moment(sentAt).format('hh:mm A'));
        }
        else if (diffDays === 1) {
            // Yesterday
            setMsgDate('Yesterday');
        }
        else if (diffDays > 1 && diffDays < 7) {
            // Last 7 days → show day name
            setMsgDate(moment(sentAt).format('dddd'));
        }
        else {
            // Older messages → show full date
            setMsgDate(moment(sentAt).format('DD MMM YYYY'));
        }

    }, [data?.lastMessage?.sentAt]);

    const onTapCard = useCallback(() => {
        if (isLoggedIn) {
            navigation.navigate('individualchat', { brand_id: data?._id, brand_name: data?.brand_name, brand_logo: data?.brand_logo_url, slug: data?.slug })
        } else {
            dispatch(setShowAuthModal(true))
        }
    }, [isLoggedIn, data, navigation, dispatch])


    if (!data) { return <></> }

    return (
        <TouchableOpacity style={styles.card} onPress={onTapCard}>
            <CacheImage
                uri={data?.brand_logo_url}
                style={styles.image}
                resizeMode="cover"
            />
            <View style={[styles.cardDetails]}>
                <View style={[styles.row, { justifyContent: 'space-between' }]}>
                    <Text style={[styles.title, !isRead && { fontFamily: fonts.bold }]}>{data?.brand_name}</Text>
                    {
                        (data?.lastMessage && data?.lastMessage?.sentAt) &&
                        <Text style={[styles.text, !isRead && { fontFamily: fonts.bold }]}>{msgDate}</Text>
                    }
                </View>
                {
                    data?.lastMessage ?
                        <View style={[styles.row, { justifyContent: 'space-between', marginTop: 4 }]}>
                            {
                                messageType === 'text' ?
                                    <Text style={[styles.text, !isRead && { fontFamily: fonts.bold }]} numberOfLines={1}>{data?.lastMessage?.messageText}</Text>
                                    :
                                    (messageType === 'offer' || messageType === 'combo') ?
                                        <View style={styles.row}>
                                            <Image source={icons.gift} style={styles.giftIcon} resizeMode="contain" />
                                            <Text style={[styles.text, { marginLeft: 5 }, !isRead && { fontFamily: fonts.bold, textTransform: 'capitalize' }]} numberOfLines={1}>
                                                {
                                                    messageType
                                                }
                                            </Text>
                                        </View>
                                        :
                                        messageType === 'product' ?
                                            <View style={styles.row}>
                                                <Image source={icons.tag} style={styles.giftIcon} resizeMode="contain" />
                                                <Text style={[styles.text, { marginLeft: 5 }, !isRead && { fontFamily: fonts.bold }]} numberOfLines={1}>Product</Text>
                                            </View>
                                            :
                                            messageType === 'file' ?
                                                <View style={styles.row}>
                                                    <Image source={icons.file} style={styles.giftIcon} resizeMode="contain" />
                                                    <Text style={[styles.text, { marginLeft: 5 }, !isRead && { fontFamily: fonts.bold }]} numberOfLines={1}>File</Text>
                                                </View>
                                                :
                                                messageType === 'coupon' &&
                                                <View style={styles.row}>
                                                    <Image source={icons.coupon} style={styles.giftIcon} resizeMode="contain" />
                                                    <Text style={[styles.text, { marginLeft: 5 }, !isRead && { fontFamily: fonts.bold }]} numberOfLines={1}>Coupon</Text>
                                                </View>
                            }
                            {
                                (!isRead && unReadCount > 0) &&
                                <View style={styles.unReadCircle}>
                                    <Text style={styles.unReadCircleText}>
                                        {
                                            unReadCount > 9 ?
                                                '+9'
                                                :
                                                unReadCount
                                        }
                                    </Text>
                                </View>
                            }
                        </View>
                        :
                        null
                }
            </View>
        </TouchableOpacity>
    )
}

export default memo(BrandCard)

const styles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    card: {
        flexDirection: 'row',
        paddingVertical: 10,
        paddingHorizontal: 15,
        borderBottomColor: colors.grey39,
        borderBottomWidth: 1
    },
    image: {
        width: 45,
        height: 45,
        borderRadius: 40,
        borderColor: colors.grey39,
        borderWidth: 1
    },
    cardDetails: {
        flex: 1,
        paddingLeft: 10,
        justifyContent: 'center'
        // backgroundColor: 'pink'
    },
    title: {
        fontFamily: fonts.medium,
        fontSize: 12,
        color: colors.black
    },
    text: {
        flexShrink: 1,
        fontFamily: fonts.regular,
        fontSize: 10,
        color: colors.black
    },
    unReadCircle: {
        width: 20,
        height: 20,
        borderRadius: 10,
        backgroundColor: colors.black,
        justifyContent: 'center',
        alignItems: 'center'
    },
    unReadCircleText: {
        fontFamily: fonts.bold,
        fontSize: 10,
        color: colors.white
    },
    giftIcon: {
        width: 10,
        height: 10
    }
})