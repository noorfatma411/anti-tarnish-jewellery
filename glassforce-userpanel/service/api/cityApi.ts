import { baseApi } from './baseApi';

export interface City {
    _id: string;
    name: string;
    state: string;
    country: string;
    image?: string;
    createdAt: string;
    updatedAt: string;
}

export interface CityLocation {
    _id: string;
    cityId: string;
    name: string;
    pincode: string;
    latitude: number | null;
    longitude: number | null;
    createdAt: string;
    updatedAt: string;
}

export interface CityResponse {
    status: string;
    data: City[];
    metaInfo: {
        total: number;
        page: number;
        limit: number;
        pages: number;
        hasNextPage: boolean;
        hasPrevPage: boolean;
    };
}

export interface CityLocationResponse {
    status: string;
    data: CityLocation[];
}

export const cityApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getCities: builder.query<CityResponse, void>({
            query: () => '/cities',
            providesTags: ['Location'], // Reusing Location tag or could add 'City'
        }),
        getCityLocations: builder.query<CityLocationResponse, string>({
            query: (cityId) => `/cities/${cityId}/locations`,
            providesTags: (_result, _error, arg) => [{ type: 'Location', id: arg }],
        }),
    }),
});

export const { useGetCitiesQuery, useGetCityLocationsQuery } = cityApi;
