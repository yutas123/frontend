'use client';

import React, { useState } from 'react';
import { BasicInfoDialog } from '@/feature/basicInfoDialog/components/Dialog';
/**
 * 物件詳細｜概要画面
 * URL: /properties/summary/?property_id=xxxxx
 * 仕様: PRP-02-01
 */
import { SummaryMockTable } from '@/feature/propertiesDeatils/components/SummaryMockTable';

export default function PropertiesSummaryPage() {
  const [dialogOpen, setDialogOpen] = React.useState(true);
  const [mode, setMode] = useState<'view' | 'edit' | null>('view');

  // TODO：APIからデータを取得
  const [data, setData] = React.useState({
    propertyName: '新宿ビルディング',
    projectName: '開発計画2025',
    owner: '佐藤',
    remarks: '備考なし',
    source: 2,
    status: 1,
    dropReason: 3,
    lastUpdated: new Date().toISOString(),
  });

  return (
    <div>
      <BasicInfoDialog
        open={dialogOpen}
        mode={mode}
        data={data}
        onClose={() => setDialogOpen(false)}
        onEdit={() => setMode('edit')}
        onCancelEdit={() => setMode('view')}
        onSave={(updated) => {
          setData({
            ...updated,
            lastUpdated: new Date().toISOString(),
          });
          setMode('view');
        }}
      />
      <section style={{ marginTop: '2rem' }}>
        <SummaryMockTable />
      </section>
    </div>
  );
}
