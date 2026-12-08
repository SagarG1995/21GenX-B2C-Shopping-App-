import { View, Text, StyleSheet, TouchableOpacity, Linking, Image } from 'react-native'
import React, { memo } from 'react'
import { fonts } from '../../../shared/constants/fonts'
import { icons } from '../../../shared/constants/icons'
import { colors } from '../../../shared/constants/colors'

const ContactDetails = () => {
    return (
        <View style={styles.container}>
            <Text style={styles.heading}>Contact Details</Text>

            <View style={[styles.rowBetween, { marginTop: 20 }]}>
                <View style={{ flex: 1 }}>
                    <View style={[styles.row]}>
                        <Image source={icons.phonefill} style={styles.icon} resizeMode='contain' />
                        <Text style={styles.subHeading}>Phone</Text>
                    </View>
                    <Text style={styles.text}>+91 833 400 0021</Text>
                </View>
                <View style={{ flex: 1, paddingLeft: 20 }}>
                    <View style={[styles.row]}>
                        <Image source={icons.emailfill} style={styles.icon} resizeMode='contain' />
                        <Text style={styles.subHeading}>Email</Text>
                    </View>
                    <Text style={styles.text}>support@21genx.com</Text>
                </View>
            </View>
            <View style={[styles.rowBetween, { marginTop: 20 }]}>
                <View style={{ flex: 1 }}>
                    <View style={[styles.row]}>
                        <Image source={icons.locationfill} style={styles.icon} resizeMode='contain' />
                        <Text style={styles.subHeading}>Address</Text>
                    </View>
                    <Text style={styles.text} numberOfLines={5}>Webel More, EN 09, EN Block, Sector V, Bidhannagar, Kolkata, West Bengal</Text>
                </View>
                <View style={{ flex: 1, paddingLeft: 20 }}>
                    <View style={[styles.row]}>
                        <Image source={icons.locationfill} style={styles.icon} resizeMode='contain' />
                        <Text style={styles.subHeading}>Pincode</Text>
                    </View>
                    <Text style={styles.text}>700091</Text>
                </View>
            </View>

            <Text style={[styles.subHeading, { marginTop: 15 }]}>Social Media</Text>

            <View style={[styles.row, { marginTop: 8 }]}>
                <TouchableOpacity style={styles.socialButton} onPress={() => Linking.openURL("https://www.facebook.com/21genx/")} >
                    <Image source={icons.facebook} style={styles.icon2} />
                </TouchableOpacity>
                <TouchableOpacity style={styles.socialButton} onPress={() => Linking.openURL("https://www.instagram.com/21genx/")}>
                    <Image source={icons.instagram} style={styles.icon2} />
                </TouchableOpacity>
                <TouchableOpacity style={styles.socialButton} onPress={() => Linking.openURL("https://x.com/21GenX/")}>
                    <Image source={icons.x} style={styles.icon2} />
                </TouchableOpacity>
                <TouchableOpacity style={styles.socialButton} onPress={() => Linking.openURL("https://in.pinterest.com/21GENXECOM/")}>
                    <Image source={icons.pinterest} style={styles.icon2} />
                </TouchableOpacity>
                <TouchableOpacity style={styles.socialButton} onPress={() => Linking.openURL("https://www.linkedin.com/company/21genx/")}>
                    <Image source={icons.linkedin} style={styles.icon2} />
                </TouchableOpacity>
            </View>

        </View>
    )
}

export default memo(ContactDetails)


const styles = StyleSheet.create({
    container: {
        marginTop: 25
    },
    heading: {
        fontFamily: fonts.bold,
        fontSize: 20,
        color: colors.black
    },
    subHeading: {
        fontFamily: fonts.bold,
        fontSize: 12,
        color: colors.black,
    },
    text: {
        fontFamily: fonts.regular,
        fontSize: 12,
        color: colors.black,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    rowBetween: {
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
    icon: {
        width: 14,
        height: 14,
        marginRight: 5
    },
    icon2: {
        width: 16,
        height: 16
    },
    socialButton: {
        padding: 5,
        // backgroundColor: 'red',
        marginRight: 5
    }
})