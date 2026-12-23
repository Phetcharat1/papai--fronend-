import Navbar from "@/components/Navbar"

type Props = {
    children: React.ReactNode
}

export default function EditProfileLayout({ children }: Props) {
    return (
        <>
            <Navbar />
            {children}
        </>
    )
}