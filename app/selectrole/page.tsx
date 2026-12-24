import Link from "next/link"
export default function SelectRole() {
    return (
        <>
            <div className="flex flex-col items-center bg-[#ffffff] px-4 pb-10 min-h-screen">
                <p className="text-center text-2xl text-red-950 mt-2">ยินดีต้อนรับ</p>
                <div className="flex items-center justify-center my-6">
                    <div className="w-4 h-4 rounded-full bg-[#5C1A24] ring-4 ring-[#F3E6E8]" />
                    <div className="w-12 h-1 bg-[#D1D1D1] mx-2" />
                    <div className="w-4 h-4 rounded-full bg-[#5C1A24] ring-4 ring-[#F3E6E8]" />
                </div>
                <p className="font-bold text-center text-black">คุณต้องการใช้บริการในฐานะใด?</p>
                <p className="text-center mt-2 text-black px-4 md:px-16">เลือกรูปแบบการใช้งานที่เหมาะกับคุณเพื่อเริ่มต้นการดูแลที่สง่างาม</p>

                <div className="flex flex-col md:flex-row justify-center items-stretch w-full max-w-4xl gap-5 mt-5">

                    <div className="flex-1 flex flex-col items-center bg-amber-50 rounded-2xl p-5 border border-[#E5D5C5]">
                        <img src="/role-elderly.png" alt="role-elderly" width={150} height={150} />
                        <p className="text-red-950 font-bold text-xl">ลูกหลาน/ผู้สูงอายุ</p>
                        <p className="text-black px-4 md:px-8 text-center">ค้นหาผู้ดูแลและรถรับส่งระดับพรีเมียมเพื่อความสะดวกสบายและปลอดภัยของคนที่คุณรัก</p>
                        <div className="flex flex-row px-10 py-2 mt-auto mb-2 bg-red-900 rounded-full justify-center items-center cursor-pointer hover:bg-red-800 hover:shadow-lg">
                            <Link
                                href="/register/customer"
                                className="flex flex-row px-10 py-2 mt-auto mb-2 bg-red-900 text-white rounded-full justify-center items-center cursor-pointer hover:bg-red-800 hover:shadow-lg">
                                เลือกบทบาทนี้
                            </Link>
                        </div>
                    </div>

                    <div className="flex-1 flex flex-col items-center bg-amber-50 rounded-2xl p-5 border border-[#E5D5C5]">
                        <img src="/role-partner.png" alt="role-partner" width={150} height={150} />
                        <p className="text-red-950 font-bold text-xl">ผู้ให้บริการ </p>
                        <p className="text-red-950 font-bold text-xl">(พาไป-Partner)</p>

                        <p className="text-black px-4 md:px-8 text-center">ร่วมเป็นส่วนหนึ่งของทีมงานดูแลมืออาชีพ ให้บริการรถรับส่งและดูแลผู้สูงอายุอย่างเหนือระดับ</p>
                        <div className="flex flex-row px-10 py-2 mt-auto mb-2 bg-[#685B46] rounded-full justify-center items-center cursor-pointer hover:bg-[#A6977D] hover:shadow-lg">
                            <Link href="">ร่วมเป็นพาร์ทเนอร์</Link>
                        </div>
                    </div>

                </div>

                <div className="flex flex-col text-center mt-6">
                    <p className="text-black">มีข้อสงสัยในการเลือกบทบาท?</p>
                    <p className="font-bold text-red-950 underline">อ่านข้อมูลเพิ่มเติมเกี่ยวกับบริการ</p>
                </div>
            </div>
        </>
    )
};