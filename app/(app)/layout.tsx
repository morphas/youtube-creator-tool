import { ShellLayout } from "@/components/layout/ShellLayout";

export default function AppLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return <ShellLayout>{children}</ShellLayout>;
}

