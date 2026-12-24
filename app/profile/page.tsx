"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Phone, Asterisk, Pencil, LogOut, Plus, MapPin } from "lucide-react";
import { useLineSession } from "@/lib/use-line-session";
import type { LineProfile } from "@/lib/line";
import { customerService } from "@/app/services/customer";
import type { CustomerInfo } from "@/app/models/customer";
import { elderService } from "@/app/services/elder";
import type { ElderInfo } from "@/app/models/elder";

export default function Profile() {
    const router = useRouter();
    const { profile: liffProfile, status, logout } = useLineSession();

    const [customer, setCustomer] = useState<CustomerInfo | null>(null);
    const [lineProfile, setLineProfile] = useState<LineProfile | null>(null);
    const [elders, setElders] = useState<ElderInfo[]>([]);
    const [selectedElderId, setSelectedElderId] = useState<string>("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let cancelled = false;

        async function loadAllData(customerId: string) {
            const [freshCustomer, elderList] = await Promise.all([
                customerService.getProfile(customerId),
                elderService.getByCustomer(customerId),
            ]);
            if (cancelled) return;

            setCustomer(freshCustomer);
            sessionStorage.setItem("customer_profile", JSON.stringify(freshCustomer));

            setElders(elderList);
            if (elderList.length > 0) {
                setSelectedElderId(elderList[0].elder_id);
            }
            setLoading(false);
        }

        async function init() {
            try {
                setError("");

                const savedLine = sessionStorage.getItem("line_profile");
                if (liffProfile) {
                    setLineProfile(liffProfile);
                } else if (savedLine) {
                    setLineProfile(JSON.parse(savedLine) as LineProfile);
                }

                const savedCustomer = sessionStorage.getItem("customer_profile");
                if (savedCustomer) {
                    const parsed = JSON.parse(savedCustomer) as CustomerInfo;
                    await loadAllData(parsed.customer_id);
                    return;
                }

                if (status === "loggedIn" && liffProfile) {
                    const res = await customerService.lineLogin(liffProfile.userId);
                    if (cancelled) return;

                    if (!res.is_registered) {
                        router.replace("/selectrole");
                        return;
                    }

                    await loadAllData(res.profile.customer_id);
                    return;
                }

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

        void init();

        return () => {
            cancelled = true;
        };
    }, [liffProfile, status, router]);

    function handleLogout() {
        sessionStorage.removeItem("line_profile");
        sessionStorage.removeItem("customer_profile");
        logout("/");
    }

    const selectedElder =
        elders.find((e) => e.elder_id === selectedElderId) ?? elders[0] ?? null;

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-white">
                <p className="text-lg text-[#6B1D1D]">กำลังโหลดข้อมูลโปรไฟล์...</p>
            </div>
        );
    }

    return (
        <div className="flex flex-col items-center bg-[#ffffff] px-4 sm:px-6 pb-12 min-h-screen">
            {/* ส่วนหัว: รูป LINE + ชื่อบัญชี Customer */}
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

                {/* การ์ดข้อมูลบัญชีผู้ใช้งาน (customers) */}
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

                {/* แถบเลือกผู้สูงอายุ (รองรับหลายคนใน 1 บัญชี) */}
                <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                        <p className="text-[#6B1D1D] font-bold">
                            โปรไฟล์ผู้สูงอายุ ({elders.length} คน)
                        </p>
                        <Link
                            href="/editprofile"
                            className="text-sm bg-[#7A1C1C] hover:bg-[#5C1414] text-white px-3 py-1.5 rounded-lg flex items-center gap-1 transition-colors"
                        >
                            <Plus className="w-4 h-4" />
                            เพิ่มผู้สูงอายุ
                        </Link>
                    </div>

                    {elders.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                            {elders.map((item) => {
                                const isActive = item.elder_id === selectedElder?.elder_id;
                                return (
                                    <button
                                        key={item.elder_id}
                                        type="button"
                                        onClick={() => setSelectedElderId(item.elder_id)}
                                        className={`px-3.5 py-1.5 rounded-full text-sm font-medium border cursor-pointer transition-colors ${isActive
                                                ? "bg-[#7A1C1C] text-white border-[#7A1C1C]"
                                                : "bg-[#F5F2E9] text-[#6B1D1D] border-[#EBE4D3] hover:bg-[#EBE4D3]"
                                            }`}
                                    >
                                        {item.full_name}
                                    </button>
                                );
                            })}
                        </div>
                    )}
                </div>

                {!selectedElder ? (
                    <div className="bg-[#F5F2E9] p-6 rounded-xl border border-[#EBE4D3] text-center flex flex-col items-center gap-3">
                        <p className="text-gray-600">
                            ยังไม่มีข้อมูลโปรไฟล์ผู้สูงอายุในบัญชีนี้
                        </p>
                        <Link
                            href="/editprofile"
                            className="bg-[#7A1C1C] hover:bg-[#5C1414] text-white font-bold px-5 py-2.5 rounded-xl flex items-center gap-2 transition-colors"
                        >
                            <Plus className="w-4 h-4" />
                            สร้างโปรไฟล์ผู้สูงอายุคนแรก
                        </Link>
                    </div>
                ) : (
                    <>
                        <div className="bg-[#F5F2E9] p-4 sm:p-5 rounded-xl border border-[#EBE4D3]">
                            <p className="text-[#6B1D1D] font-bold mb-4">
                                ข้อมูลส่วนตัวผู้สูงอายุ
                            </p>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                <div className="sm:col-span-2">
                                    <p className="text-sm text-gray-600 mb-1">ชื่อ-นามสกุล</p>
                                    <div className="w-full bg-white border border-[#E5DEC9] rounded-lg px-4 py-2.5 text-black">
                                        {selectedElder.full_name}
                                    </div>
                                </div>

                                <div>
                                    <p className="text-sm text-gray-600 mb-1">อายุ</p>
                                    <div className="w-full bg-white border border-[#E5DEC9] rounded-lg px-4 py-2.5 text-black">
                                        {selectedElder.age} ปี
                                    </div>
                                </div>
                            </div>

                            <div className="mt-3">
                                <p className="text-sm text-gray-600 mb-1">ที่อยู่รับ-ส่ง</p>
                                <div className="flex items-start bg-white border border-[#E5DEC9] rounded-lg px-3 py-2.5 gap-2 text-black">
                                    <MapPin className="w-4 h-4 text-gray-500 shrink-0 mt-0.5" />
                                    <span>{selectedElder.address || "ยังไม่ได้ระบุที่อยู่"}</span>
                                </div>
                            </div>
                        </div>

                        <div className="bg-[#F5F2E9] p-4 sm:p-5 rounded-xl border border-[#EBE4D3] flex flex-col gap-3">
                            <p className="text-[#6B1D1D] font-bold">ข้อมูลทางการแพทย์</p>

                            <div>
                                <p className="text-sm text-gray-600 mb-1">
                                    โรคประจำตัวและยาที่ใช้
                                </p>
                                <div className="w-full min-h-20 bg-white border border-[#E5DEC9] rounded-lg px-4 py-2.5 text-black whitespace-pre-line">
                                    {selectedElder.congenital_disease || "ยังไม่มีข้อมูล"}
                                </div>
                            </div>

                            <div>
                                <p className="text-sm text-gray-600 mb-1">
                                    ความต้องการพิเศษ (เช่น รถวีลแชร์ / ช่วยพยุงเดิน)
                                </p>
                                <div className="w-full bg-white border border-[#E5DEC9] rounded-lg px-4 py-2.5 text-black">
                                    {selectedElder.special_needs || "ไม่มี"}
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
                                        {selectedElder.emergency_name || "ยังไม่ได้ระบุ"}
                                    </div>
                                </div>

                                <div>
                                    <p className="text-sm text-gray-600 mb-1">เบอร์โทรศัพท์</p>
                                    <div className="flex items-center bg-white border border-[#E5DEC9] rounded-lg px-3 py-2.5 gap-2 text-black">
                                        <Phone className="w-4 h-4 text-gray-500 shrink-0" />
                                        <span>{selectedElder.emergency_tel || "-"}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <Link
                            href={`/editprofile?elderId=${selectedElder.elder_id}`}
                            className="w-full bg-[#7A1C1C] hover:bg-[#5C1414] text-white font-bold py-3.5 rounded-xl mt-2 transition-colors flex items-center justify-center gap-2"
                        >
                            <Pencil className="w-4 h-4" />
                            แก้ไขโปรไฟล์ของ {selectedElder.first_name}
                        </Link>
                    </>
                )}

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