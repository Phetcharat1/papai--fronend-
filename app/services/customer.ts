import { apiFetch } from "./apiClient";

export interface CustomerInfo {
    customer_id: string;
    line_id: string;
    first_name: string;
    last_name: string;
    full_name: string;
    tel: string;
    is_active: boolean;
    jwt_token?: string;
}

export interface CustomerRegisterRequest {
    line_id: string;
    first_name: string;
    last_name: string;
    tel: string;
}

export type LineLoginResponse =
    | {
        is_registered: false;
        line_id: string;
    }
    | {
        is_registered: true;
        role: string;
        profile: CustomerInfo;
    };

export const customerService = {
    ping: async () => {
        return apiFetch<{ message: string }>("/ping");
    },

    lineLogin: async (lineId: string) => {
        return apiFetch<LineLoginResponse>("/auth/line-login", {
            method: "POST",
            body: JSON.stringify({ line_id: lineId }),
        });
    },

    register: async (payload: CustomerRegisterRequest) => {
        return apiFetch<CustomerInfo>("/auth/register/customer", {
            method: "POST",
            body: JSON.stringify(payload),
        });
    },

    getProfile: async (customerId: string) => {
        return apiFetch<CustomerInfo>(`/customers/${customerId}`);
    },
};