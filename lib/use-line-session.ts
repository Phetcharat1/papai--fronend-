"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
    loadOfficialLiff,
    type LineLiff,
    type LineProfile,
    type LineSessionStatus,
} from "./line";

const OAUTH_QUERY_KEYS = [
    "code",
    "state",
    "liffClientId",
    "liffRedirectUri",
    "liff.state",
    "error",
    "error_description",
    "liffOAuth2Error",
] as const;

let liffInit: Promise<LineLiff> | null = null;

function stripOAuthParamsFromUrl() {
    const url = new URL(window.location.href);
    let changed = false;
    for (const key of OAUTH_QUERY_KEYS) {
        if (url.searchParams.has(key)) {
            url.searchParams.delete(key);
            changed = true;
        }
    }
    if (changed) {
        window.history.replaceState(
            window.history.state,
            "",
            `${url.pathname}${url.search}${url.hash}`
        );
    }
}

function ensureLiff(
    loadLiff: () => Promise<LineLiff>,
    liffId: string
): Promise<LineLiff> {
    if (!liffInit) {
        liffInit = (async () => {
            const client = await loadLiff();
            try {
                await client.init({ liffId });
            } finally {
                stripOAuthParamsFromUrl();
            }
            return client;
        })().catch((error) => {
            liffInit = null;
            throw error;
        });
    }
    return liffInit;
}

export function useLineSession({
    loadLiff = loadOfficialLiff,
}: {
    loadLiff?: () => Promise<LineLiff>;
} = {}) {
    const liffId = process.env.NEXT_PUBLIC_LIFF_ID ?? "";
    const [status, setStatus] = useState<LineSessionStatus>(
        liffId ? "loading" : "unconfigured"
    );
    const [profile, setProfile] = useState<LineProfile | null>(null);
    const [errorMessage, setErrorMessage] = useState("");
    const liffRef = useRef<LineLiff | null>(null);
    const [attempt, setAttempt] = useState(0);

    useEffect(() => {
        if (!liffId) return;

        let cancelled = false;

        async function start() {
            try {
                const client = await ensureLiff(loadLiff, liffId);
                if (cancelled) return;

                liffRef.current = client;

                if (client.isLoggedIn()) {
                    const nextProfile = await client.getProfile();
                    if (cancelled) return;
                    setProfile(nextProfile);
                    setStatus("loggedIn");
                    return;
                }

                setProfile(null);
                setStatus("loggedOut");
            } catch (error) {
                if (cancelled) return;
                setErrorMessage(
                    error instanceof Error ? error.message : "Something went wrong."
                );
                setStatus("error");
            }
        }

        void start();
        return () => {
            cancelled = true;
        };
    }, [attempt, liffId, loadLiff]);

    const login = useCallback((redirectPath = "/") => {
        const redirectUri = new URL(redirectPath, window.location.origin).href;
        liffRef.current?.login({ redirectUri });
    }, []);

    const logout = useCallback((successUrl?: string) => {
        liffRef.current?.logout();
        setProfile(null);
        setStatus("loggedOut");
        if (successUrl) {
            window.location.replace(successUrl);
        }
    }, []);

    const retry = useCallback(() => {
        setErrorMessage("");
        setStatus("loading");
        setAttempt((value) => value + 1);
    }, []);

    return { errorMessage, login, logout, profile, retry, status };
}