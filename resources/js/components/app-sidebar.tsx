import { Link, usePage } from "@inertiajs/react";
import {
    AtSign,
    Camera,
    ChartColumn,
    Coffee,
    Images,
    LayoutGrid,
    MapPin,
    ReceiptText,
    Settings,
    ShieldCheck,
    ShoppingCart,
    TicketPercent,
    Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { NavUser } from "@/components/nav-user";
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from "@/components/ui/sidebar";
import { dashboard } from "@/routes";
import { create as customerPemesanan } from "@/routes/customer/pemesanan";
import { index as customerProdukIndex } from "@/routes/customer/produk";
import { index as kasirOrders } from "@/routes/kasir/orders";
import { create as kasirPemesanan } from "@/routes/kasir/pemesanan";
import { index as kasirProdukIndex } from "@/routes/kasir/produk";

type Role = "kasir" | "customer";

type Item = {
    title: string;
    icon: LucideIcon;
    roles: Role[];
    href?: string; // kosong = route belum dibuat
};

const kasir: Role[] = ["kasir"];
const customer: Role[] = ["customer"];

const groups: { label: string; items: Item[] }[] = [
    {
        label: "Belanja",
        items: [
            {
                title: "Menu",
                icon: Coffee,
                roles: customer,
                href: customerProdukIndex.url(),
            },
            {
                title: "Buat pesanan",
                icon: ShoppingCart,
                roles: customer,
                href: customerPemesanan.url(),
            },
            { title: "Pesanan saya", icon: ReceiptText, roles: customer },
        ],
    },
    {
        label: "Penjualan",
        items: [
            {
                title: "Buat pesanan",
                icon: ShoppingCart,
                roles: kasir,
                href: kasirPemesanan.url(),
            },
            {
                title: "Pesanan & kasir",
                icon: ReceiptText,
                roles: kasir,
                href: kasirOrders.url(),
            },
            { title: "Laporan penjualan", icon: ChartColumn, roles: kasir },
            { title: "Voucher & promo", icon: TicketPercent, roles: kasir },
        ],
    },
    {
        label: "Katalog",
        items: [
            {
                title: "Produk & ukuran",
                icon: Coffee,
                roles: kasir,
                href: kasirProdukIndex.url(),
            },
        ],
    },
    {
        label: "Konten",
        items: [
            { title: "Galeri", icon: Images, roles: kasir },
            { title: "Momen", icon: Camera, roles: kasir },
            { title: "Lokasi", icon: MapPin, roles: kasir },
            { title: "Akun Instagram", icon: AtSign, roles: kasir },
        ],
    },
    {
        label: "Pengaturan",
        items: [
            { title: "Pengguna", icon: Users, roles: kasir },
            { title: "Role & izin", icon: ShieldCheck, roles: kasir },
            { title: "Pengaturan toko", icon: Settings, roles: kasir },
        ],
    },
];

export function AppSidebar() {
    const { url, props } = usePage<{ auth: { roles?: Role[] } }>();
    const roles = props.auth.roles ?? [];
    const path = url.split("?")[0];

    const isActive = (href: string) =>
        path === href || path.startsWith(`${href}/`);

    const visibleGroups = groups
        .map((group) => ({
            ...group,
            items: group.items.filter((item) =>
                item.roles.some((role) => roles.includes(role)),
            ),
        }))
        .filter((group) => group.items.length > 0);

    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboard()} prefetch>
                                <img
                                    src="/logo-navbar-v2.png"
                                    alt="Kiat Coffee"
                                    className="size-8 shrink-0 object-contain"
                                />
                                <div className="grid flex-1 text-left leading-tight group-data-[collapsible=icon]:hidden">
                                    <span className="truncate text-sm font-extrabold">
                                        KIAT COFFEE
                                    </span>
                                    <span className="truncate text-[10px] font-semibold tracking-wider text-[#946c0a] dark:text-[#f6c844]">
                                        MANAGEMENT PANEL
                                    </span>
                                </div>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <SidebarGroup className="px-2 py-0">
                    <SidebarMenu>
                        <SidebarMenuItem>
                            <SidebarMenuButton
                                asChild
                                isActive={isActive(dashboard.url())}
                                tooltip={{ children: "Dashboard" }}
                            >
                                <Link href={dashboard()} prefetch>
                                    <LayoutGrid />
                                    <span>Dashboard</span>
                                </Link>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    </SidebarMenu>
                </SidebarGroup>

                {visibleGroups.map((group) => (
                    <SidebarGroup key={group.label} className="px-2 py-0">
                        <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
                        <SidebarMenu>
                            {group.items.map((item) => (
                                <SidebarMenuItem key={item.title}>
                                    {item.href ? (
                                        <SidebarMenuButton
                                            asChild
                                            isActive={isActive(item.href)}
                                            tooltip={{ children: item.title }}
                                        >
                                            <Link href={item.href}>
                                                <item.icon />
                                                <span>{item.title}</span>
                                            </Link>
                                        </SidebarMenuButton>
                                    ) : (
                                        <SidebarMenuButton disabled>
                                            <item.icon />
                                            <span>{item.title} (segera)</span>
                                        </SidebarMenuButton>
                                    )}
                                </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </SidebarGroup>
                ))}
            </SidebarContent>

            <SidebarFooter>
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
