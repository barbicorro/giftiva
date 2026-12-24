import { Page } from "@/shared/ui/layout/page.component";

/** Las páginas de solo contenido. Las que llevan un papel arriba ponen su `Page`. */
export default function PagesLayout({ children }: LayoutProps<"/">) {
  return <Page>{children}</Page>;
}
