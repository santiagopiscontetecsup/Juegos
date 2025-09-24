import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar';
import { dashboard, drag, games, machingcards, alternatives, trueorfalse, coupleasks, alternativestwo, spinroulette } from '@/routes';
import { type NavItem } from '@/types';
import { Link } from '@inertiajs/react';
import { BookOpen, Folder, GamepadIcon, LayoutGrid } from 'lucide-react';
import AppLogo from './app-logo';

const mainNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: dashboard(),
        icon: LayoutGrid,
    },
    {
        title: 'Interactivos',
        href: games(),
        icon: GamepadIcon,
    },
    {
        title: 'Juego de Cartas',
        href: machingcards(),
        icon: GamepadIcon,
    },
    {
        title: 'Juego Drag',
        href: drag(),
        icon: GamepadIcon,
    },
    {
        title: 'Juego Alternativas',
        href: alternatives(),
        icon: GamepadIcon,
    },
    {
        title: 'Verdadero o Falso',
        href: trueorfalse(),
        icon: GamepadIcon,
    },
    {
        title: 'Empareja Pregunta',
        href: coupleasks(),
        icon: GamepadIcon,
    },
    {
        title: 'Juego Alternativas - 2',
        href: alternativestwo(),
        icon: GamepadIcon,
    },
    {
        title: 'Gira la ruleta',
        href: spinroulette(),
        icon: GamepadIcon,
    },
];

const footerNavItems: NavItem[] = [
    {
        title: 'Repository',
        href: 'https://github.com/laravel/react-starter-kit',
        icon: Folder,
    },
    {
        title: 'Documentation',
        href: 'https://laravel.com/docs/starter-kits#react',
        icon: BookOpen,
    },
];

export function AppSidebar() {
    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboard()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
