import { Suspense } from 'react';
import ResultContent from './ResultContent';

// page.tsx はサーバーコンポーネント（'use client' なし）
// useSearchParams を使う ResultContent だけクライアントコンポーネントとして分離し、
// Suspense でラップする（Next.js App Router の推奨パターン）

export default function ResultPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-gray-500 text-lg animate-pulse">結果を集計中...</div>
        </div>
      }
    >
      <ResultContent />
    </Suspense>
  );
}
