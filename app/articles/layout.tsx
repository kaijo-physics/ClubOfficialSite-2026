import Container from "@/components/ui/Container";

export default function ArticlesLayout({ children }: LayoutProps<"/articles">) {
  return <Container>{children}</Container>;
}
