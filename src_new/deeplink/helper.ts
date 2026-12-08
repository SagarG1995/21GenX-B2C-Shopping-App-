import { clearAllFilters, setFilterValues, setRefreshId, setSearchValue, setSelectedSort } from "../features/filter/filterSlice";
import { sortoption } from "../features/filter/variables";
import { setSearchValue as setSearchProductValue, setSearchProductFilterValues, setSelectedSearchProductSort } from "../features/filterSearch/filterSearchSlice";
import { clearSearchProductAllFilters } from "../features/filterSearch/filterSearchSlice";
import { store } from "../redux/store";

export const getQueryParams = (url: string): Record<string, string> => {
    const queryString = url.split('?')[1];

    if (!queryString) {
        return {};
    }

    const params = new URLSearchParams(queryString);
    const result: Record<string, string> = {};

    params.forEach((value, key) => {
        result[key] = value;
    });

    return result;
};

const normalizeArray = (value: any): string[] => {
    if (!value) return [];
    if (Array.isArray(value)) return value;

    return decodeURIComponent(String(value))
        .split(',')
        .map(v => v.trim())
        .filter(Boolean);
};

export const applyAllProductFilters = (params: any) => {
    const dispatch = store.dispatch;
    dispatch(clearAllFilters());
    dispatch(setSearchValue(''));

    if (params.search_query) {
        dispatch(setSearchValue(params.search_query));
    }
    dispatch(setRefreshId(Number(params.refreshId) || Date.now()));

    const mapping = [
        { param: 'child_category_id', key: 'category' },
        { param: 'gender', key: 'gender' },
        { param: 'brand_id', key: 'brand' },
        { param: 'country_id', key: 'country' },
        { param: 'awards', key: 'award' },
        { param: 'utility_tags', key: 'utility' },
    ] as const;


    mapping.forEach(({ param, key }) => {
        const values = normalizeArray(params[param]);
        if (values.length) {
            dispatch(
                setFilterValues({
                    key,
                    values,
                }),
            );
        }
    });

    // price
    if (params.min_price || params.max_price) {
        const min = params.min_price ?? '';
        const max = params.max_price ?? '';

        dispatch(
            setFilterValues({
                key: 'price',
                values: [`${min}-${max}`],
            }),
        );
    }

    //sort
    if (params.sort) {
        const sortOption = sortoption.find(
            item => item.tag.includes(params.sort)
        );

        if (sortOption) {
            dispatch(setSelectedSort(sortOption.slug));
        }
    }
};

export const applySearchProductFilters = (params: any) => {
    const dispatch = store.dispatch;
    dispatch(clearSearchProductAllFilters());
    dispatch(setSearchProductValue(''));

    if (params.search) {
        dispatch(setSearchProductValue(params.search));
    }

    const mapping = [
        { param: 'category', key: 'category' },
        { param: 'brand', key: 'brand' },
    ] as const;

    mapping.forEach(({ param, key }) => {
        const values = normalizeArray(params[param]);

        if (values.length) {
            dispatch(
                setSearchProductFilterValues({
                    key,
                    values,
                }),
            );
        }
    });

    // Handle price range
    if (params.min_price || params.max_price) {
        const min = params.min_price ?? '';
        const max = params.max_price ?? '';

        dispatch(
            setSearchProductFilterValues({
                key: 'price',
                values: [`${min}-${max}`],
            }),
        );
    }

    //sort
    if (params.sort) {
        const sortOption = sortoption.find(
            item => item.tag.includes(params.sort)
        );

        if (sortOption) {
            dispatch(setSelectedSearchProductSort(sortOption.tag[0]));
        }
    }

};