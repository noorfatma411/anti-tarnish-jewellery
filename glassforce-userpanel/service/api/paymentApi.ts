import { baseApi } from './baseApi';

export interface CreateOrderRequest {
    jobId: string;
    paymentType: "ADVANCE" | "FINAL" | "FULL";
    gateway: "payu" | "razorpay";
}

export interface CreateOrderResponse {
    status: string;
    data: any;
}

export const paymentApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        createPaymentOrder: builder.mutation<CreateOrderResponse, CreateOrderRequest>({
            query: (body) => ({
                url: '/payments/create-order',
                method: 'POST',
                data: body,
            }),
        }),
    }),
});

export const { useCreatePaymentOrderMutation } = paymentApi;
