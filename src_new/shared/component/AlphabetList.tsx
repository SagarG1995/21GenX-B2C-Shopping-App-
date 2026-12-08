import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native'
import React, { FC, memo, useEffect, useRef, useState } from 'react'
import { fonts } from '../constants/fonts'
import { colors } from '../constants/colors'
import { nf } from '../constants/scale'

interface AlphabetListInterface {

    onPressLetter?: (letter: any) => void,
    containerStyle?: any
}

const AlphabetList: FC<AlphabetListInterface> = ({
    onPressLetter,
    containerStyle
}) => {

    const [time, setTime] = useState(0)
    const timerRef = useRef<NodeJS.Timeout | null>(null);
    const [showHighlight, setShowHighlight] = useState(false)
    const [activeIdx, setActiveIdx] = useState(-1)

    const letters = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"]

    useEffect(() => {
        closeTimer();
        return () => {
            closeTimer()
        }
    }, []);

    useEffect(() => {
        if (time === 2) {
            closeTimer()
        }
    }, [time])

    const startTimer = () => {
        if (timerRef.current) {
            closeTimer() // Clear any previous timers
        }
        setShowHighlight(true)
        timerRef.current = setInterval(() => {
            setTime(prev => prev + 1);
        }, 1000);
    }

    const closeTimer = () => {
        if (timerRef.current) {
            clearInterval(timerRef.current)
            setShowHighlight(false)
            setTime(0)
        }
    }

    const onPress = (index: number) => {
        setActiveIdx(index)
        startTimer()
        onPressLetter &&
            onPressLetter(index === -1 ? null : letters[index])
    }


    return (
        <ScrollView showsVerticalScrollIndicator={false} style={[styles.container, containerStyle]} contentContainerStyle={{ flexGrow: 1, paddingVertical: 10 }}>
            <TouchableOpacity onPress={() => onPress(-1)} style={[styles.button, { paddingHorizontal: 5 }]}>
                {
                    (activeIdx === -1 && showHighlight) &&
                    <View style={styles.highlightBox}>
                        <Text style={styles.highlightText}>
                            All
                        </Text>
                    </View>
                }
                <Text numberOfLines={1} style={[styles.letter, activeIdx === -1 && styles.activeLetter]}>#</Text>
            </TouchableOpacity>
            {
                letters.map((item, index) =>
                    <TouchableOpacity onPress={() => onPress(index)} style={[styles.button]} key={index + "_A"}>
                        {
                            (activeIdx === index && showHighlight) &&
                            <View style={styles.highlightBox}>
                                <Text style={styles.highlightText}>
                                    {item}
                                </Text>
                            </View>
                        }
                        <Text style={[styles.letter, activeIdx === index && styles.activeLetter]}>{item}</Text>
                    </TouchableOpacity>
                )
            }
        </ScrollView>
    )
}

export default memo(AlphabetList)

const styles = StyleSheet.create({
    container: {
        // backgroundColor: 'red',
        position: 'absolute',
        right: 0,
        height: '70%',
        width: 50,
        zIndex: 9,
        top: '50%',
        transform: [{
            translateY: -250
        }],
        overflow: 'visible',
    },
    button: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 2,
        marginTop: 4,
    },
    letter: {
        flexShrink: 1,
        fontFamily: fonts.regular,
        fontSize: nf(14),
        color: colors.black
    },
    activeButton: {
        // paddingVertical: 3,
        // paddingHorizontal: 3
    },
    activeLetter: {
        fontFamily: fonts.bold,
        fontSize: nf(16)
    },
    highlightBox: {
        position: 'absolute',
        right: 40,
        width: 50,
        height: 30,
        backgroundColor: colors.black,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 999,
        elevation: 10,
    },
    highlightText: {
        fontFamily: fonts.regular,
        fontSize: nf(16),
        color: colors.white
    }
})