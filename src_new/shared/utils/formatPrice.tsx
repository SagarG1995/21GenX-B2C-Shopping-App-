

export const formatPrice = (amount: number | string) => {
    return new Intl.NumberFormat('en-IN').format(Number(amount || 0))
}