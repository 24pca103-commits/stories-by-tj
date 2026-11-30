import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Stories by TJ — Studio Management Portal',
  description: 'Private administration portal for Stories by TJ Photography & Videography Studio.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminPortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white selection:bg-[#A5282C] selection:text-white">
      {children}
    </div>
  );
}
