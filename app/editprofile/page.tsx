"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { Camera, Phone, Asterisk, ArrowLeft, Trash2 } from "lucide-react";
import type { CustomerInfo } from "@/app/models/customer";
import { elderService } from "@/app/services/elder";

function EditProfileForm() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const elderId = searchParams.get("elderId");
    const isEditMode = Boolean(elderId);

    const inputRef = useRef<HTMLInputElement>(null);

    const [customerId, setCustomerId] = useState("");
    const [img, setImg] = useState("/profile-papai.png");
    const [profileImagePath, setProfileImagePath] = useState<string | null>(null);

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [birthDate, setBirthDate] = useState("");
    const [congenitalDisease, setCongenitalDisease] = useState("");
    const [specialNeeds, setSpecialNeeds] = useState("");
    const [address, setAddress] = useState("");
    const [latitude, setLatitude] = useState(0);
    const [longitude, setLongitude] = useState(0);
    const [emergencyName, setEmergencyName] = useState("");
    const [emergencyTel, setEmergencyTel] = useState("");

    const [loading, setLoading] = useState(isEditMode);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        const savedCustomer = sessionStorage.getItem("customer_profile");
        if (!savedCustomer) {
            router.replace("/");
            return;
        }

        const parsed = JSON.parse(savedCustomer) as CustomerInfo;
        setCustomerId(parsed.customer_id);

        if (!elderId) {
            setEmergencyName(parsed.full_name || "");
            setEmergencyTel(parsed.tel || "");
            setLoading(false);
            return;
        }

        let cancelled = false;

        async function loadElder(id: string) {
            try {
                setLoading(true);
                const elder = await elderService.getById(id);
                if (cancelled) return;

                setFirstName(elder.first_name);
                setLastName(elder.last_name);
                setBirthDate(elder.birth_date);
                setCongenitalDisease(elder.congenital_disease ?? "");
                setSpecialNeeds(elder.special_needs ?? "");
                setAddress(elder.address ?? "");
                setLatitude(elder.latitude ?? 0);
                setLongitude(elder.longitude ?? 0);
                setEmergencyName(elder.emergency_name ?? "");
                setEmergencyTel(elder.emergency_tel ?? "");
                setProfileImagePath(elder.profile_image);
                if (elder.profile_image) {
                    setImg(elder.profile_image);
                }
            } catch (err) {
                if (cancelled) return;
                setError(
                    err instanceof Error ? err.message : "โหลดข้อมูลผู้สูงอายุไม่สำเร็จ"
                );
            } finally {
                if (!cancelled) setLoading(false);
            }
        }

        void loadElder(elderId);

        return () => {
            cancelled = true;
        };
    }, [elderId, router]);

    const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setImg(URL.createObjectURL(file));
        }
    };

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setError("");

        if (!firstName.trim() || !lastName.trim() || !birthDate) {
            setError("กรุณากรอกชื่อจริง นามสกุล และวันเกิดให้ครบถ้วน");
            return;
        }

        const payload = {
            first_name: firstName.trim(),
            last_name: lastName.trim(),
            birth_date: birthDate,
            congenital_disease: congenitalDisease.trim() || null,
            special_needs: specialNeeds.trim() || null,
            address: address.trim(),
            latitude,
            longitude,
            emergency_name: emergencyName.trim() || null,
            emergency_tel: emergencyTel.trim() || null,
            profile_image: profileImagePath,
        };

        try {
            setSaving(true);
            if (isEditMode && elderId) {
                await elderService.update(elderId, payload);
            } else {
                await elderService.create(customerId, payload);
            }
            router.push("/profile");
        } catch (err) {
            setError(err instanceof Error ? err.message : "บันทึกข้อมูลไม่สำเร็จ");
        } finally {
            setSaving(false);
        }
    }

    async function handleDelete() {
        if (!elderId) return;
        const confirmed = window.confirm(
            `ต้องการลบโปรไฟล์ของ "${firstName} ${lastName}" ใช่หรือไม่?`
        );
        if (!confirmed) return;

        try {
            setSaving(true);
            await elderService.remove(elderId);
            router.push("/profile");
        } catch (err) {
            setError(err instanceof Error ? err.message : "ลบข้อมูลไม่สำเร็จ");
            setSaving(false);
        }
    }

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-white">
                <p className="text-lg text-[#6B1D1D]">กำลังโหลดข้อมูลผู้สูงอายุ...</p>
            </div>
        );
    }

    return (
        <div className="flex flex-col items-center bg-[#ffffff] px-4 sm:px-6 pb-12 min-h-screen">
            <div className="w-full max-w-sm sm:max-w-md md:max-w-lg mt-4">
                <Link
                    href="/profile"
                    className="inline-flex items-center gap-1 text-sm text-[#6B1D1D] hover:underline"
                >
                    <ArrowLeft className="w-4 h-4" />
                    กลับหน้าโปรไฟล์
                </Link>
            </div>

            <div className="flex flex-col items-center mt-4 sm:mt-6">
                <div className="relative w-28 h-28 sm:w-32 sm:h-32">
                    <img
                        src={img}
                        alt="profile"
                        onError={() => setImg("/profile-papai.png")}
                        className="w-full h-full rounded-full object-cover border-4 border-[#F2E3D0]"
                    />

                    <button
                        type="button"
                        onClick={() => inputRef.current?.click()}
                        className="absolute bottom-0 right-0 w-9 h-9 sm:w-10 sm:h-10 bg-[#7A1C1C] rounded-full flex items-center justify-center text-white cursor-pointer"
                    >
                        <Camera className="w-4 h-4 sm:w-5 sm:h-5" />
                    </button>

                    <input
                        ref={inputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleUpload}
                        className="hidden"
                    />
                </div>

                <p className="mt-4 text-base sm:text-lg font-bold text-[#6B1D1D]">
                    {isEditMode ? "แก้ไขโปรไฟล์ผู้สูงอายุ" : "เพิ่มโปรไฟล์ผู้สูงอายุ"}
                </p>
            </div>

            <form
                onSubmit={handleSubmit}
                className="w-full max-w-sm sm:max-w-md md:max-w-lg mt-6 flex flex-col gap-5"
            >
                {error && (
                    <p className="rounded-lg bg-red-100 p-3 text-center text-sm text-red-800">
                        {error}
                    </p>
                )}

                <div className="bg-[#F5F2E9] p-4 sm:p-5 rounded-xl border border-[#EBE4D3] flex flex-col gap-3">
                    <p className="text-[#6B1D1D] font-bold">ข้อมูลส่วนตัวผู้สูงอายุ</p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <p className="text-sm text-gray-600 mb-1">ชื่อจริง *</p>
                            <input
                                type="text"
                                placeholder="กรอกชื่อจริง"
                                value={firstName}
                                onChange={(e) => setFirstName(e.target.value)}
                                className="w-full bg-white border border-[#E5DEC9] rounded-lg px-4 py-2.5 text-black outline-none"
                            />
                        </div>

                        <div>
                            <p className="text-sm text-gray-600 mb-1">นามสกุล *</p>
                            <input
                                type="text"
                                placeholder="กรอกนามสกุล"
                                value={lastName}
                                onChange={(e) => setLastName(e.target.value)}
                                className="w-full bg-white border border-[#E5DEC9] rounded-lg px-4 py-2.5 text-black outline-none"
                            />
                        </div>
                    </div>

                    <div>
                        <p className="text-sm text-gray-600 mb-1">วันเดือนปีเกิด *</p>
                        <input
                            type="date"
                            value={birthDate}
                            onChange={(e) => setBirthDate(e.target.value)}
                            className="w-full bg-white border border-[#E5DEC9] rounded-lg px-4 py-2.5 text-black outline-none"
                        />
                    </div>

                    <div>
                        <p className="text-sm text-gray-600 mb-1">ที่อยู่รับ-ส่ง</p>
                        <textarea
                            rows={2}
                            placeholder="บ้านเลขที่ ตำบล อำเภอ จังหวัด"
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                            className="w-full bg-white border border-[#E5DEC9] rounded-lg px-4 py-2.5 text-black outline-none resize-none"
                        />
                    </div>
                </div>

                <div className="bg-[#F5F2E9] p-4 sm:p-5 rounded-xl border border-[#EBE4D3] flex flex-col gap-3">
                    <p className="text-[#6B1D1D] font-bold">ข้อมูลทางการแพทย์</p>

                    <div>
                        <p className="text-sm text-gray-600 mb-1">โรคประจำตัวและยาที่ใช้</p>
                        <textarea
                            rows={3}
                            placeholder="ระบุโรคประจำตัวหรือยาที่ใช้อยู่ (ถ้ามี)"
                            value={congenitalDisease}
                            onChange={(e) => setCongenitalDisease(e.target.value)}
                            className="w-full bg-white border border-[#E5DEC9] rounded-lg px-4 py-2.5 text-black outline-none resize-none"
                        />
                    </div>

                    <div>
                        <p className="text-sm text-gray-600 mb-1">
                            ความต้องการพิเศษ (เช่น รถวีลแชร์ / ช่วยพยุงเดิน)
                        </p>
                        <input
                            type="text"
                            placeholder="เช่น ต้องการรถวีลแชร์"
                            value={specialNeeds}
                            onChange={(e) => setSpecialNeeds(e.target.value)}
                            className="w-full bg-white border border-[#E5DEC9] rounded-lg px-4 py-2.5 text-black outline-none"
                        />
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
                            <input
                                type="text"
                                placeholder="กรอกชื่อผู้ติดต่อ"
                                value={emergencyName}
                                onChange={(e) => setEmergencyName(e.target.value)}
                                className="w-full bg-white border border-[#E5DEC9] rounded-lg px-4 py-2.5 text-black outline-none"
                            />
                        </div>

                        <div>
                            <p className="text-sm text-gray-600 mb-1">เบอร์โทรศัพท์</p>
                            <div className="flex items-center bg-white border border-[#E5DEC9] rounded-lg px-3 py-2.5 gap-2">
                                <Phone className="w-4 h-4 text-gray-500 shrink-0" />
                                <input
                                    type="tel"
                                    placeholder="กรอกเบอร์โทรศัพท์"
                                    value={emergencyTel}
                                    onChange={(e) => setEmergencyTel(e.target.value)}
                                    className="w-full text-black outline-none"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={saving}
                    className="w-full bg-[#7A1C1C] hover:bg-[#5C1414] text-white font-bold py-3.5 rounded-xl cursor-pointer mt-2 transition-colors disabled:opacity-50"
                >
                    {saving
                        ? "กำลังบันทึก..."
                        : isEditMode
                            ? "บันทึกการเปลี่ยนแปลง"
                            : "เพิ่มโปรไฟล์ผู้สูงอายุ"}
                </button>

                {isEditMode && (
                    <button
                        type="button"
                        disabled={saving}
                        onClick={handleDelete}
                        className="w-full border border-red-600 text-red-600 hover:bg-red-50 font-bold py-3 rounded-xl cursor-pointer transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                        <Trash2 className="w-4 h-4" />
                        ลบโปรไฟล์ผู้สูงอายุนี้
                    </button>
                )}
            </form>
        </div>
    );
}

export default function EditProfile() {
    return (
        <Suspense
            fallback={
                <div className="flex items-center justify-center min-h-screen bg-white">
                    <p className="text-lg text-[#6B1D1D]">กำลังโหลด...</p>
                </div>
            }
        >
            <EditProfileForm />
        </Suspense>
    );
}