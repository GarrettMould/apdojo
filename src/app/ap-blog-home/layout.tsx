import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Learn AP Economics',
  description:
    'AP Macro, Micro, U.S. Government, and Statistics explainers and lesson guides by an AP teacher, with graphs, practice questions, and exam strategies.',
  // One canonical address for the page and its ?subject= views (guides link to /ap-blog-home?subject=macro).
  alternates: { canonical: 'https://apdojo.com/ap-blog-home' },
  openGraph: {
    url: 'https://apdojo.com/ap-blog-home',
    title: 'Learn AP Economics | AP Dojo',
    description:
      'AP Macro, Micro, U.S. Government, and Statistics explainers and lesson guides by an AP teacher, with graphs, practice questions, and exam strategies.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Learn AP Economics | AP Dojo',
    description:
      'AP Macro, Micro, U.S. Government, and Statistics explainers and lesson guides by an AP teacher, with graphs, practice questions, and exam strategies.',
  },
};

export default function BlogHomeLayout({ children }: { children: React.ReactNode }) {
  return children;
}
