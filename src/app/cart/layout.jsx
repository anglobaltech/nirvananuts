export const metadata = {
  title: "Shopping Cart | Nirvana Nuts",
  description: "Review your selected Nirvana Nuts items and proceed to checkout.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function CartLayout({ children }) {
  return <>{children}</>;
}
