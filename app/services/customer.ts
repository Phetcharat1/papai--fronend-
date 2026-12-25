import { apiFetch } from "./apiClient";
import type {
    CustomerInfo,
    CustomerRegisterRequest,
    LineLoginResponse,
} from "@/app/models/customer";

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