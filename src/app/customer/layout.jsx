export const metadata = {
  title: "My Account & Orders | Nirvana Nuts",
  description: "Manage your Nirvana Nuts profile, delivery address, and orders.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function CustomerLayout({ children }) {
  return <>{children}</>;
}
