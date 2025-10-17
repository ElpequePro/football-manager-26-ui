import "@/styles/globals.css";
import NavBar from "@/components/NavBar";

export default function MatchDayLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <NavBar />
      <main className="h-[calc(100dvh-128px)] p-3">
        {children}
      </main>
    </>
  );
}
