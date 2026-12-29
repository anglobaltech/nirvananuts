import AuthLayoutClient from "./AuthLayoutClient";

export const metadata = {
  title: "Account Sign In & Access | Nirvana Nuts",
  description: "Sign in, create an account, or recover your Nirvana Nuts password.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function Layout({ children }) {
  return <AuthLayoutClient>{children}</AuthLayoutClient>;
}
