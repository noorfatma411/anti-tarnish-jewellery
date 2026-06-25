import { baseApi } from './baseApi';

export interface Brand {
    _id: string;
    name: string;
    slug: string;
    image: string | null;
    status: string;
    createdAt: string;
    updatedAt: string;
}

export interface BrandResponse {
    status: string;
    data: Brand[];
    metaInfo: {
        total: number;
        page: number;
        limit: number;
        pages: number;
        hasNextPage: boolean;
        hasPrevPage: boolean;
    };
}

export interface CarModel {
    _id: string;
    brandId: string;
    name: string;
    slug: string;
    image: string | null;
    status: string;
    createdAt: string;
    updatedAt: string;
}

export interface CarModelResponse {
    status: string;
    data: CarModel[];
}

export const brandApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getBrands: builder.query<BrandResponse, void>({
            query: () => '/brands',
            providesTags: ['Brand'],
        }),
        getBrandModels: builder.query<CarModelResponse, string>({
            query: (brandId) => `/brands/${brandId}/models`,
            providesTags: (_result, _error, arg) => [{ type: 'CarModel', id: arg }],
        }),
    }),
});

export const { useGetBrandsQuery, useGetBrandModelsQuery } = brandApi;
