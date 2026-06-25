import { baseApi } from './baseApi';

export interface Category {
    _id: string;
    workshopId: string;
    parentId: string | null;
    name: string;
    slug: string;
    image: string | null;
    status: string;
    createdAt: string;
    updatedAt: string;
}

export interface CategoryResponse {
    status: string;
    data: Category[];
    metaInfo: {
        total: number;
        page: number;
        limit: number;
        pages: number;
        hasNextPage: boolean;
        hasPrevPage: boolean;
    };
}

export const categoryApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getCategories: builder.query<CategoryResponse, void>({
            query: () => '/categories',
            providesTags: ['Category'],
        }),
    }),
});

export const { useGetCategoriesQuery } = categoryApi;
