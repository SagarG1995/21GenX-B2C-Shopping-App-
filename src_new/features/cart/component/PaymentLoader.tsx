import { View, Text, StyleSheet } from 'react-native'
import React, { FC, memo } from 'react'
import Modal from 'react-native-modal'
import { colors } from '../../../shared/constants/colors'
import FastImage from '@d11/react-native-fast-image'
import { gif } from '../../../shared/constants/gif'
import { SCREEN_WIDTH } from '../../../shared/constants/dimensions'
import { fonts } from '../../../shared/constants/fonts'
import { nf } from '../../../shared/constants/scale'

interface PaymentLoader {
    onCancel?: () => void
}

const PaymentLoader: FC<PaymentLoader> = ({
    // onCancel
}) => {


    // const cancelPayment = async () => {

    // }

    return (
        <Modal
            isVisible
            style={styles.modal}
        >
            <View style={styles.container}>
                <FastImage
                    source={gif.xloader}
                    style={styles.loader}
                    resizeMode='contain'
                />
                <Text style={[styles.heading]}>Processing Payment...</Text>
                <Text style={styles.subHeading}>Please Wait While We Securely Process Your Payment.</Text>

                {/* <CustomButton
                    label='Cancel'
                    labelStyle={styles.buttonLabel}
                    containerStyle={styles.button}
                    onPress={cancelPayment}
                /> */}
            </View>
        </Modal>
    )
}

export default memo(PaymentLoader)

const styles = StyleSheet.create({
    modal: {
        margin: 0,
        backgroundColor: colors.transparentBlack
    },
    container: {
        padding: 20,
        justifyContent: 'center',
        alignItems: 'center'
    },
    mt_15: {
        marginTop: 15
    },
    loader: {
        width: SCREEN_WIDTH / 4.5,
        height: SCREEN_WIDTH / 4.5,
        borderRadius: SCREEN_WIDTH / 2
    },
    heading: {
        fontFamily: fonts.bold,
        fontSize: nf(15),
        color: colors.white,
        marginTop: 20,
    },
    subHeading: {
        fontFamily: fonts.medium,
        fontSize: nf(12),
        color: colors.white,
        marginTop: 10,
        textAlign: 'center',
        lineHeight: 20
    },
    button: {
        width: '50%',
        marginTop: 40,
        height: 40,
        borderColor: colors.grey1,
        borderWidth: 1,
        backgroundColor: colors.grey2
    },
    buttonLabel: {
        color: colors.white,
        fontFamily: fonts.bold
    }
})