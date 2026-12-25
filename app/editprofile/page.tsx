"use client"
import { Camera, Phone, Asterisk } from "lucide-react"
import { useState, useRef } from "react"

export default function EditProfile() {
    const [img, setImg] = useState("/default-avatar.png")
    const inputRef = useRef<HTMLInputElement>(null)

    const [name, setName] = useState("")
    const [age, setAge] = useState("")
    const [medical, setMedical] = useState("")
    const [contactName, setContactName] = useState("")
    const [phone, setPhone] = useState("")

    const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (file) {
            setImg(URL.createObjectURL(file))
        }
    }

    return (
        <>
            <div className="flex flex-col items-center bg-[#ffffff] px-4 sm:px-6 pb-12 min-h-screen">
                <div className="flex flex-col items-center mt-8 sm:mt-10">
                    <div className="relative w-28 h-28 sm:w-32 sm:h-32">
                        <img
                            src={img}
                            alt="profile"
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

                    <p className="mt-4 text-base sm:text-lg font-medium text-black">
                        โปรไฟล์ของคุณ
                    </p>
                </div>

                <div className="w-full max-w-sm sm:max-w-md md:max-w-lg mt-6 flex flex-col gap-5">
                    <div className="bg-[#F5F2E9] p-4 sm:p-5 rounded-xl border border-[#EBE4D3]">
                        <p className="text-[#6B1D1D] font-bold mb-4">ข้อมูลส่วนตัว</p>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            <div className="sm:col-span-2">
                                <p className="text-sm text-gray-600 mb-1">ชื่อ-นามสกุล</p>
                                <input
                                    type="text"
                                    placeholder="กรอกชื่อ-นามสกุล"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="w-full bg-white border border-[#E5DEC9] rounded-lg px-4 py-2.5 text-black outline-none"
                                />
                            </div>

                            <div>
                                <p className="text-sm text-gray-600 mb-1">อายุ</p>
                                <input
                                    type="number"
                                    placeholder="กรอกอายุ"
                                    value={age}
                                    onChange={(e) => setAge(e.target.value)}
                                    className="w-full bg-white border border-[#E5DEC9] rounded-lg px-4 py-2.5 text-black outline-none"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="bg-[#F5F2E9] p-4 sm:p-5 rounded-xl border border-[#EBE4D3]">
                        <p className="text-[#6B1D1D] font-bold mb-4">ข้อมูลทางการแพทย์</p>

                        <div>
                            <p className="text-sm text-gray-600 mb-1">โรคประจำตัวและยาที่ใช้</p>
                            <textarea
                                rows={4}
                                placeholder="ระบุโรคประจำตัวหรือยาที่ใช้อยู่ (ถ้ามี)"
                                value={medical}
                                onChange={(e) => setMedical(e.target.value)}
                                className="w-full bg-white border border-[#E5DEC9] rounded-lg px-4 py-2.5 text-black outline-none resize-none"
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
                                    value={contactName}
                                    onChange={(e) => setContactName(e.target.value)}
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
                                        value={phone}
                                        onChange={(e) => setPhone(e.target.value)}
                                        className="w-full text-black outline-none"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    <button
                        type="button"
                        className="w-full bg-[#7A1C1C] hover:bg-[#5C1414] text-white font-bold py-3.5 rounded-xl cursor-pointer mt-2 transition-colors"
                    >
                        บันทึกการเปลี่ยนแปลง
                    </button>
                </div>
            </div>
        </>
    )
}