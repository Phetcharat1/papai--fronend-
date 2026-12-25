export type LineProfile = {
    userId: string;
    displayName: string;
    pictureUrl?: string;
    statusMessage?: string;
};

export type LineLiff = {
    init: (config: { liffId: string }) => Promise<void>;
    isLoggedIn: () => boolean;
    login: (config?: { redirectUri?: string }) => void;
    logout: () => void;
    getProfile: () => Promise<LineProfile>;
};

export async function loadOfficialLiff(): Promise<LineLiff> {
    const { default: liff } = await import("@line/liff");
    return liff;
}

export type LineSessionStatus =
    | "loading"
    | "loggedOut"
    | "loggedIn"
    | "error"
    | "unconfigured";