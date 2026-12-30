import "./globals.css";

export const metadata = { title: "Reweara | Connection status" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-stone-100 text-stone-900">{children}</body>
    </html>
  );
}
