import { SiteShell } from "@/components/layout/site-shell";

type SiteLayoutProps = { children: React.ReactNode };

const SiteLayout: React.FC<SiteLayoutProps> = ({ children }) => {
  return <SiteShell>{children}</SiteShell>;
};

export default SiteLayout;
