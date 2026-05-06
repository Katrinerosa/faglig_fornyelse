import { Lexend } from 'next/font/google'
import Header from "../components/Header";
import "./globals.css";

const lexend = Lexend({
    weight: '400',
    subsets: ['latin'],
})




export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en" className={lexend.className}>

            <body>

                <Header />

                {children}

            </body>

        </html>
    )
}