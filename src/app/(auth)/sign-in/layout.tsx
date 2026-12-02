// Pauleen Dingcong

export default function Layout({children}: {children: React.ReactNode}) {
  return (
    <section className="h-screen w-screen bg-white">
      {children}
    </section>
  );
}