import { View, Text, StyleSheet, ScrollView, Image, Linking, TouchableOpacity, Alert } from 'react-native'
import React, { useState } from 'react'
import Header from '../component/Header'
import { fonts } from '../../../shared/constants/fonts'
import { nf } from '../../../shared/constants/scale'
import { colors } from '../../../shared/constants/colors'
import { icons } from '../../../shared/constants/icons'
import CustomButton from '../../../shared/component/CustomButton'
import { useNavigation } from '@react-navigation/native'
import DeleteAccountBottomSheet from '../component/DeleteAccountBottomSheet'

const DeleteAccount = () => {

    const navigation = useNavigation<any>()
    const [agree, setAgree] = useState(false)
    const [showModal, setShowModal] = useState(false)


    const onDelete = () => {
        Alert.alert('Alert!', "Are you sure to delete your account?", [
            {
                text: 'cancel',
            },
            {
                text: 'Sure',
                onPress: () => setShowModal(true)
            }
        ])
    }

    return (
        <View style={styles.container}>
            <Header heading='' />
            <ScrollView contentContainerStyle={styles.scroll}>
                <Text style={styles.heading}>Delete Account</Text>
                <Text style={[styles.text, styles.mt_10]}>Deleting your account is permanent and cannot be undone. All your account information, including purchase history and preferences, will be permanently erased.</Text>

                <Text style={[styles.text, styles.label, styles.mt_20]}>Before proceeding, please review the following:</Text>
                <Text style={[styles.text, styles.mt_10, { lineHeight: 20 }]}>
                    ● All your saved items and wishlists will be removed.
                    {'\n'}● You will no longer have access to exclusive member benefits.
                    {'\n'}● Any ongoing subscriptions or services linked to your account will be canceled.
                    {'\n'}● Order tracking and purchase history will no longer be accessible.
                    {'\n'}● Refunds or exchanges for past orders might not be possible without an account.
                </Text>

                <Text style={[styles.text, styles.label, styles.mt_20]}>
                    If you have any concerns, please contact <Text style={styles.hyperlink} onPress={() => Linking.openURL('mailto://support@21genx.com')}>support@21genx.com</Text> before proceeding.
                </Text>
                <TouchableOpacity style={[styles.row, styles.mt_20]} onPress={() => setAgree(!agree)}>
                    <Image source={agree ? icons.checkboxactive : icons.checkboxinactive} style={styles.icon} resizeMode='contain' />
                    <Text style={[styles.text, styles.label]}>
                        {"  "}I agree with the <Text style={styles.hyperlink} onPress={() => Linking.openURL('https://www.21genx.com/terms-conditions')}>terms and conditions.</Text>
                    </Text>
                </TouchableOpacity>

                <View style={[styles.row, styles.mt_50, { gap: 15, justifyContent: 'center' }]}>
                    <CustomButton
                        label='Delete Anyway'
                        labelStyle={{ color: colors.black }}
                        containerStyle={[styles.button, styles.wButton]}
                        disabledButtonBgColor={colors.grey1}
                        disabled={!agree}
                        onPress={onDelete}
                    />
                    <CustomButton
                        label='Keep Account'
                        containerStyle={[styles.button]}
                        onPress={() => navigation.goBack()}
                    />
                </View>
            </ScrollView>
            {
                showModal &&
                <DeleteAccountBottomSheet onClose={() => setShowModal(false)} />
            }
        </View>
    )
}

export default DeleteAccount

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.bgcolor
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    scroll: {
        flexGrow: 1,
        paddingTop: 10,
        paddingHorizontal: 15
    },
    mt_10: {
        marginTop: 10
    },
    mt_15: {
        marginTop: 15
    },
    mt_20: {
        marginTop: 20
    },
    mt_50: {
        marginTop: 50
    },
    heading: {
        fontFamily: fonts.semiBold,
        fontSize: nf(15),
        color: colors.black
    },
    text: {
        fontFamily: fonts.regular,
        fontSize: nf(12),
        color: colors.black
    },
    label: {
        fontFamily: fonts.medium,
        fontSize: nf(12),
        color: colors.black
    },
    hyperlink: {
        color: colors.blue1,
        textDecorationLine: 'underline'
    },
    icon: {
        width: 20,
        height: 20
    },
    button: {
        paddingHorizontal: 15,
    },
    wButton: {
        backgroundColor: colors.white,
        borderWidth: 1,
        borderColor: colors.grey1
    }
})