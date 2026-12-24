"use client"
import Link from "next/link"
import { Phone, Asterisk, Pencil } from "lucide-react"

export default function Profile() {
    const user = {
        img: "/default-avatar.png",
        name: "ยังไม่ได้ระบุชื่อ",
        age: "-",
        medical: "ยังไม่มีข้อมูล",
        contactName: "ยังไม่ได้ระบุ",
        phone: "-",
    }
    return (
        <div className="flex flex-col items-center bg-[#ffffff] px-4 sm:px-6 pb-12 min-h-screen">
            <div className="flex flex-col items-center mt-8 sm:mt-10">
                <div className="w-28 h-28 sm:w-32 sm:h-32">
                    <img
                        src={user.img}
                        alt="profile"
                        className="w-full h-full rounded-full object-cover border-4 border-[#F2E3D0]"
                    />
                </div>

                <p className="mt-4 text-lg sm:text-xl font-bold text-black">
                    {user.name}
                </p>
                <p className="text-sm text-gray-500">โปรไฟล์ของคุณ</p>
            </div>

            <div className="w-full max-w-sm sm:max-w-md md:max-w-lg mt-6 flex flex-col gap-5">
                <div className="bg-[#F5F2E9] p-4 sm:p-5 rounded-xl border border-[#EBE4D3]">
                    <p className="text-[#6B1D1D] font-bold mb-4">ข้อมูลส่วนตัว</p>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div className="sm:col-span-2">
                            <p className="text-sm text-gray-600 mb-1">ชื่อ-นามสกุล</p>
                            <div className="w-full bg-white border border-[#E5DEC9] rounded-lg px-4 py-2.5 text-black">
                                {user.name}
                            </div>
                        </div>

                        <div>
                            <p className="text-sm text-gray-600 mb-1">อายุ</p>
                            <div className="w-full bg-white border border-[#E5DEC9] rounded-lg px-4 py-2.5 text-black">
                                {user.age}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-[#F5F2E9] p-4 sm:p-5 rounded-xl border border-[#EBE4D3]">
                    <p className="text-[#6B1D1D] font-bold mb-4">ข้อมูลทางการแพทย์</p>

                    <div>
                        <p className="text-sm text-gray-600 mb-1">โรคประจำตัวและยาที่ใช้</p>
                        <div className="w-full min-h-screen bg-white border border-[#E5DEC9] rounded-lg px-4 py-2.5 text-black whitespace-pre-line">
                            {user.medical}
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
                                {user.contactName}
                            </div>
                        </div>

                        <div>
                            <p className="text-sm text-gray-600 mb-1">เบอร์โทรศัพท์</p>
                            <div className="flex items-center bg-white border border-[#E5DEC9] rounded-lg px-3 py-2.5 gap-2 text-black">
                                <Phone className="w-4 h-4 text-gray-500 shrink-0" />
                                <span>{user.phone}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <Link
                    href="/editprofile"
                    className="w-full bg-[#7A1C1C] hover:bg-[#5C1414] text-white font-bold py-3.5 rounded-xl mt-2 transition-colors flex items-center justify-center gap-2"
                >
                    <Pencil className="w-4 h-4" />
                    แก้ไขโปรไฟล์
                </Link>
            </div>
        </div>
    )
}