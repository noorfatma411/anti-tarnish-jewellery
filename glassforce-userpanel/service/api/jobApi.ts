import { baseApi } from './baseApi';

export interface Product {
    name: string;
    carModel: string;
    quantity: number;
    price: number;
}

export interface Service {
    type: string;
    scheduledDate: string;
}

export interface Payment {
    status: string;
    amount: number;
    advance: number;
}

export interface Workshop {
    name: string;
    address?: string;
    phone?: string;
}

export interface Booking {
    id: string;
    bookingId: string;
    date: string;
    products: Product[];
    service: Service;
    payment: Payment;
    workshop?: Workshop;
    status: string;
}

export interface MetaInfo {
    currentPage: number;
    totalPages: number;
    totalItems: number;
    itemsPerPage: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
}

export interface GetMyBookingsResponse {
    status: string;
    data: {
        bookings: Booking[];
        metaInfo: MetaInfo;
    };
}

export const jobApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getMyBookings: builder.query<GetMyBookingsResponse, { page?: number; limit?: number } | void>({
            query: (params) => ({
                url: '/jobs/my-bookings',
                method: 'GET',
                params: params ? params : undefined,
            }),
            providesTags: ['Booking'],
        }),
    }),
});

export const { useGetMyBookingsQuery } = jobApi;
