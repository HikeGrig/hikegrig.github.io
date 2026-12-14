import Shell from "@/components/Shell";
export { viewport } from "@/components/meta";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Shell locale="ru">{children}</Shell>;
}
