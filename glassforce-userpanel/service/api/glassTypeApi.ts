import { baseApi } from './baseApi';

export interface GlassType {
    _id: string;
    name: string;
    slug: string;
    description: string;
    image: string | null;
    status: string;
    createdAt: string;
    updatedAt: string;
}

export interface GlassTypeResponse {
    status: string;
    data: GlassType[];
    metaInfo: {
        total: number;
        page: number;
        limit: number;
        pages: number;
        hasNextPage: boolean;
        hasPrevPage: boolean;
    };
}

export const glassTypeApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getGlassTypes: builder.query<GlassTypeResponse, void>({
            query: () => '/glass-types',
            providesTags: ['GlassType'],
        }),
    }),
});

export const { useGetGlassTypesQuery } = glassTypeApi;
