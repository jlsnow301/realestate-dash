import { AppSidebar } from "@/components/app-sidebar";
import { SidebarProvider } from "@/components/ui/sidebar";
import type { PropsWithChildren } from "react";

export default function Layout(props: PropsWithChildren) {
  const { children } = props;

  return (
    <SidebarProvider defaultOpen>
      <AppSidebar />
      <main className="flex flex-1 overflow-hidden">{children}</main>
    </SidebarProvider>
  );
}
