import { supabase } from '../utils/supabase';

// export async function fetchLocations(lng: number, lat: number, radius: number) {
//     const { data, error } = await supabase.rpc('get_locations_in_radius', {
//         long: lng,
//         lat: lat,
//         radius_m: radius,
//     });

//     if (error) {
//         console.error("Supabase RPC Error:", error);
//         throw error;
//     }

//     return data ?? []; 
// }

export async function fetchLocationsInView(bounds: { minLat: number, minLng: number, maxLat: number, maxLng: number }) {
    const { data, error } = await supabase.rpc('get_locations_in_view', {
        min_lat: bounds.minLat,
        min_long: bounds.minLng,
        max_lat: bounds.maxLat,
        max_long: bounds.maxLng,
    });
    if (error) throw error;
    return data ?? [];
}












// export async function fetchLocations() {
//     const { data, error } = await supabase
//         .from('locations')
//         .select(`
//             id,
//             name,
//             insulin_type,
//             brand,
//             format,
//             last_verified,
//             location
//             `);

//     console.log("LOCATIONS: ", data)

//     if (error) throw error;
//     return data ?? [];
// }

// export async function addLocation(locationData: any) {
//     const { lng, lat, name, ...rest } = locationData;

//     const { data, error } = await supabase
//         .from('locations')
//         .insert([{
//             ...rest,
//             name,
//             // Format as POINT(longitude latitude)
//             location: `POINT(${lng} ${lat})`
//         }]);

//     if (error) throw error;
//     return data;
// }
