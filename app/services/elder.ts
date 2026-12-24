import { apiFetch } from "./apiClient";
import type { ElderInfo, ElderRequest } from "@/app/models/elder";

export const elderService = {
    getByCustomer: async (customerId: string) => {
        return apiFetch<ElderInfo[]>(`/customers/${customerId}/elders`);
    },

    getById: async (elderId: string) => {
        return apiFetch<ElderInfo>(`/elders/${elderId}`);
    },

    create: async (customerId: string, payload: ElderRequest) => {
        return apiFetch<ElderInfo>(`/customers/${customerId}/elders`, {
            method: "POST",
            body: JSON.stringify(payload),
        });
    },

    update: async (elderId: string, payload: ElderRequest) => {
        return apiFetch<ElderInfo>(`/elders/${elderId}`, {
            method: "PUT",
            body: JSON.stringify(payload),
        });
    },

    remove: async (elderId: string) => {
        return apiFetch<{ message: string }>(`/elders/${elderId}`, {
            method: "DELETE",
        });
    },
};