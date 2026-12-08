/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState, useMemo } from 'react'
import { View, Text, StyleSheet, Image } from 'react-native'
import { icons } from '../../../shared/constants/icons'
import { colors } from '../../../shared/constants/colors'
import { fonts } from '../../../shared/constants/fonts'

type Props = {
    targetTime: string
}

const CountdownTimer: React.FC<Props> = ({ targetTime }) => {

    // Ensure correct UTC parsing
    const targetTimestamp = useMemo(() => {
        if (!targetTime) return 0

        let formattedTime = targetTime

        // If timezone missing, force UTC
        if (!targetTime.endsWith('Z') && !targetTime.includes('+')) {
            formattedTime = targetTime + 'Z'
        }

        return new Date(formattedTime).getTime()
    }, [targetTime])

    const calculateTimeLeft = () => {
        const now = Date.now()
        const difference = targetTimestamp - now

        if (!targetTimestamp || isNaN(targetTimestamp) || difference <= 0) {
            return {
                days: 0,
                hours: 0,
                minutes: 0,
                seconds: 0,
                expired: true,
            }
        }

        return {
            days: Math.floor(difference / (1000 * 60 * 60 * 24)),
            hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
            minutes: Math.floor((difference / (1000 * 60)) % 60),
            seconds: Math.floor((difference / 1000) % 60),
            expired: false,
        }
    }

    const [timeLeft, setTimeLeft] = useState(calculateTimeLeft())

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(calculateTimeLeft())
        }, 1000)

        return () => clearInterval(timer)
    }, [targetTimestamp])

    if (timeLeft.expired) {
        return <Text style={[styles.value, { marginTop: 10 }]}>Expired</Text>
    }

    return (
        <View style={styles.container}>
            <Image
                source={icons.stopwatch}
                style={styles.icon}
                resizeMode="contain"
                tintColor={colors.green3}
            />
            {
                timeLeft.days !== 0 &&
                <TimeBox label="D" value={timeLeft.days} />
            }
            {
                timeLeft.hours !== 0 &&
                <TimeBox label="H" value={timeLeft.hours} />
            }
            {
                timeLeft.minutes !== 0 &&
                <TimeBox label="M" value={timeLeft.minutes} />
            }
            <TimeBox label="S" value={timeLeft.seconds} />
        </View>
    )
}

const TimeBox = ({ label, value }: { label: string; value: number }) => (
    <View style={styles.box}>
        <Text style={styles.value}>
            {String(value).padStart(2, '0')}
            {label}
        </Text>
    </View>
)

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 10,
        alignSelf: 'baseline',
    },
    box: {
        alignItems: 'center',
        marginHorizontal: 3,
    },
    value: {
        fontSize: 10,
        fontFamily: fonts.bold,
        color: colors.red1,
    },
    icon: {
        width: 15,
        height: 15,
        marginRight: 5,
    },
})

export default CountdownTimer