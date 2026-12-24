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