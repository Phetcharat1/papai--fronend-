"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useLineSession } from "@/lib/use-line-session";
import { customerService } from "@/app/services/customer";

export default function LineLogin() {
    const router = useRouter();
    const { status, profile, errorMessage, login, logout, retry } =
        useLineSession();
    const [checkingBackend, setCheckingBackend] = useState(false);
    const [backendError, setBackendError] = useState("");

    useEffect(() => {
        if (status !== "loggedIn" || !profile) return;

        let cancelled = false;

        async function verifyWithBackend(userId: string) {
            try {
                setCheckingBackend(true);
                setBackendError("");

                sessionStorage.setItem("line_profile", JSON.stringify(profile));
                const res = await customerService.lineLogin(userId);
                if (cancelled) return;

                if (res.is_registered) {
                    sessionStorage.setItem(
                        "customer_profile",
                        JSON.stringify(res.profile)
                    );
                    router.replace("/profile");
                } else {
                    sessionStorage.removeItem("customer_profile");
                    router.replace("/selectrole");
                }
            } catch (err) {
                if (cancelled) return;
                setBackendError(
                    err instanceof Error ? err.message : "เชื่อมต่อเซิร์ฟเวอร์ไม่สำเร็จ"
                );
                setCheckingBackend(false);
            }
        }

        void verifyWithBackend(profile.userId);

        return () => {
            cancelled = true;
        };
    }, [status, profile, router]);

    const isBusy = status === "loading" || checkingBackend;

    return (
        <div className="bg-[#FBF5EC]">
            <div className="flex flex-col gap-5 bg-[#FBF5EC] min-h-screen w-full max-w-md mx-auto">
                <div className="flex justify-center items-center w-full pt-20">
                    <img
                        src="/profile-papai.png"
                        alt="profile-papai"
                        width={120}
                        height={120}
                        className="rounded-full object-cover"
                    />
                </div>

                <div className="flex flex-col items-center text-center mt-10 text-2xl text-red-950 px-10">
                    <h1 className="text-2xl font-bold">เริ่มต้นใช้งาน พาไป</h1>
                    <p className="mt-5">
                        บริการผู้ช่วยส่วนตัวที่เข้าใจ และดูแลคุณด้วยหัวใจ
                    </p>
                </div>

                <div className="flex flex-row gap-5 bg-[#ebe5cd] mx-5 p-2 rounded-md">
                    <div>
                        <img
                            src="/verified-icon.png"
                            alt="verified-icon"
                            width={70}
                            height={70}
                        />
                    </div>
                    <div className="flex flex-col">
                        <p className="text-black">บริการที่วางใจได้</p>
                        <p className="text-red-950">พนักงานทุกคนผ่านการตรวจสอบประวัติ</p>
                    </div>
                </div>

                {/* แสดงข้อความแจ้งเตือนกรณี LIFF หรือ Backend มีปัญหา */}
                {status === "unconfigured" && (
                    <p className="mx-5 rounded-lg bg-red-100 p-3 text-center text-sm text-red-800">
                        ยังไม่ได้ตั้งค่า NEXT_PUBLIC_LIFF_ID ในไฟล์ .env
                    </p>
                )}

                {(errorMessage || backendError) && (
                    <div className="mx-5 rounded-lg bg-red-100 p-3 text-center text-sm text-red-800">
                        <p>{errorMessage || backendError}</p>
                        <div className="mt-2 flex justify-center gap-3">
                            <button
                                type="button"
                                onClick={retry}
                                className="underline font-medium cursor-pointer"
                            >
                                ลองใหม่
                            </button>
                            {status === "loggedIn" && (
                                <button
                                    type="button"
                                    onClick={() => logout("/")}
                                    className="underline font-medium cursor-pointer"
                                >
                                    ออกจากระบบ LINE
                                </button>
                            )}
                        </div>
                    </div>
                )}

                <button
                    type="button"
                    disabled={isBusy || status === "unconfigured"}
                    onClick={() => login("/")}
                    className="flex flex-row gap-2 p-5 my-2 bg-red-900 mx-5 rounded-full justify-center items-center cursor-pointer hover:bg-red-800 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <img src="/line-icon.png" alt="line-icon" width={30} height={30} />
                    <span className="text-white">
                        {checkingBackend
                            ? "กำลังตรวจสอบข้อมูลสมาชิก..."
                            : status === "loading"
                                ? "กำลังเชื่อมต่อ LINE..."
                                : "เข้าสู่ระบบด้วย LINE"}
                    </span>
                </button>

                <div className="mt-auto mb-12 flex flex-col items-center">
                    <p className="text-black">หากท่านต้องการความช่วยเหลือ</p>
                    <a
                        href=""
                        className="text-red-950 cursor-pointer underline underline-offset-2"
                    >
                        ติดต่อเจ้าหน้าที่โดยตรง
                    </a>
                    <div className="flex flex-row justify-center mt-5 gap-2">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            height="20"
                            width="20"
                            viewBox="0 0 640 640"
                        >
                            <path
                                fill="rgb(188, 182, 182)"
                                d="M256 160L256 224L384 224L384 160C384 124.7 355.3 96 320 96C284.7 96 256 124.7 256 160zM192 224L192 160C192 89.3 249.3 32 320 32C390.7 32 448 89.3 448 160L448 224C483.3 224 512 252.7 512 288L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 288C128 252.7 156.7 224 192 224z"
                            />
                        </svg>
                        <p className="text-gray-500">ข้อมูลของคุณจะถูกเก็บเป็นความลับ</p>
                    </div>

                    <p className="text-center text-sm text-red-950 mx-5 mt-1">
                        ในการเข้าใช้งาน คุณยอมรับ{" "}
                        <Link
                            href="/terms"
                            className="underline underline-offset-2 hover:text-red-900"
                        >
                            ข้อตกลงและเงื่อนไข
                        </Link>{" "}
                        และ{" "}
                        <Link
                            href="/privacy"
                            className="underline underline-offset-2 hover:text-red-900"
                        >
                            นโยบายความเป็นส่วนตัว
                        </Link>{" "}
                        สำหรับการให้บริการดูแลผู้สูงอายุ
                    </p>
                </div>
            </div>
        </div>
    );
}