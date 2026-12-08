
import { View, StyleSheet } from 'react-native'
import React, { FC, memo, } from 'react'
import CategorySection from '../component/CategorySection'
import { useAppSelector } from '../../../redux/store'

interface CategoryTemplate1Interface {
  sectionId?: string
}

const CategoryTemplate1: FC<CategoryTemplate1Interface> = ({
  sectionId = '',
}) => {

  const { cmsData } = useAppSelector(state => state?.home)
  const categoryTemplate1: any = cmsData?.[sectionId] || null
  const parentCategory = categoryTemplate1?.parentCategory ?? []


  // if (!categoryTemplate1) {
  //   return null
  // }
  return (
    <View style={styles.container}>
      {
        parentCategory?.length > 0 &&
        <CategorySection
          data={parentCategory}
        />
      }
    </View>
  )
}

export default memo(CategoryTemplate1)

const styles = StyleSheet.create({
  container: {
    // backgroundColor: 'red'
  }
})
