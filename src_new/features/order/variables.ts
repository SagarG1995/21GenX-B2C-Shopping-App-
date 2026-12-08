import moment from "moment";
import { icons } from "../../shared/constants/icons";


export const orderfiltermenu = [
    {
        title: 'All',
        slug: 'all',
        tag: 'all',
        icon: icons.shop,
    },
    {
        title: 'On Transit',
        slug: 'status=shipped',
        tag: 'shipped',
        icon: icons.truck,
    },
    {
        title: 'Received',
        slug: 'status=delivered',
        tag: 'delivered',
        icon: icons.boxoutline,
    },
    {
        title: 'Cancelled',
        slug: 'status=cancelled',
        tag: 'cancelled',
        icon: icons.cancelcircle,
    },
];

export const orderstatus = [
    {
        label: 'Order Pending',
        value: 'pending',
        icon: icons.clockgreen,
    },
    {
        label: 'Placed',
        value: 'order_placed',
        icon: icons.greentick,
    },
    {
        label: 'In Progress',
        value: 'processing',
        icon: icons.clockgreen,
    },
    {
        label: 'Out For Delivery',
        value: 'out_for_delivery',
        icon: icons.shipping,
    },
    {
        label: 'Delivered',
        value: 'delivered',
        icon: icons.greentick,
    },
    {
        label: 'Cancelled',
        value: 'cancelled',
        icon: icons.cross2,
    },
    {
        label: 'Request Cancelled',
        value: 'cancel_request',
        icon: icons.cross2,
    },
    {
        label: 'Shipped',
        value: 'shipped',
        icon: icons.shippingtick,
    },
    {
        label: 'Order Returned',
        value: 'returned',
        icon: icons.boxduotone,
    },
    {
        label: 'Return Requested',
        value: 'return_request',
        icon: icons.boxreturn,
    },
    {
        label: 'Return Picked Up',
        value: 'return_picked_up',
        icon: icons.boxgrenntick,
    },
];

export const returnreason = [
    {
        label: 'Received wrong item',
        value: 'Received wrong item',
    },
    {
        label: 'Item is damaged',
        value: 'Item is damaged',
    },
    {
        label: 'Wrong item was sent',
        value: 'Wrong item was sent',
    },
    {
        label: "Item defective or doesn't work",
        value: "Item defective or doesn't work",
    },
    {
        label: 'Return against replacement',
        value: 'Return against replacement',
    },
    {
        label: 'Missing parts or accessories',
        value: 'Missing parts or accessories',
    },
    {
        label: 'Not as described',
        value: 'Not as described',
    },
    {
        label: 'Wrong item or Wrong colour was sent',
        value: 'Wrong item or Wrong colour was sent',
    },
    {
        label: 'Items or parts missing',
        value: 'Items or parts missing',
    },
    {
        label: 'Other',
        value: 'Other',
    },
];

export const cancelreason = [
    {
        label: 'Found a better alternative',
        value: 'Found a better alternative',
    },
    {
        label: 'Product did not meet expectations',
        value: 'Product did not meet expectations',
    },
    {
        label: 'Difficult to use or navigate',
        value: 'Difficult to use or navigate',
    },
    {
        label: 'Lack of desired features or functionality',
        value: 'Lack of desired features or functionality',
    },
    {
        label: 'Poor customer support or service',
        value: 'Poor customer support or service',
    },
    {
        label: 'Unresolved bugs or technical issues',
        value: 'Unresolved bugs or technical issues',
    },
    {
        label: 'Price or cost-related concerns',
        value: 'Price or cost-related concerns',
    },
    {
        label: 'Product performance was unsatisfactory',
        value: 'Product performance was unsatisfactory',
    },
    {
        label: 'Incompatible with existing systems or software',
        value: 'Incompatible with existing systems or software',
    },
    {
        label: 'Security or privacy concerns',
        value: 'Security or privacy concerns',
    },
];

export const pickupdates: any = [
    {
        dateformat: moment(new Date()).add(1, "day").format("YYYY-MM-DD HH:mm:ss"),
        textformat: moment(new Date()).add(1, "day").format("DD MMM YYYY"),
    },
    {
        dateformat: moment(new Date()).add(2, "day").format("YYYY-MM-DD HH:mm:ss"),
        textformat: moment(new Date()).add(2, "day").format("DD MMM YYYY"),
    },
    {
        dateformat: moment(new Date()).add(3, "day").format("YYYY-MM-DD HH:mm:ss"),
        textformat: moment(new Date()).add(3, "day").format("DD MMM YYYY"),
    }
]

export type StepPayload =
    | { type: 'rating'; value: number }
    | { type: 'tags'; value: string[] };

export const POSITIVE_TAGS = [
    {
        value: 'premium_quality',
        label: 'Premium Quality',
    },
    {
        value: 'innovative',
        label: 'Innovative',
    },
    {
        value: 'packaging',
        label: 'Packaging',
    },
    {
        value: 'value_for_money',
        label: 'Value for money'
    },
    {
        value: 'fast_delivery',
        label: 'Fast Delivery',
    },
    {
        value: 'luxury_feel',
        label: 'Luxury Feel',
    },
    {
        value: 'unique_product',
        label: 'Unique Product',
    },
    {
        value: 'other',
        label: 'Other',
    },
];

export const NEGATIVE_TAGS = [
    {
        value: 'quality_issue',
        label: 'Quality issue',
    },
    {
        value: 'missing_item',
        label: 'Missing item',
    },
    {
        value: 'damaged_package',
        label: 'Damaged Package',
    },
    {
        value: 'needs_assistance',
        label: 'Need assistance',
    },
    {
        value: 'delivery_experience',
        label: 'Delivery experience',
    },
    {
        value: 'other',
        label: 'Other',
    },
];

export const REVIEW_OPTIONS = {
    usability_discovery: [
        { label: 'Very difficult', value: 'Very Difficult', icon: icons.angry },
        { label: 'Difficult', value: 'Difficult', icon: icons.frowning },
        { label: 'Natural', value: 'Natural', icon: icons.slightlysmiling },
        { label: 'Easy', value: 'Easy', icon: icons.smiling },
        { label: 'Very Easy', value: 'Very Easy', icon: icons.daatkelano },
    ],
    checkout_fulfillment: [
        { label: 'Very Poor', value: 'Very Poor', icon: icons.angry },
        { label: 'Poor', value: 'Poor', icon: icons.frowning },
        { label: 'Average', value: 'Average', icon: icons.slightlysmiling },
        { label: 'Good', value: 'Good', icon: icons.smiling },
        { label: 'Excellent', value: 'Excellent', icon: icons.daatkelano },
    ]
}