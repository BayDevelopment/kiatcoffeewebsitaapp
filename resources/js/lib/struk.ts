// Cetak struk ESC/POS untuk printer 58 mm (RPP02N): 32 karakter per baris
type Receipt = {
    code: string;
    customer_name: string;
    created_at: string;
    total: number;
    discount: number;
    payment_method: "cash" | "qris" | null;
    paid_amount: number | null;
    change_amount: number | null;
    items: { product_name: string; size: string | null; quantity: number; subtotal: number }[];
};

type Port = {
    open(o: { baudRate: number }): Promise<void>;
    close(): Promise<void>;
    forget?(): Promise<void>;
    writable: WritableStream<Uint8Array>;
};
type Serial = { getPorts(): Promise<Port[]>; requestPort(): Promise<Port> };

const WIDTH = 32;
const money = (n: number) => n.toLocaleString("id-ID");
const line = (left: string, right: string) =>
    left.slice(0, WIDTH - right.length - 1).padEnd(WIDTH - right.length) + right;
const sizes: Record<string, string> = { small: "S", medium: "M", large: "L" };

async function logo(src: string, width = 192): Promise<number[]> {
    const img = new Image();
    img.src = src;
    await img.decode();
    const height = Math.round((img.height / img.width) * width);
    const canvas = Object.assign(document.createElement("canvas"), { width, height });
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, width, height);
    ctx.drawImage(img, 0, 0, width, height);
    const { data } = ctx.getImageData(0, 0, width, height);
    const bytes = [0x1d, 0x76, 0x30, 0, width / 8, 0, height & 255, height >> 8];

    for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x += 8) {
            let b = 0;
            for (let bit = 0; bit < 8; bit++) {
                const i = (y * width + x + bit) * 4;
                const light = 0.3 * data[i] + 0.59 * data[i + 1] + 0.11 * data[i + 2];
                if (light < 200) b |= 0x80 >> bit;
            }
            bytes.push(b);
        }
    }
    return bytes;
}

async function build(order: Receipt): Promise<Uint8Array> {
    const out: number[] = [0x1b, 0x40, 0x1b, 0x61, 1]; // reset, rata tengah
    const text = (s: string) => out.push(...new TextEncoder().encode(s.replace(/[^\x20-\x7e]/g, "") + "\n"));
    const rule = () => text("-".repeat(WIDTH));

    try {
        out.push(...(await logo("/logo-navbar-v2.png")));
    } catch {
        // logo gagal dimuat: struk tetap dicetak
    }
    text("KIAT COFFEE");
    out.push(0x1b, 0x61, 0); // rata kiri
    rule();
    text(order.code);
    text(new Date(order.created_at).toLocaleString("id-ID"));
    text(`Pelanggan: ${order.customer_name}`);
    rule();
    for (const i of order.items) {
        text(i.product_name + (i.size ? ` (${sizes[i.size]})` : ""));
        text(line(`  ${i.quantity} x ${money(i.subtotal / i.quantity)}`, money(i.subtotal)));
    }
    rule();
    if (order.discount > 0) text(line("Diskon", "-" + money(order.discount)));
    text(line("TOTAL", "Rp" + money(order.total)));
    if (order.payment_method) text(line("Metode", order.payment_method === "cash" ? "Tunai" : "QRIS"));
    if (order.paid_amount !== null) text(line("Bayar", money(order.paid_amount)));
    if (order.change_amount !== null) text(line("Kembali", money(order.change_amount)));
    out.push(0x1b, 0x61, 1);
    text("\nTerima kasih\n\n\n");

    return new Uint8Array(out);
}

export async function printReceipt(order: Receipt) {
    // Android: lewat aplikasi RawBT
    if (/android/i.test(navigator.userAgent)) {
        const data = await build(order);
        window.location.href = "rawbt:base64," + btoa(String.fromCharCode(...data));
        return;
    }

    const serial = (navigator as Navigator & { serial?: Serial }).serial;
    if (!serial) {
        throw new Error("Gunakan Chrome atau Edge, dan buka lewat localhost atau HTTPS.");
    }
    let port: Port | undefined;
    try {
        port = (await serial.getPorts())[0] ?? (await serial.requestPort());
        await port.open({ baudRate: 9600 });
        const writer = port.writable.getWriter();
        await writer.write(await build(order));
        writer.releaseLock();
        await port.close();
    } catch {
        await port?.forget?.(); // supaya port bisa dipilih ulang
        throw new Error("Gagal mencetak. Pastikan printer menyala, lalu coba lagi dan pilih port printer.");
    }
}