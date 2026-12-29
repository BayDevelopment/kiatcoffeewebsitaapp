import { CircleCheck } from "lucide-react";
import { rupiah } from "@/components/pemesanan/cart";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";

export default function SuccessDialog({
    total,
    onClose,
}: {
    total: number | null;
    onClose: () => void;
}) {
    return (
        <Dialog
            open={total !== null}
            onOpenChange={(open) => !open && onClose()}
        >
            <DialogContent className="rounded-3xl text-center sm:max-w-sm">
                <span className="mx-auto grid size-20 place-items-center rounded-full bg-emerald-100 text-emerald-700">
                    <CircleCheck className="size-10" />
                </span>
                <DialogHeader className="sm:text-center">
                    <DialogTitle className="text-center">
                        Pesanan berhasil dibuat
                    </DialogTitle>
                    <DialogDescription className="text-center">
                        Nominal pembelian
                    </DialogDescription>
                </DialogHeader>
                <p className="text-3xl font-extrabold tabular-nums">
                    {rupiah(total ?? 0)}
                </p>
                <Button className="w-full rounded-full" onClick={onClose}>
                    Oke
                </Button>
            </DialogContent>
        </Dialog>
    );
}
