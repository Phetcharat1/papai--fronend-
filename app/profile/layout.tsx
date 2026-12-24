import Navbar from "@/components/Navbar"

type Props = {
    children: React.ReactNode
}

export default function ProfileLayout({ children }: Props) {
    return (
        <>
            <Navbar />
            {children}
        </>
    )
}