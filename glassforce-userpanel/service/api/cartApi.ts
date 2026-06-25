import { baseApi } from './baseApi';

export interface CartItem {
    product: any;
    quantity: number;
    subtotal: number;
}

export interface CartData {
    id: string;
    customerId: string;
    items: CartItem[];
    totalItems: number;
    grandTotal: number;
    createdAt: string;
    updatedAt: string;
}

export interface AddToCartRequest {
    productId: string;
    quantity: number;
}

export interface AddToCartResponse {
    status: string;
    data: CartData;
}

export interface UpdateQuantityRequest {
    productId: string;
    quantity: number;
}

export interface RemoveFromCartRequest {
    productId: string;
}


export interface GetCartResponse {
    status: string;
    data: CartData | null;
}

export interface CheckoutRequest {
    locationId?: string;
    jobType?: "IN_SHOP" | "HOME_REPAIR" | "WORKSHOP_REPAIR" | string;
    advanceAmount?: number;
    scheduledDate?: string;
    scheduledTime?: string;
}

export interface CheckoutResponse {
    status: string;
    data: {
        job: any;
        paymentOrder?: any;
    };
}

export const cartApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getCart: builder.query<GetCartResponse, void>({
            query: () => ({
                url: '/carts',
                method: 'GET',
            }),
            providesTags: ['Cart'],
        }),
        addToCart: builder.mutation<AddToCartResponse, AddToCartRequest>({
            query: (body) => ({
                url: '/carts',
                method: 'POST',
                data: body,
            }),
            invalidatesTags: ['Cart'],
        }),
        checkout: builder.mutation<CheckoutResponse, CheckoutRequest>({
            query: (body) => ({
                url: '/carts/checkout',
                method: 'POST',
                data: body,
            }),
            invalidatesTags: ['Cart'],
        }),
        updateQuantity: builder.mutation<GetCartResponse, UpdateQuantityRequest>({
            query: ({ productId, quantity }) => ({
                url: `/carts/items/${productId}`,
                method: 'PUT',
                data: { quantity },
            }),
            invalidatesTags: ['Cart'],
        }),
        removeFromCart: builder.mutation<GetCartResponse, RemoveFromCartRequest>({
            query: ({ productId }) => ({
                url: `/carts/items/${productId}`,
                method: 'DELETE',
            }),
            invalidatesTags: ['Cart'],
        }),
    }),
});

export const { useAddToCartMutation, useGetCartQuery, useCheckoutMutation, useUpdateQuantityMutation, useRemoveFromCartMutation } = cartApi;
