import { AppSidebar } from "@/components/app-sidebar";
import { SidebarProvider } from "@/components/ui/sidebar";
import type { PropsWithChildren } from "react";

export default function Layout(props: PropsWithChildren) {
  const { children } = props;

  return (
    <SidebarProvider defaultOpen>
      <AppSidebar />
      <main className="size-full">{children}</main>
    </SidebarProvider>
  );
}
