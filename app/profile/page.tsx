"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Phone, Asterisk, Pencil, LogOut } from "lucide-react";
import { useLineSession } from "@/lib/use-line-session";
import type { LineProfile } from "@/lib/line";
import { customerService, type CustomerInfo } from "@/app/services/customer";

export default function Profile() {
    const router = useRouter();
    const { profile: liffProfile, status, logout } = useLineSession();

    const [customer, setCustomer] = useState<CustomerInfo | null>(null);
    const [lineProfile, setLineProfile] = useState<LineProfile | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // ข้อมูลผู้สูงอายุ (ยังใช้ค่าจำลองไว้ก่อน จะเชื่อม API ตาราง elders ใน Step 3B)
    const elder = {
        name: "ยังไม่ได้ระบุชื่อ",
        age: "-",
        medical: "ยังไม่มีข้อมูล",
        contactName: "ยังไม่ได้ระบุ",
        phone: "-",
    };

    useEffect(() => {
        let cancelled = false;

        async function loadCustomerProfile() {
            try {
                setError("");

                // 1) ดึงรูป/ชื่อ LINE จาก LIFF หรือ sessionStorage
                const savedLine = sessionStorage.getItem("line_profile");
                if (liffProfile) {
                    setLineProfile(liffProfile);
                } else if (savedLine) {
                    setLineProfile(JSON.parse(savedLine) as LineProfile);
                }

                // 2) หา customer_id จาก sessionStorage เพื่อยิง GET /customers/:id ดึงข้อมูลสดจาก DB
                const savedCustomer = sessionStorage.getItem("customer_profile");
                if (savedCustomer) {
                    const parsed = JSON.parse(savedCustomer) as CustomerInfo;
                    const freshCustomer = await customerService.getProfile(
                        parsed.customer_id
                    );
                    if (cancelled) return;

                    setCustomer(freshCustomer);
                    sessionStorage.setItem(
                        "customer_profile",
                        JSON.stringify(freshCustomer)
                    );
                    setLoading(false);
                    return;
                }

                // 3) กรณีเปิด /profile ตรง ๆ (ไม่มี sessionStorage) แต่ LIFF ยังล็อกอินอยู่
                if (status === "loggedIn" && liffProfile) {
                    const res = await customerService.lineLogin(liffProfile.userId);
                    if (cancelled) return;

                    if (!res.is_registered) {
                        router.replace("/selectrole");
                        return;
                    }

                    const freshCustomer = await customerService.getProfile(
                        res.profile.customer_id
                    );
                    if (cancelled) return;

                    setCustomer(freshCustomer);
                    sessionStorage.setItem(
                        "customer_profile",
                        JSON.stringify(freshCustomer)
                    );
                    setLoading(false);
                    return;
                }

                // 4) ถ้ายังไม่ล็อกอิน LINE เลย ให้เด้งกลับหน้าแรก
                if (status === "loggedOut") {
                    router.replace("/");
                }
            } catch (err) {
                if (cancelled) return;
                setError(
                    err instanceof Error ? err.message : "โหลดข้อมูลโปรไฟล์ไม่สำเร็จ"
                );
                setLoading(false);
            }
        }

        void loadCustomerProfile();

        return () => {
            cancelled = true;
        };
    }, [liffProfile, status, router]);

    function handleLogout() {
        sessionStorage.removeItem("line_profile");
        sessionStorage.removeItem("customer_profile");
        logout("/");
    }

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-white">
                <p className="text-lg text-[#6B1D1D]">กำลังโหลดข้อมูลโปรไฟล์...</p>
            </div>
        );
    }

    return (
        <div className="flex flex-col items-center bg-[#ffffff] px-4 sm:px-6 pb-12 min-h-screen">
            {/* ส่วนหัว: รูป LINE + ชื่อบัญชี Customer ที่ดึงจาก Backend */}
            <div className="flex flex-col items-center mt-8 sm:mt-10">
                <div className="w-28 h-28 sm:w-32 sm:h-32">
                    <img
                        src={lineProfile?.pictureUrl || "/profile-papai.png"}
                        alt="profile"
                        className="w-full h-full rounded-full object-cover border-4 border-[#F2E3D0]"
                    />
                </div>

                <p className="mt-4 text-lg sm:text-xl font-bold text-black">
                    {customer?.full_name || "ยังไม่ได้ระบุชื่อ"}
                </p>
                <p className="text-sm text-gray-500">
                    {customer?.tel ? `เบอร์โทร: ${customer.tel}` : "โปรไฟล์ของคุณ"}
                </p>
            </div>

            <div className="w-full max-w-sm sm:max-w-md md:max-w-lg mt-6 flex flex-col gap-5">
                {error && (
                    <p className="rounded-lg bg-red-100 p-3 text-center text-sm text-red-800">
                        {error}
                    </p>
                )}

                {/* การ์ดข้อมูลบัญชีผู้ใช้งาน (ตาราง customers — ข้อมูลจริงจาก GET /customers/:id) */}
                <div className="bg-[#F5F2E9] p-4 sm:p-5 rounded-xl border border-[#EBE4D3]">
                    <p className="text-[#6B1D1D] font-bold mb-4">
                        ข้อมูลบัญชีผู้ใช้งาน (ลูกหลาน/ผู้จ้าง)
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <p className="text-sm text-gray-600 mb-1">ชื่อ-นามสกุล</p>
                            <div className="w-full bg-white border border-[#E5DEC9] rounded-lg px-4 py-2.5 text-black">
                                {customer?.full_name || "-"}
                            </div>
                        </div>

                        <div>
                            <p className="text-sm text-gray-600 mb-1">เบอร์โทรศัพท์</p>
                            <div className="flex items-center bg-white border border-[#E5DEC9] rounded-lg px-3 py-2.5 gap-2 text-black">
                                <Phone className="w-4 h-4 text-gray-500 shrink-0" />
                                <span>{customer?.tel || "-"}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* ส่วนข้อมูลผู้สูงอายุ (ตาราง elders — รอเชื่อม API ใน Step 3B) */}
                <div className="bg-[#F5F2E9] p-4 sm:p-5 rounded-xl border border-[#EBE4D3]">
                    <p className="text-[#6B1D1D] font-bold mb-4">ข้อมูลส่วนตัวผู้สูงอายุ</p>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div className="sm:col-span-2">
                            <p className="text-sm text-gray-600 mb-1">ชื่อ-นามสกุล</p>
                            <div className="w-full bg-white border border-[#E5DEC9] rounded-lg px-4 py-2.5 text-black">
                                {elder.name}
                            </div>
                        </div>

                        <div>
                            <p className="text-sm text-gray-600 mb-1">อายุ</p>
                            <div className="w-full bg-white border border-[#E5DEC9] rounded-lg px-4 py-2.5 text-black">
                                {elder.age}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-[#F5F2E9] p-4 sm:p-5 rounded-xl border border-[#EBE4D3]">
                    <p className="text-[#6B1D1D] font-bold mb-4">ข้อมูลทางการแพทย์</p>

                    <div>
                        <p className="text-sm text-gray-600 mb-1">โรคประจำตัวและยาที่ใช้</p>
                        <div className="w-full min-h-24 bg-white border border-[#E5DEC9] rounded-lg px-4 py-2.5 text-black whitespace-pre-line">
                            {elder.medical}
                        </div>
                        <p className="text-xs italic text-gray-500 mt-1">
                            ข้อมูลนี้จะถูกแบ่งปันกับผู้ดูแลที่ได้รับมอบหมายเท่านั้น
                        </p>
                    </div>
                </div>

                <div className="bg-[#F5F2E9] p-4 sm:p-5 rounded-xl border border-[#EBE4D3]">
                    <p className="text-[#6B1D1D] font-bold mb-4 flex items-center gap-1">
                        <Asterisk className="w-4 h-4 text-red-600" />
                        ติดต่อฉุกเฉิน
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <p className="text-sm text-gray-600 mb-1">ชื่อผู้ติดต่อ</p>
                            <div className="w-full bg-white border border-[#E5DEC9] rounded-lg px-4 py-2.5 text-black">
                                {elder.contactName}
                            </div>
                        </div>

                        <div>
                            <p className="text-sm text-gray-600 mb-1">เบอร์โทรศัพท์</p>
                            <div className="flex items-center bg-white border border-[#E5DEC9] rounded-lg px-3 py-2.5 gap-2 text-black">
                                <Phone className="w-4 h-4 text-gray-500 shrink-0" />
                                <span>{elder.phone}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <Link
                    href="/editprofile"
                    className="w-full bg-[#7A1C1C] hover:bg-[#5C1414] text-white font-bold py-3.5 rounded-xl mt-2 transition-colors flex items-center justify-center gap-2"
                >
                    <Pencil className="w-4 h-4" />
                    แก้ไขโปรไฟล์ผู้สูงอายุ
                </Link>

                {/* ปุ่มออกจากระบบ */}
                <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full border border-[#7A1C1C] text-[#7A1C1C] hover:bg-[#F5F2E9] font-bold py-3 rounded-xl cursor-pointer transition-colors flex items-center justify-center gap-2"
                >
                    <LogOut className="w-4 h-4" />
                    ออกจากระบบ
                </button>
            </div>
        </div>
    );
}