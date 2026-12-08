import { View, StyleSheet, Keyboard } from 'react-native'
import React, { FC, memo, useCallback, useRef } from 'react'
import { OtpInput } from 'react-native-otp-entry'
import { colors } from '../constants/colors'
import { fonts } from '../../../src/utils/variables'
import Timer from './Timer'

interface OtpInputInterface {
  onFillOTP?: (otp: string) => void,
  onPressResend?: () => void,
  isError?: any
  onFocus?: () => void
  onBlur?: () => void
}

const CustomOtpInput: FC<OtpInputInterface> = ({
  onFillOTP,
  onPressResend,
  onFocus,
  onBlur
}) => {

  const _ref = useRef<any>(null)

  const onResend = useCallback(() => {
    _ref.current?.clear()
    onPressResend?.()
  }, [onPressResend])

  return (
    <View style={styles.container}>
      <OtpInput
        ref={_ref}
        numberOfDigits={6}
        focusColor={colors.black}
        onBlur={onBlur}
        onFocus={onFocus}
        textInputProps={{
          accessibilityLabel: "One-Time Password",
          keyboardType: 'number-pad'
        }}
        onFilled={(text) => {
          Keyboard.dismiss()
          onFillOTP &&
            onFillOTP(text)
        }}
        theme={{
          pinCodeTextStyle: {
            fontFamily: fonts.regular,
            fontSize: 15,
            color: colors.black
          },
          pinCodeContainerStyle: {
            width: 50,
            height: 50,
            // borderColor: isError ? colors.red2 : colors.grey22,
          }
        }}
      />
      <Timer onPressResend={onResend} />
    </View>
  )
}

export default memo(CustomOtpInput)

const styles = StyleSheet.create({
  container: {
    marginTop: 20
  },
  errorText: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.red1,
    textAlign: 'center',
    marginTop: 15
  }
})