import { View, Text, StyleSheet, Linking } from 'react-native'
import React, { memo, useMemo } from 'react'
import ParsedText from 'react-native-parsed-text';
import { colors } from '../../../shared/constants/colors';
import { SCREEN_WIDTH } from '../../../shared/constants/dimensions';
import { fonts } from '../../../shared/constants/fonts';

const TextBubble = ({
    messageText,
    displayTime,
    isMessageOwner
}: any) => {

    const bubbleBg = useMemo(() => {
        if (isMessageOwner) {
            return styles.blackBubble
        } else {
            return null
        }
    }, [isMessageOwner])

    const handleUrlPress = (url: string) => {
        Linking.openURL(url);
    }
    const handlePhonePress = (url: string) => {
        Linking.openURL('tel: ' + url);
    }
    const handleEmailPress = (url: string) => {
        Linking.openURL('mailto: ' + url);
    }

    return (
        <View
            style={[
                styles.container,
                isMessageOwner ? styles.ownerContainer : styles.receiverContainer,
            ]}
        >
            <View style={[styles.bubble, bubbleBg]}>
                <ParsedText
                    style={[styles.message, isMessageOwner && { color: colors.white }]}
                    parse={
                        [
                            { type: 'url', style: styles.url, onPress: handleUrlPress },
                            { type: 'phone', style: styles.phone, onPress: handlePhonePress },
                            { type: 'email', style: styles.email, onPress: handleEmailPress },
                        ]
                    }
                    childrenProps={{ allowFontScaling: false }}
                >
                    {
                        messageText
                    }
                </ParsedText>
            </View>
            <Text style={[styles.time, styles.mt_5, isMessageOwner && { alignSelf: 'flex-end', marginRight: 4 }]}>{displayTime}</Text>
        </View>
    )
}

export default memo(TextBubble)

const styles = StyleSheet.create({
    container: {
        marginVertical: 4,
        overflow: 'hidden',
        // backgroundColor: 'red'
    },
    bubble: {
        paddingVertical: 10,
        paddingHorizontal: 20,
        backgroundColor: colors.white,
        borderRadius: 10,
        maxWidth: SCREEN_WIDTH * 0.8,
        flexShrink: 1,
        borderWidth: 1,
        borderColor: colors.grey8,
    },
    blackBubble: {
        backgroundColor: colors.black,
    },
    message: {
        fontFamily: fonts.medium,
        fontSize: 12,
        color: colors.black,
    },
    url: {
        color: 'red',
        textDecorationLine: 'underline',
    },

    email: {
        textDecorationLine: 'underline',
    },
    phone: {
        color: 'blue',
        textDecorationLine: 'underline',
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    ownerContainer: {
        alignSelf: 'flex-end',
        borderWidth: 0
    },
    receiverContainer: {
        alignSelf: 'flex-start',
    },
    ml_5: { marginLeft: 5 },
    mt_3: { marginTop: 3 },
    mt_5: { marginTop: 5 },
    mt_10: { marginTop: 10 },
    cardContainer: {
        padding: 10,
        borderWidth: 1,
        borderColor: colors.grey8,
        alignSelf: 'flex-start',
        borderRadius: 10,
        width: SCREEN_WIDTH * 0.8
    },
    time: {
        fontFamily: fonts.medium,
        fontSize: 10,
        color: colors.black2,
        marginLeft: 4,
        // alignSelf: 'flex-end'
        // textAlign: 'left'
    },
})