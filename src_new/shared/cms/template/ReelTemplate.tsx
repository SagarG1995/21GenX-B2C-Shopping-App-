import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native'
import React, { FC, memo, useCallback, useState } from 'react'
import CacheImage from '../../component/CacheImage'
import HeadingSection from '../component/HeadingSection'
import { SCREEN_WIDTH } from '../../constants/dimensions'
import { colors } from '../../constants/colors'
import { useAppSelector } from '../../../redux/store'
import ReelsSlider from '../component/ReelsSlider'

interface ReelTemplateInterface {
    sectionId: string
}

const ReelTemplate: FC<ReelTemplateInterface> = ({
    sectionId
}) => {

    const { cmsData } = useAppSelector(state => state.home)
    const reelTemplate = cmsData?.[sectionId]
    const [showModal, setShowModal] = useState(false)
    const [selectedReel, setSelectedReel] = useState<any>(null)

    const onPressCard = (d: any) => {
        setSelectedReel(d)
        setShowModal(true)
    }

    const renderItem = useCallback(({ item }: any) => {
        return (
            <TouchableOpacity style={styles.card} onPress={() => onPressCard(item)}>
                <CacheImage
                    uri={item?.thumbnail}
                    resizeMode='cover'
                    style={styles.cardImage}
                />
                <View style={styles.circle}>
                    <Text style={styles.icon}>▶︎</Text>
                </View>
            </TouchableOpacity>
        )
    }, [])

    return (
        <View style={styles.container}>
            <HeadingSection
                subHeading={reelTemplate?.heading}
                subHeading2={reelTemplate?.subHeading}
            />
            <FlatList
                data={reelTemplate?.videos || []}
                keyExtractor={(item) => item?.video}
                renderItem={renderItem}
                horizontal
                style={{
                    marginTop: 20
                }}
                contentContainerStyle={{
                    paddingHorizontal: 15,
                    gap: 15
                }}
                showsHorizontalScrollIndicator={false}
            />
            {
                showModal &&
                <ReelsSlider reels={[selectedReel, ...reelTemplate?.videos.filter((i: any) => i?.video !== selectedReel?.video)]} onClose={() => setShowModal(false)} />
            }
        </View>
    )
}

export default memo(ReelTemplate)

const styles = StyleSheet.create({
    container: {
        // backgroundColor: 'red'
    },
    card: {
        width: (SCREEN_WIDTH / 3),
        height: (SCREEN_WIDTH / 2),
        borderRadius: 10,
        overflow: 'hidden',
        justifyContent: 'center',
        alignItems: 'center'
    },
    cardImage: {
        width: '100%',
        height: '100%'
    },
    circle: {
        position: 'absolute',
        zIndex: 9,
        width: 30,
        height: 30,
        borderRadius: 15,
        borderWidth: 1,
        borderColor: colors.white,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors.transparentBlack
    },
    icon: {

        color: colors.white,
    }
})