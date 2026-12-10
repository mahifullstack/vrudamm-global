import { buildOrganizationJsonLd } from '@/lib/seo';

export default function JsonLd({ schemaData }: { schemaData?: unknown }) {
  const orgSchema = buildOrganizationJsonLd();
  const payload = schemaData
    ? [orgSchema, ...(Array.isArray(schemaData) ? schemaData : [schemaData])]
    : [orgSchema];

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(payload) }}
    />
  );
}

