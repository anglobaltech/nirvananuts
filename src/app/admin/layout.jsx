import AdminAuthShell from "./AdminAuthShell";

export const metadata = {
  title: "Admin Portal | Nirvana Nuts",
  description: "Nirvana Nuts internal store management portal.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminRootLayout({ children }) {
  return <AdminAuthShell>{children}</AdminAuthShell>;
}
