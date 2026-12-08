
import { View, Text, StyleSheet } from 'react-native'
import React, { memo, useEffect, useState } from 'react'
import { fonts } from '../../../shared/constants/fonts'
import { colors } from '../../../shared/constants/colors'
import { Marquee } from '@animatereactnative/marquee';


const END_DATE = new Date('2026-11-27T23:59:59')

const pad = (value: number) => String(value).padStart(2, '0')

const getTimeLeft = () => {
    const diff = Math.max(0, END_DATE.getTime() - Date.now())

    return {
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff / 3600000) % 24),
        minutes: Math.floor((diff / 60000) % 60),
        seconds: Math.floor((diff / 1000) % 60),
    }
}
const Timer = memo(() => {
    const [time, setTime] = useState(getTimeLeft)

    useEffect(() => {
        const interval = setInterval(() => {
            setTime(getTimeLeft())
        }, 1000)

        return () => clearInterval(interval)
    }, [])

    const timerItems = [
        { value: time.days, label: 'd' },
        { value: time.hours, label: 'h' },
        { value: time.minutes, label: 'm' },
        { value: time.seconds, label: 's' },
    ]

    return (
        <View style={styles.timerContainer}>
            {timerItems.map((item, index) => (
                <React.Fragment key={item.label}>
                    <View style={styles.timeBox}>
                        <Text style={styles.timeValue}>
                            {pad(item.value)}
                        </Text>

                        <Text style={styles.timeLabel}>
                            {item.label}
                        </Text>
                    </View>

                    {index !== timerItems.length - 1 && (
                        <Text style={styles.separator}>:</Text>
                    )}
                </React.Fragment>
            ))}
        </View>
    )
})

const MarqueeSection = memo(() => {

    return (
        <View style={styles.marqueeContainer}>
            <Marquee spacing={20} speed={1}>
                <Text style={[styles.offerText, styles.offerHighlight]}>
                    🖤 Black Friday Deals Are Live:{' '}
                    <Text style={styles.offerText}>
                        Save Up to 22% Sitewide!
                    </Text>
                </Text>
            </Marquee>
        </View>
    )
})

const OfferMarquee = () => {
    const [expired, setExpired] = useState(Date.now() >= END_DATE.getTime())

    useEffect(() => {
        const interval = setInterval(() => {
            if (Date.now() >= END_DATE.getTime()) {
                setExpired(true)
                clearInterval(interval)
            }
        }, 1000)

        return () => clearInterval(interval)
    }, [])

    if (expired) {
        return null
    }

    return (
        <View style={styles.container}>
            <View style={styles.mainRow}>
                <Timer />
                <MarqueeSection />
            </View>
        </View>
    )
}

export default memo(OfferMarquee)


const styles = StyleSheet.create({
    container: {
        backgroundColor: '#E5407F',
        paddingVertical: 10,
        marginTop: 5,
        overflow: 'hidden',
    },

    mainRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingLeft: 10,
    },

    timerContainer: {
        backgroundColor: colors.black,
        paddingHorizontal: 7,
        paddingVertical: 5,
        borderRadius: 10,
        flexDirection: 'row',
        alignItems: 'center',
        flexShrink: 0,
    },

    timeBox: {
        flexDirection: 'row',
        alignItems: 'baseline',
    },

    timeValue: {
        fontFamily: fonts.bold,
        color: colors.white,
        fontSize: 14,
    },

    timeLabel: {
        fontFamily: fonts.bold,
        color: colors.grey1,
        fontSize: 12,
        marginLeft: 2,
    },

    separator: {
        fontFamily: fonts.bold,
        color: colors.white,
        fontSize: 14,
        marginHorizontal: 3,
    },

    marqueeContainer: {
        flex: 1,
        marginLeft: 10,
        height: 24,
        overflow: 'hidden',
        justifyContent: 'center',
    },

    measureContainer: {
        position: 'absolute',
        opacity: 0,
        alignSelf: 'flex-start',
    },

    animatedContent: {
        flexDirection: 'row',
        alignItems: 'center',
        alignSelf: 'flex-start',
    },

    offerSet: {
        flexDirection: 'row',
        alignItems: 'center',
        flexShrink: 0,
        flexWrap: 'nowrap',
    },

    offerSpacing: {
        width: 30,
    },

    offerText: {
        fontFamily: fonts.bold,
        color: colors.white,
        fontSize: 14,
        flexShrink: 0,
        includeFontPadding: false,
    },

    offerHighlight: {
        color: colors.yellow8,
    },
})
