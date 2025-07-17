'use client';

/**
 * 物件詳細｜概要画面
 * URL: /properties/summary/?property_id=xxxxx
 * 仕様: PRP-02-01
 */
import { SummaryMockTable } from '@/feature/propertiesDetails/components/SummaryMockTable';

export default function PropertiesSummaryPage() {
  return (
    <div>
      <section style={{ marginTop: '2rem' }}>
        <SummaryMockTable propertyId='your-property-id' />
      </section>
    </div>
  );
}
