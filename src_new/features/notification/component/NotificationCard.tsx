import { View, Text, TouchableOpacity, StyleSheet, Linking } from 'react-native'
import React, { FC, memo } from 'react'
import CacheImage from '../../../shared/component/CacheImage'
import moment from 'moment'
import { fonts } from '../../../shared/constants/fonts'
import { colors } from '../../../shared/constants/colors'
import { markReadNotification, markReadPromotionalNotification } from '../notificationApi'
import { useImageAspectRatio } from '../../../shared/hooks/useImageAspectRatio'


interface NotificationCard {
    type: 'promotional' | 'transactional'
    data: any
}
const NotificationCard: FC<NotificationCard> = ({
    type = 'promotional',
    data
}) => {

    const iconAspect = useImageAspectRatio(data?.icon) ?? 1
    const bgAspect = useImageAspectRatio(data?.background_image) ?? 1

    const onPressNotification = () => {
        if (!data?.read) {
            if (type === 'promotional') {
                markReadPromotionalNotification(data?._id)
            }
            if (type === 'transactional') {
                markReadNotification(data?._id)
            }
        }
        try {
            if (data?.deepLink)
                Linking.openURL(data?.deepLink)
        } catch (error) {
            console.log(error);
        }
    }

    return (
        <TouchableOpacity style={styles.container} onPress={onPressNotification}>
            <View style={styles.row}>
                {
                    data?.icon &&
                    <CacheImage
                        uri={data?.icon}
                        resizeMode='contain'
                        style={[styles.icon, { aspectRatio: iconAspect }]}
                    />
                }
                <View style={{ flex: 1 }}>
                    <Text style={[styles.title, !data?.read && { fontFamily: fonts.bold }]}>{data?.title}</Text>
                    <Text style={[styles.body, !data?.read && { fontFamily: fonts.bold }]}>{data?.body}</Text>

                </View>
            </View>

            {
                data?.background_image &&
                <CacheImage
                    uri={data?.background_image}
                    resizeMode='contain'
                    style={[styles.image, { aspectRatio: bgAspect }]}
                />
            }
            <Text style={[styles.date]}>
                {
                    data?.createdAt &&
                    moment(data?.createdAt).format("MMM DD, YYYY hh:mm A")
                }
            </Text>
        </TouchableOpacity>
    )
}

export default memo(NotificationCard)

const styles = StyleSheet.create({
    container: {
        paddingVertical: 10,
        backgroundColor: colors.white,
        paddingHorizontal: 10,
        borderRadius: 8
    },
    row: {
        flexDirection: 'row',
    },
    icon: {
        width: 25,
        borderRadius: 5,
        marginRight: 10
    },
    title: {
        fontFamily: fonts.semiBold,
        fontSize: 12,
        color: colors.black
    },
    body: {
        fontFamily: fonts.regular,
        fontSize: 11,
        color: colors.grey26,
        marginTop: 4
    },
    date: {
        fontFamily: fonts.regular,
        fontSize: 10,
        color: colors.grey26,
        marginTop: 8,
    },
    image: {
        width: '100%',
        borderRadius: 5,
        marginTop: 10
    }
})