import type { Metadata } from 'next';
import JsonLd from '@/components/seo/JsonLd';
import { buildMetadata, webPageJsonLd } from '@/app/utils/seo';
import { ContactPage } from '@/features/contact';

const TITLE = 'Contact Us | Digitally Next';
const DESCRIPTION =
  "We work best with teams that value structure, clarity, and long-term thinking. Let's build something that lasts.";

// Redesign preview: keep it out of search until it goes live at /contact.
export const metadata: Metadata = {
  ...buildMetadata({ title: TITLE, description: DESCRIPTION, path: '/new/contact' }),
  robots: { index: false, follow: true },
};

export default function NewContactRoute() {
  return (
    <>
      <JsonLd id="ld-contact" data={webPageJsonLd({ title: TITLE, description: DESCRIPTION, path: '/new/contact' })} />
      <ContactPage />
    </>
  );
}
