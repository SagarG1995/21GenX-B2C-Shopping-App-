import { View, Text, StyleSheet, Image, StyleProp, TextStyle, ViewStyle } from 'react-native'
import React, { FC } from 'react'
import { images } from '../../constants/images'
import { fonts } from '../../../../src/utils/variables'
import { colors } from '../../constants/colors'
import { ms, nf } from '../../constants/scale'
import { SCREEN_WIDTH } from '../../constants/dimensions'

interface HeadingSectionInterface {
  containerStyle?: StyleProp<ViewStyle>,
  heading?: string,
  subHeading?: string,
  subHeading2?: string,
  headingStyle?: StyleProp<TextStyle>,
  subHeadingStyle?: StyleProp<TextStyle>,
  dividerStyle?: any,
  tintColor?: string,
  swap?: boolean
}

const HeadingSection: FC<HeadingSectionInterface> = ({
  containerStyle,
  heading,
  subHeading,
  subHeading2,
  headingStyle,
  subHeadingStyle,
  dividerStyle,
  tintColor,
  swap = false
}) => {


  if (!heading && !subHeading && !subHeading2) {
    return null
  }

  return (
    <View style={[styles.container, containerStyle]}>
      {
        heading &&
        <Text style={[swap ? styles.heading2 : styles.heading1, headingStyle]}>{heading}</Text>
      }
      {
        subHeading &&
        <Text style={[swap ? styles.heading1 : styles.heading2, subHeadingStyle]}>{subHeading}</Text>
      }
      {
        subHeading2 &&
        <Text style={[swap ? styles.heading1 : styles.heading1, subHeadingStyle, { marginTop: 5 }]}>{subHeading2}</Text>
      }
      <Image source={images.divider} style={[styles.divider, dividerStyle, tintColor && { tintColor: tintColor }]} resizeMode="contain" tintColor={tintColor} />
    </View>
  )
}

export default HeadingSection

const styles = StyleSheet.create({
  container: {
    maxWidth: SCREEN_WIDTH - (ms(15) * 2),
    alignItems: 'center',
    alignSelf: 'center'
  },
  heading1: {
    flexShrink: 1,
    fontFamily: fonts.regular,
    fontSize: nf(12),
    color: colors.black,
    textAlign: 'center',
    lineHeight: 20,
    textTransform: 'uppercase'
  },
  heading2: {
    flexShrink: 1,
    fontFamily: fonts.bold,
    fontSize: nf(16),
    lineHeight: 23,
    color: colors.black,
    textAlign: 'center',
    marginTop: 5,
    textTransform: 'uppercase'
  },
  divider: {
    width: ms(150),
    height: ms(10),
    marginTop: 15,
  }
})
