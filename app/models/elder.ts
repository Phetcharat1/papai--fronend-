export interface ElderInfo {
    elder_id: string;
    customer_id: string;
    first_name: string;
    last_name: string;
    full_name: string;
    birth_date: string; // "YYYY-MM-DD"
    age: number;
    congenital_disease: string | null;
    special_needs: string | null;
    address: string;
    latitude: number;
    longitude: number;
    emergency_name: string | null;
    emergency_tel: string | null;
    profile_image: string | null;
}

export interface ElderRequest {
    first_name: string;
    last_name: string;
    birth_date: string; // "YYYY-MM-DD"
    congenital_disease: string | null;
    special_needs: string | null;
    address: string;
    latitude: number;
    longitude: number;
    emergency_name: string | null;
    emergency_tel: string | null;
    profile_image: string | null;
}