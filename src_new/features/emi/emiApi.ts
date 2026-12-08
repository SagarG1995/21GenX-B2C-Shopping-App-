import apiClient from "../../api/client"
import { endpoints } from "../../api/endpoints"
import { store } from "../../redux/store"
import { setCheckoutEmiPlans } from "./emiSlice"


export const getEmiPlans = async (amount: number) => {
    return await apiClient.get(endpoints.emiplans + 'amount=' + amount)
}

export const getGeneralEmiInfo = async (amount: number) => {
    const res = await apiClient.get(endpoints.emiplans + 'amount=' + amount)
    return res
}

export const getChcekoutEmiPlans = async (amount: number) => {

    const cartAmount = store.getState()?.cart?.cartMetaData?.grand_total || 0

    const res = await apiClient.get(endpoints.emiplans + 'amount=' + amount)
    if (res?.success && cartAmount > 0) {
        const b: any[] = res?.data?.banks ?? []
        const structuredData = b.map((bank: { plans: any[]; bankCode: any; bankName: any }) => {

            const obj = {
                bankCode: bank?.bankCode,
                bankName: bank?.bankName,
                plans: bank?.plans?.flatMap(i => {
                    return {
                        ...i,
                        actualPrice: cartAmount
                    }
                })
            }
            return obj
        });
        store.dispatch(setCheckoutEmiPlans(structuredData))
    }
    return null
}