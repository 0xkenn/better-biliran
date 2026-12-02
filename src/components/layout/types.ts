export type NavigationLink = {
  href: string;
  label: string;
};

export type MobileNavigationProps = {
  links: NavigationLink[];
  openLabel: string;
  closeLabel: string;
  navigationLabel: string;
};

export type SiteHeaderProps = {
  activePage?: "home" | "government" | "statistics" | "municipalities";
};
