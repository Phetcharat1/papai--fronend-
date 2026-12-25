import Navbar from "@/components/Navbar"

type Props = {
    children: React.ReactNode
}

export default function SelectRoleLayout({ children }: Props) {
    return (
        <>
            <Navbar />
            {children}
        </>
    )
}