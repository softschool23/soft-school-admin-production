import AdminShell from "@/src/components/layout/AdminShell";

interface MainLayoutProps { children: React.ReactNode; }

const MainLayout = ({ children }: MainLayoutProps) => <AdminShell>{children}</AdminShell>;

export default MainLayout;
