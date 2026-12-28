import { Link } from "@inertiajs/react";
import { ArrowLeft, Coffee } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";

// paksa warna terang dan warna Kiat untuk komponen bawaan (Input, Button, Label)
const theme = {
    "--background": "#ffffff",
    "--foreground": "#171717",
    "--muted-foreground": "#4b5563",
    "--primary": "#171717",
    "--primary-foreground": "#ffffff",
    "--border": "#e5e2d9",
    "--input": "#e5e2d9",
    "--ring": "#946c0a",
    colorScheme: "light",
} as CSSProperties;

const lines: CSSProperties = {
    backgroundImage:
        "linear-gradient(rgba(148,108,10,0.09) 1px, transparent 1px), linear-gradient(90deg, rgba(148,108,10,0.09) 1px, transparent 1px)",
    backgroundSize: "48px 48px",
};

type Props = {
    title?: string;
    description?: string;
    children: ReactNode;
};

export default function AuthLayout({
    title = "",
    description = "",
    children,
}: Props) {
    return (
        <main
            style={theme}
            className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f7f5ee] px-5 py-12 text-[#171717]"
        >
            <div
                aria-hidden="true"
                style={lines}
                className="pointer-events-none absolute inset-0"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -left-32 h-96 w-96 rounded-full bg-[#f6c844]/30 blur-3xl"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-32 -bottom-24 h-96 w-96 rounded-full bg-[#f6c844]/25 blur-3xl"
            />

            <div className="relative w-full max-w-md">
                <Link
                    href="/"
                    className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-black"
                >
                    <ArrowLeft size={16} /> Kembali ke beranda
                </Link>

                <div className="rounded-3xl bg-white p-8 shadow-xl">
                    <div className="mb-8 text-center">
                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#f6c844]">
                            <Coffee size={30} />
                        </div>
                        <h1 className="mt-5 text-3xl font-extrabold">
                            {title}
                        </h1>
                        <p className="mt-2 text-sm text-gray-600">
                            {description}
                        </p>
                    </div>
                    {children}
                </div>
            </div>
        </main>
    );
}
