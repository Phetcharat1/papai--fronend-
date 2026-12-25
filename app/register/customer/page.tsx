"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Phone } from "lucide-react";
import { useLineSession } from "@/lib/use-line-session";
import type { LineProfile } from "@/lib/line";
import { customerService } from "@/app/services/customer";

export default function RegisterCustomerPage() {
    const router = useRouter();
    const { profile: liffProfile, status } = useLineSession();

    const [lineProfile, setLineProfile] = useState<LineProfile | null>(null);
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [tel, setTel] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        if (liffProfile) {
            setLineProfile(liffProfile);
            return;
        }

        const saved = sessionStorage.getItem("line_profile");
        if (saved) {
            setLineProfile(JSON.parse(saved) as LineProfile);
        } else if (status === "loggedOut") {
            router.replace("/");
        }
    }, [liffProfile, status, router]);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setError("");

        if (!lineProfile?.userId) {
            setError("ไม่พบข้อมูลบัญชี LINE กรุณาเข้าสู่ระบบใหม่อีกครั้ง");
            return;
        }

        if (!firstName.trim() || !lastName.trim() || !tel.trim()) {
            setError("กรุณากรอกข้อมูลให้ครบทุกช่อง");
            return;
        }

        try {
            setSubmitting(true);
            const customer = await customerService.register({
                line_id: lineProfile.userId,
                first_name: firstName.trim(),
                last_name: lastName.trim(),
                tel: tel.trim(),
            });

            sessionStorage.setItem("customer_profile", JSON.stringify(customer));
            router.replace("/profile");
        } catch (err) {
            setError(err instanceof Error ? err.message : "สมัครสมาชิกไม่สำเร็จ");
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <div className="flex flex-col items-center bg-[#ffffff] px-4 sm:px-6 pb-12 min-h-screen">
            <div className="flex flex-col items-center mt-8">
                <img
                    src={lineProfile?.pictureUrl || "/profile-papai.png"}
                    alt="line-profile"
                    className="w-24 h-24 rounded-full object-cover border-4 border-[#F2E3D0]"
                />
                <h1 className="mt-4 text-xl font-bold text-[#6B1D1D]">
                    ลงทะเบียนผู้ใช้งาน
                </h1>
                {lineProfile?.displayName && (
                    <p className="text-sm text-gray-500 mt-1">
                        บัญชี LINE: {lineProfile.displayName}
                    </p>
                )}
            </div>

            <form
                onSubmit={handleSubmit}
                className="w-full max-w-md mt-6 flex flex-col gap-5"
            >
                <div className="bg-[#F5F2E9] p-5 rounded-xl border border-[#EBE4D3] flex flex-col gap-4">
                    <p className="text-[#6B1D1D] font-bold">ข้อมูลผู้ติดต่อ (ลูกหลาน/ผู้จ้าง)</p>

                    <div>
                        <label className="block text-sm text-gray-600 mb-1">ชื่อจริง</label>
                        <input
                            type="text"
                            placeholder="กรอกชื่อจริง"
                            value={firstName}
                            onChange={(e) => setFirstName(e.target.value)}
                            className="w-full bg-white border border-[#E5DEC9] rounded-lg px-4 py-2.5 text-black outline-none"
                        />
                    </div>

                    <div>
                        <label className="block text-sm text-gray-600 mb-1">นามสกุล</label>
                        <input
                            type="text"
                            placeholder="กรอกนามสกุล"
                            value={lastName}
                            onChange={(e) => setLastName(e.target.value)}
                            className="w-full bg-white border border-[#E5DEC9] rounded-lg px-4 py-2.5 text-black outline-none"
                        />
                    </div>

                    <div>
                        <label className="block text-sm text-gray-600 mb-1">เบอร์โทรศัพท์</label>
                        <div className="flex items-center bg-white border border-[#E5DEC9] rounded-lg px-3 py-2.5 gap-2">
                            <Phone className="w-4 h-4 text-gray-500 shrink-0" />
                            <input
                                type="tel"
                                placeholder="เช่น 0812345678"
                                value={tel}
                                onChange={(e) => setTel(e.target.value)}
                                className="w-full text-black outline-none"
                            />
                        </div>
                    </div>
                </div>

                {error && (
                    <p className="rounded-lg bg-red-100 p-3 text-center text-sm text-red-800">
                        {error}
                    </p>
                )}

                <button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-[#7A1C1C] hover:bg-[#5C1414] text-white font-bold py-3.5 rounded-xl cursor-pointer transition-colors disabled:opacity-50"
                >
                    {submitting ? "กำลังบันทึก..." : "ยืนยันการสมัคร"}
                </button>
            </form>
        </div>
    );
}