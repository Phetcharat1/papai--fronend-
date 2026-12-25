import Navbar from "@/components/Navbar";

type Props = {
    children: React.ReactNode;
};

export default function RegisterCustomerLayout({ children }: Props) {
    return (
        <>
            <Navbar />
            {children}
        </>
    );
}