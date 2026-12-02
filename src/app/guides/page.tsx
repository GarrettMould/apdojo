import { permanentRedirect } from 'next/navigation';

/** The lesson guides now live alongside the blog posts on the Learn page (/ap-blog-home). */
export default function GuidesIndexPage() {
  permanentRedirect('/ap-blog-home');
}
