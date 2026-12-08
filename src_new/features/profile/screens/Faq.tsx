import { View, StyleSheet, ScrollView } from 'react-native'
import React, { useEffect, useState } from 'react'
import Header from '../component/Header'
import FullScreenLoader from '../../../shared/component/FullScreenLoader'
import { colors } from '../../../shared/constants/colors'
import CollapsableFaqButton from '../component/CollapsableFaqButton'
import { getFaqData } from '../profileApi'

const Faq = () => {

    const [data, setData] = useState([])
    const [loader, setLoader] = useState(false)

    const getFAQ = async () => {
        setLoader(true)
        const res = await getFaqData()
        setLoader(false)
        if (res?.success) {
            setData(res?.data)
        }
    }


    useEffect(() => {
        getFAQ()
    }, [])


    return (
        <View style={styles.container}>
            <Header heading="FAQ" />
            {/* <SearchInputBox
                containerStyle={{
                    marginHorizontal: 15,
                    marginTop: 5,
                    marginBottom: 15,
                }}
            /> */}

            <ScrollView contentContainerStyle={styles.content}>
                {
                    data.map((item, index) =>
                        <CollapsableFaqButton data={item} key={index + "faq"} />
                    )
                }
            </ScrollView>
            {
                loader &&
                <FullScreenLoader />
            }
        </View>
    )
}

export default Faq

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.white,
    },
    content: {
        flexGrow: 1,
        paddingHorizontal: 15,
        paddingBottom: 30,
        backgroundColor: colors.bgcolor,
    },
})