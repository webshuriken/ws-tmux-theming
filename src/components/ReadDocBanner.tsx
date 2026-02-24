import Link from 'next/link';

export default function ReadDocBanner() {
  return (
    <aside>
      <p>
        For a look behind the scenes, read the{' '}
        <Link href="/documentation">Documentation</Link>
      </p>
    </aside>
  );
}
