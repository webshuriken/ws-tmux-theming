import ReadDocBanner from '@/components/ReadDocBanner';

export default function SharedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <main>{children}</main>
      <ReadDocBanner />
    </>
  );
}
