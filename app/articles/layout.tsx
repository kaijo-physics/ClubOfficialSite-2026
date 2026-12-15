import PageContainer from "@/components/ui/PageContainer";

export default function ArticlesLayout({ children }: LayoutProps<"/articles">) {
  return <PageContainer>{children}</PageContainer>;
}
