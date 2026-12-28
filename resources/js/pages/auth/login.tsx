import { Form, Head, Link } from "@inertiajs/react";
import { ArrowLeft, Coffee, Eye, EyeOff, LoaderCircle } from "lucide-react";
import { useState } from "react";
import { store } from "@/routes/login";
import { request } from "@/routes/password";

type Props = {
    status?: string;
    canResetPassword?: boolean;
    canRegister?: boolean;
};

const input =
    "w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#946c0a] focus:ring-4 focus:ring-[#f6c844]/30";

export default function Login({
    status,
    canResetPassword = true,
    canRegister = true,
}: Props) {
    const [show, setShow] = useState(false);

    return (
        <>
            <Head title="Login - Kiat Coffee" />

            <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f7f5ee] px-5 py-12 text-[#171717]">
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
                        <div className="text-center">
                            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#f6c844]">
                                <Coffee size={30} />
                            </div>
                            <h1 className="mt-5 text-3xl font-extrabold">
                                Selamat datang
                            </h1>
                            <p className="mt-2 text-sm text-gray-600">
                                Masuk ke akun Kiat Coffee kamu
                            </p>
                        </div>

                        {status && (
                            <p className="mt-5 text-center text-sm font-semibold text-green-700">
                                {status}
                            </p>
                        )}

                        <Form
                            {...store.form()}
                            resetOnSuccess={["password"]}
                            className="mt-8 space-y-5"
                        >
                            {({ processing, errors }) => (
                                <>
                                    <div>
                                        <label
                                            htmlFor="email"
                                            className="mb-2 block text-sm font-bold"
                                        >
                                            Email address
                                        </label>
                                        <input
                                            id="email"
                                            type="email"
                                            name="email"
                                            required
                                            autoFocus
                                            autoComplete="email"
                                            placeholder="email@example.com"
                                            className={input}
                                        />
                                        {errors.email && (
                                            <p className="mt-2 text-sm text-red-600">
                                                {errors.email}
                                            </p>
                                        )}
                                    </div>

                                    <div>
                                        <div className="mb-2 flex justify-between text-sm">
                                            <label
                                                htmlFor="password"
                                                className="font-bold"
                                            >
                                                Password
                                            </label>
                                            {canResetPassword && (
                                                <Link
                                                    href={request()}
                                                    className="font-semibold text-[#946c0a]"
                                                >
                                                    Lupa password?
                                                </Link>
                                            )}
                                        </div>
                                        <div className="relative">
                                            <input
                                                id="password"
                                                type={
                                                    show ? "text" : "password"
                                                }
                                                name="password"
                                                required
                                                autoComplete="current-password"
                                                placeholder="Password"
                                                className={`${input} pr-12`}
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setShow(!show)}
                                                aria-label={
                                                    show
                                                        ? "Sembunyikan password"
                                                        : "Tampilkan password"
                                                }
                                                className="absolute inset-y-0 right-4 text-gray-500"
                                            >
                                                {show ? (
                                                    <EyeOff size={18} />
                                                ) : (
                                                    <Eye size={18} />
                                                )}
                                            </button>
                                        </div>
                                        {errors.password && (
                                            <p className="mt-2 text-sm text-red-600">
                                                {errors.password}
                                            </p>
                                        )}
                                    </div>

                                    <label className="flex items-center gap-2 text-sm text-gray-600">
                                        <input
                                            type="checkbox"
                                            name="remember"
                                            className="h-4 w-4 accent-[#171717]"
                                        />
                                        Ingat saya
                                    </label>

                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="flex w-full items-center justify-center gap-2 rounded-full bg-[#171717] py-3 text-sm font-bold text-white disabled:opacity-60"
                                    >
                                        {processing && (
                                            <LoaderCircle
                                                size={16}
                                                className="animate-spin"
                                            />
                                        )}
                                        Masuk
                                    </button>
                                </>
                            )}
                        </Form>

                        {canRegister && (
                            <p className="mt-6 text-center text-sm text-gray-600">
                                Belum punya akun?{" "}
                                <Link
                                    href="/register"
                                    className="font-bold text-[#946c0a]"
                                >
                                    Daftar
                                </Link>
                            </p>
                        )}
                    </div>
                </div>
            </main>
        </>
    );
}
