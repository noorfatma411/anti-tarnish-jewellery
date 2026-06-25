import { baseApi } from './baseApi';

export interface Product {
    _id: string;
    workshop?: { _id: string; name: string };
    category?: { _id: string; name: string };
    brand?: any;
    carModel?: any;
    glassTypeId?: string;
    name: string;
    slug: string;
    unit: string;
    shortDescription?: string;
    description: string;
    sku: string;
    serviceTime: string;
    mrp?: number;
    discount?: number;
    installationCharge: number;
    warranty?: string;
    certifications: string[];
    sensors: string[];
    features: string[];
    includedItems: string[];
    highlights: string[];
    compatibleModels?: {
        brand: { _id: string; name: string };
        model: { _id: string; name: string };
    }[];
    thumbnail?: string;
    images?: string[];
    basePrice: number;
    status: string;
    createdAt: string;
    updatedAt: string;
    inCart: boolean;
}

export interface ProductResponse {
    status: string;
    data: Product[];
    metaInfo?: {
        total: number;
        page: number;
        limit: number;
        pages: number;
        hasNextPage: boolean;
        hasPrevPage: boolean;
    };
}

export interface ProductQueryParams {
    cityId?: string;
    brandId?: string;
    carModelId?: string;
    glassTypeId?: string;
    page?: number;
    limit?: number;
}

export interface SingleProductResponse {
    status: string;
    data: Product;
}

export const productApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getProducts: builder.query<ProductResponse, ProductQueryParams | void>({
            query: (params) => ({
                url: '/products',
                method: 'GET',
                params: params || {},
            }),
            providesTags: ['Product'],
        }),
        getProductById: builder.query<SingleProductResponse, string>({
            query: (id) => ({
                url: `/products/${id}`,
                method: 'GET',
            }),
            providesTags: (result, error, id) => [{ type: 'Product', id }],
        }),
    }),
});

export const { useGetProductsQuery, useGetProductByIdQuery } = productApi;
