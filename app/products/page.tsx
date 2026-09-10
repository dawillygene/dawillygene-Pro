import type { Metadata } from 'next';
import PageShell from '@/components/site/PageShell';
import ProductsExplorer from '@/components/site/ProductsExplorer';
import { products } from '@/lib/siteContent';

export const metadata: Metadata = {
  title: 'Products',
  description:
    'A compact product catalog with quick links to case studies, websites, app stores, downloads, and legal pages.',
};

export default function ProductsPage() {
  return (
    <PageShell>
      <ProductsExplorer products={products} />
    </PageShell>
  );
}
