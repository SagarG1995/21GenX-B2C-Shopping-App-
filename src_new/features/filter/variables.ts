export const sortoption = [
    {
        title: 'Recommended',
        isChecked: false,
        slug: 'nosort',
        tag: ['recommended']
    },
    {
        title: 'Popularity',
        isChecked: false,
        tag: ['popular'],
        slug: 'propuler_product=true',
    },
    {
        title: 'Price - Low to High',
        isChecked: false,
        slug: 'sort[list_price]=1',
        tag: ['price-low']
    },
    {
        title: 'Price - High to Low',
        isChecked: false,
        slug: 'sort[list_price]=-1',
        tag: ['price-high']
    },
    {
        title: "What's New",
        isChecked: false,
        slug: 'sort[createdAt]=-1',
        tag: ['new']
    },
];
