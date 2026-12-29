import { Form, Head, Link } from "@inertiajs/react";
import InputError from "@/components/input-error";
import PasswordInput from "@/components/password-input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import { dashboard } from "@/routes";
import { store } from "@/routes/password/confirm";

export default function ConfirmPassword() {
    return (
        <>
            <Head title="Konfirmasi password" />

            <Form {...store.form()} resetOnSuccess={["password"]}>
                {({ processing, errors }) => (
                    <div className="space-y-6">
                        <div className="grid gap-2">
                            <Label htmlFor="password">Password</Label>
                            <PasswordInput
                                id="password"
                                name="password"
                                placeholder="Password"
                                autoComplete="current-password"
                                autoFocus
                            />

                            <InputError message={errors.password} />
                        </div>

                        <div className="space-y-3">
                            <Button
                                className="w-full"
                                disabled={processing}
                                data-test="confirm-password-button"
                            >
                                {processing && <Spinner />}
                                Konfirmasi password
                            </Button>

                            <Button variant="ghost" className="w-full" asChild>
                                <Link href={dashboard()}>
                                    Kembali ke dashboard
                                </Link>
                            </Button>
                        </div>
                    </div>
                )}
            </Form>
        </>
    );
}

ConfirmPassword.layout = {
    title: "Konfirmasi password",
    description: "Ini area aman. Masukkan password kamu sebelum melanjutkan.",
};
