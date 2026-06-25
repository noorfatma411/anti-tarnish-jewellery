import { baseApi } from './baseApi';

export interface City {
    _id: string;
    name: string;
    state: string;
    country: string;
    image?: string;
}

export interface Location {
    _id: string;
    cityId: City;
    name: string;
    pincode: string;
    latitude: number | null;
    longitude: number | null;
}

export interface LocationResponse {
    status: string;
    data: Location[];
    metaInfo: {
        total: number;
        page: number;
        limit: number;
        pages: number;
        hasNextPage: boolean;
        hasPrevPage: boolean;
    };
}

export const locationApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getLocations: builder.query<LocationResponse, void>({
            query: () => '/locations',
            providesTags: ['Location'],
        }),
    }),
});

export const { useGetLocationsQuery } = locationApi;
