import { baseApi } from './baseApi';

export interface Workshop {
    _id: string;
    ownerUserId: string;
    name: string;
    slug: string;
    email?: string;
    phone: string;
    description?: string;
    logo: string | null;
    status: string;
    createdAt: string;
    updatedAt: string;
    locations: {
        _id: string;
        workshop: string;
        city: {
            _id: string;
            name: string;
            state: string;
            country: string;
        };
        location: {
            _id: string;
            cityId: string;
            name: string;
            pincode: string;
        };
        code: string;
        isMain: boolean;
        status: string;
    }[];
}

export interface WorkshopResponse {
    status: string;
    data: Workshop[];
    metaInfo: {
        total: number;
        page: number;
        limit: number;
        pages: number;
        hasNextPage: boolean;
        hasPrevPage: boolean;
    };
}

export interface WorkshopLocation {
    _id: string;
    workshop: {
        _id: string;
        name: string;
        slug: string;
    };
    city: {
        _id: string;
        name: string;
    };
    location: {
        _id: string;
        name: string;
    };
    code: string;
    isMain: boolean;
    status: string;
    createdAt: string;
    updatedAt: string;
}

export interface WorkshopLocationResponse {
    status: string;
    data: WorkshopLocation[];
}

export const workshopApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getWorkshops: builder.query<WorkshopResponse, void>({
            query: () => '/workshops',
            providesTags: ['Workshop'],
        }),
        getWorkshopLocations: builder.query<WorkshopLocationResponse, string>({
            query: (workshopId) => `/workshops/${workshopId}/locations`,
            providesTags: (_result, _error, arg) => [{ type: 'WorkshopLocation', id: arg }],
        }),
    }),
});

export const { useGetWorkshopsQuery, useGetWorkshopLocationsQuery } = workshopApi;
