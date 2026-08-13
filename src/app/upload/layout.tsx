import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin Dashboard | The Sitting Company",
  description: "Manage products, bulk orders, and callbacks for The Sitting Company.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function UploadLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
