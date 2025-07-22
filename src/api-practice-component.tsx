'use client';

import { Box, Button, Typography } from '@mui/material';
import type React from 'react';

/**
 * API練習用コンポーネント
 * ブラウザのコンソールでAPI呼び出しの結果を確認できます
 */
const ApiPracticeComponent: React.FC = () => {
  // 🌟 1. 一番シンプルなGETリクエスト
  const simpleGetRequest = async () => {
    console.log('\n🔍 1. シンプルなGETリクエスト');

    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts/1');

      console.log('📡 レスポンス情報:');
      console.log('- ステータス:', response.status);
      console.log('- OK?:', response.ok);
      console.log('- URL:', response.url);

      const data = await response.json();
      console.log('📄 取得したデータ:', data);
    } catch (error) {
      console.error('❌ エラーが発生:', error);
    }
  };

  // 🌟 2. クエリパラメータ付きGETリクエスト
  const getWithQuery = async () => {
    console.log('\n🔍 2. クエリパラメータ付きGETリクエスト');

    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts?userId=1');
      const data = await response.json();

      console.log('📄 ユーザー1の投稿数:', data.length);
      console.log('📄 最初の投稿:', data[0]);
    } catch (error) {
      console.error('❌ エラーが発生:', error);
    }
  };

  // 🌟 3. POSTリクエスト
  const simplePostRequest = async () => {
    console.log('\n📝 3. シンプルなPOSTリクエスト');

    try {
      const newPost = {
        title: '私の最初のブログ投稿',
        body: 'これはfetchを使って作成した投稿です！',
        userId: 1,
      };

      const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newPost),
      });

      console.log('📡 レスポンス情報:');
      console.log('- ステータス:', response.status);
      console.log('- 作成成功?:', response.status === 201);

      const text = await response.json();
      console.log('📦 生のレスポンステキスト:', text);
    } catch (error) {
      console.error('❌ エラーが発生:', error);
    }
  };

  // 🌟 4. PUTリクエスト（更新）
  const updateRequest = async () => {
    console.log('\n✏️ 4. PUTリクエスト（更新）');

    try {
      const updatedPost = {
        id: 1,
        title: '更新されたタイトル',
        body: 'この投稿は更新されました！',
        userId: 1,
      };

      console.log(JSON.stringify(updatedPost));

      const response = await fetch('https://jsonplaceholder.typicode.com/posts/1', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updatedPost),
      });

      const result = await response;
      console.log('✅ 更新された投稿:', result);
    } catch (error) {
      console.error('❌ エラーが発生:', error);
    }
  };

  // 🌟 5. DELETEリクエスト
  const deleteRequest = async () => {
    console.log('\n🗑️ 5. DELETEリクエスト');

    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts/1', {
        method: 'DELETE',
      });

      console.log('📡 削除レスポンス:');
      console.log('- ステータス:', response.status);
      console.log('- 削除成功?:', response.ok);
    } catch (error) {
      console.error('❌ エラーが発生:', error);
    }
  };

  // 🏠 このプロジェクトのモックサーバーAPI練習
  const mockGetProperties = async () => {
    console.log('\n🏠 モックサーバー: 物件一覧取得');

    try {
      const response = await fetch('http://127.0.0.1:4010/api/v1/qs/searchProperties', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'x-tenant-id': 'mock-tenant-123', // プロジェクト用認証ヘッダー
          'x-user-id': 'mock-user-456',
        },
      });

      console.log('📡 レスポンス情報:');
      console.log('- ステータス:', response.status);
      console.log('- URL:', response.url);

      if (response.status === 401) {
        console.log('🔐 認証エラー: トークンが無効または期限切れです');
        return;
      }

      const data = await response.json();
      console.log('🏠 取得した物件データ:', data);
      console.log('🏠 物件数:', data.items?.length || 0);

      if (data.items?.length > 0) {
        console.log('🏠 最初の物件:', data.items[0]);
      }
    } catch (error) {
      console.error('❌ エラーが発生:', error);
    }
  };

  const mockGetPropertiesWithQuery = async () => {
    console.log('\n🔍 モックサーバー: 検索条件付き物件取得');

    try {
      // クエリパラメータを追加して検索
      const response = await fetch('http://127.0.0.1:4010/api/v1/qs/searchProperties?location=新宿', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'x-tenant-id': 'mock-tenant-123',
          'x-user-id': 'mock-user-456',
          'x-actor-type': 'user',
          'x-actor-oid': 'mock-actor-789',
        },
      });

      if (response.status === 401) {
        console.log('🔐 認証エラー: トークンが無効または期限切れです');
        return;
      }

      const data = await response.json();

      console.log('🔍 検索結果（新宿の物件）:', data);
      console.log('🔍 検索結果数:', data.items?.length || 0);
    } catch (error) {
      console.error('❌ エラーが発生:', error);
    }
  };

  const mockCreateProperty = async () => {
    console.log('\n📝 モックサーバー: 新しい物件を作成');

    try {
      const newProperty = {
        name: '練習用物件',
        location: '東京都渋谷区',
        status: '検討中',
        assignedTo: 'user-123',
      };

      console.log('📝 送信データ:', newProperty);

      const response = await fetch('http://127.0.0.1:4010/api/v1/properties', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-tenant-id': 'mock-tenant-123',
          'x-user-id': 'mock-user-456',
          'x-actor-type': 'user',
          'x-actor-oid': 'mock-actor-789',
        },
        body: JSON.stringify(newProperty),
      });

      console.log('📡 レスポンス情報:');
      console.log('- ステータス:', response.status);

      if (response.status === 401) {
        console.log('🔐 認証エラー: トークンが無効または期限切れです');
        return;
      }

      console.log('- 作成成功?:', response.status === 201 || response.status === 200);

      const result = await response.json();
      console.log('✅ 作成された物件:', result);
    } catch (error) {
      console.error('❌ エラーが発生:', error);
    }
  };

  // 🚀 全ての例を実行
  const runAllExamples = async () => {
    console.log('=== 🎯 API練習スタート ===');
    console.log('ブラウザのConsoleタブで結果を確認してください！');

    await simpleGetRequest();
    await getWithQuery();
    await simplePostRequest();
    await updateRequest();
    await deleteRequest();

    console.log('\n🎉 練習完了！');
  };

  // 🔍 クエリパラメータ練習
  const queryParameterPractice1 = async () => {
    console.log('\n📋 クエリパラメータ練習1: ステータス絞り込み');

    try {
      // ステータスが「HOLDING」（保有中）の物件のみ取得
      const response = await fetch('http://127.0.0.1:4010/api/v1/qs/searchProperties?status=HOLDING', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'x-tenant-id': 'mock-tenant-123',
          'x-user-id': 'mock-user-456',
        },
      });

      const data = await response.json();
      console.log('🏠 HOLDING（保有中）の物件:', data);
      console.log('🏠 件数:', data.items?.length || 0);
    } catch (error) {
      console.error('❌ エラーが発生:', error);
    }
  };

  const queryParameterPractice2 = async () => {
    console.log('\n📋 クエリパラメータ練習2: 情報入手ルート絞り込み');

    try {
      // 情報入手ルートが「DIRECT」（直接）の物件のみ取得
      const response = await fetch('http://127.0.0.1:4010/api/v1/qs/searchProperties?acquisitionRoute=DIRECT', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'x-tenant-id': 'mock-tenant-123',
          'x-user-id': 'mock-user-456',
          'x-actor-type': 'user',
          'x-actor-oid': 'mock-actor-789',
        },
      });

      const data = await response.json();
      console.log('🔗 DIRECT（直接入手）の物件:', data);
      console.log('🔗 件数:', data.items?.length || 0);
    } catch (error) {
      console.error('❌ エラーが発生:', error);
    }
  };

  const queryParameterPractice3 = async () => {
    console.log('\n📋 クエリパラメータ練習3: 複数条件組み合わせ');

    try {
      // 複数条件: HOLDING かつ DIRECT
      const response = await fetch(
        'http://127.0.0.1:4010/api/v1/qs/searchProperties?status=HOLDING&acquisitionRoute=DIRECT',
        {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'x-tenant-id': 'mock-tenant-123',
            'x-user-id': 'mock-user-456',
            'x-actor-type': 'user',
            'x-actor-oid': 'mock-actor-789',
          },
        }
      );

      const data = await response.json();
      console.log('🎯 HOLDING + DIRECT の物件:', data);
      console.log('🎯 件数:', data.items?.length || 0);
    } catch (error) {
      console.error('❌ エラーが発生:', error);
    }
  };

  const queryParameterPractice4 = async () => {
    console.log('\n📋 クエリパラメータ練習4: 日付範囲で絞り込み');

    try {
      // 2024年の物件のみ
      const response = await fetch(
        'http://127.0.0.1:4010/api/v1/qs/searchProperties?evaluationStartFrom=2024-01-01T00:00:00.000Z&evaluationStartTo=2024-12-31T00:00:00.000Z',
        {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'x-tenant-id': 'mock-tenant-123',
            'x-user-id': 'mock-user-456',
            'x-actor-type': 'user',
            'x-actor-oid': 'mock-actor-789',
          },
        }
      );

      const data = await response.json();
      console.log('📅 2024年の物件:', data);
      console.log('📅 件数:', data.items?.length || 0);
    } catch (error) {
      console.error('❌ エラーが発生:', error);
    }
  };

  const compareAllQueries = async () => {
    console.log('\n🔬 比較実験: 全パターンを比較');

    try {
      console.log('📊 全ての物件数を比較します:');

      // 1. 全件
      const allResponse = await fetch('http://127.0.0.1:4010/api/v1/qs/searchProperties', {
        headers: {
          'Content-Type': 'application/json',
          'x-tenant-id': 'mock-tenant-123',
          'x-user-id': 'mock-user-456',
          'x-actor-type': 'user',
          'x-actor-oid': 'mock-actor-789',
        },
      });
      const allData = await allResponse.json();

      // 2. HOLDING のみ
      const holdingResponse = await fetch('http://127.0.0.1:4010/api/v1/qs/searchProperties?status=HOLDING', {
        headers: {
          'Content-Type': 'application/json',
          'x-tenant-id': 'mock-tenant-123',
          'x-user-id': 'mock-user-456',
          'x-actor-type': 'user',
          'x-actor-oid': 'mock-actor-789',
        },
      });
      const holdingData = await holdingResponse.json();

      // 3. DIRECT のみ
      const directResponse = await fetch('http://127.0.0.1:4010/api/v1/qs/searchProperties?acquisitionRoute=DIRECT', {
        headers: {
          'Content-Type': 'application/json',
          'x-tenant-id': 'mock-tenant-123',
          'x-user-id': 'mock-user-456',
          'x-actor-type': 'user',
          'x-actor-oid': 'mock-actor-789',
        },
      });
      const directData = await directResponse.json();

      console.log('📊 比較結果:');
      console.log(`- 全物件: ${allData.items?.length || 0}件`);
      console.log(`- HOLDING のみ: ${holdingData.items?.length || 0}件`);
      console.log(`- DIRECT のみ: ${directData.items?.length || 0}件`);
      console.log('🎯 クエリパラメータで結果が変わることを確認！');
    } catch (error) {
      console.error('❌ エラーが発生:', error);
    }
  };

  // 🏠 モックサーバー練習を全て実行
  const runMockExamples = async () => {
    console.log('=== 🏠 モックサーバーAPI練習スタート ===');
    console.log('プロジェクトの実際のAPIを使って練習します！');

    await mockGetProperties();
    await mockGetPropertiesWithQuery();
    await mockCreateProperty();

    console.log('\n🎉 モックサーバー練習完了！');
  };

  // 📅 2025年の物件を絞り込み練習
  const practice2025Search = async () => {
    console.log('\n📅 特別練習: 2025年の物件を探す');

    try {
      // 2025年1月1日から2025年12月31日までの物件
      const response = await fetch(
        'http://127.0.0.1:4010/api/v1/qs/searchProperties?evaluationStartFrom=2025-01-01T00:00:00.000Z&evaluationStartTo=2025-12-31T00:00:00.000Z',
        {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'x-tenant-id': 'mock-tenant-123',
            'x-user-id': 'mock-user-456',
            'x-actor-type': 'user',
            'x-actor-oid': 'mock-actor-789',
          },
        }
      );

      const data = await response.json();
      console.log('🎊 2025年の物件:', data);
      console.log('🎊 2025年の件数:', data.items?.length || 0);
      console.log('💡 既にバックエンドで日付絞り込み機能が提供されています！');
    } catch (error) {
      console.error('❌ エラーが発生:', error);
    }
  };

  // 🔍 物件詳細取得練習
  const practiceGetPropertyDetail = async () => {
    console.log('\n🏠 物件詳細取得練習');

    try {
      // まず物件一覧を取得してIDを取得
      console.log('📋 1. 物件一覧から最初の物件IDを取得...');
      const listResponse = await fetch('http://127.0.0.1:4010/api/v1/qs/searchProperties', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'x-tenant-id': 'mock-tenant-123',
          'x-user-id': 'mock-user-456',
          'x-actor-type': 'user',
          'x-actor-oid': 'mock-actor-789',
        },
      });

      const listData = await listResponse.json();

      if (listData.items && listData.items.length > 0) {
        const firstPropertyId = listData.items[0].propertyId;
        console.log('✅ 最初の物件ID:', firstPropertyId);

        // 2. 物件詳細を取得
        console.log('🔍 2. 物件詳細を取得...');
        const detailResponse = await fetch(`http://127.0.0.1:4010/api/v1/properties/${firstPropertyId}`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'x-tenant-id': 'mock-tenant-123',
            'x-user-id': 'mock-user-456',
            'x-actor-type': 'user',
            'x-actor-oid': 'mock-actor-789',
          },
        });

        console.log('📡 詳細取得レスポンス情報:');
        console.log('- ステータス:', detailResponse.status);
        console.log('- URL:', detailResponse.url);

        if (detailResponse.status === 200) {
          const detailData = await detailResponse.json();
          console.log('🏠 物件詳細データ:', detailData);
          console.log('🎯 pathパラメータ {id} の使い方を確認！');
          console.log(`💡 URL: /api/v1/properties/{id} → /api/v1/properties/${firstPropertyId}`);
        } else if (detailResponse.status === 404) {
          console.log('❌ 404: 物件が見つかりません');
        } else {
          console.log('❌ 予期しないエラー:', detailResponse.status);
        }
      } else {
        console.log('❌ 物件一覧が空でした');
      }
    } catch (error) {
      console.error('❌ エラーが発生:', error);
    }
  };

  // ✏️ 物件更新練習
  const practiceUpdateProperty = async () => {
    console.log('\n✏️ 物件更新練習（PATCH）');

    try {
      // 1. 物件一覧から最初の物件IDを取得
      console.log('📋 1. 更新対象の物件IDを取得...');
      const listResponse = await fetch('http://127.0.0.1:4010/api/v1/qs/searchProperties', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'x-tenant-id': 'mock-tenant-123',
          'x-user-id': 'mock-user-456',
          'x-actor-type': 'user',
          'x-actor-oid': 'mock-actor-789',
        },
      });

      const listData = await listResponse.json();

      if (listData.items && listData.items.length > 0) {
        const firstPropertyId = listData.items[0].propertyId;
        const currentName = listData.items[0].propertyName;
        console.log('✅ 更新対象物件ID:', firstPropertyId);
        console.log('📝 現在の物件名:', currentName);

        // 2. 物件情報を更新
        const updateData = {
          name: `${currentName} - 更新されました`,
          status: 'HOLDING',
          assignedTo: 'mock-user-456',
        };

        console.log('🔄 2. 物件情報を更新...');
        console.log('📤 送信データ:', updateData);

        const updateResponse = await fetch(`http://127.0.0.1:4010/api/v1/properties/${firstPropertyId}`, {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            'x-tenant-id': 'mock-tenant-123',
            'x-user-id': 'mock-user-456',
            'x-actor-type': 'user',
            'x-actor-oid': 'mock-actor-789',
          },
          body: JSON.stringify(updateData),
        });

        console.log('📡 更新レスポンス情報:');
        console.log('- ステータス:', updateResponse.status);
        console.log('- URL:', updateResponse.url);
        console.log('- メソッド: PATCH');

        if (updateResponse.status === 200) {
          const updatedData = await updateResponse.json();
          console.log('✅ 更新成功！');
          console.log('🏠 更新後データ:', updatedData);
          console.log('🎭 モックサーバーが「更新されたフリ」をしています！');
          console.log('💡 実際のサーバーなら、データベースが更新されます');
        } else if (updateResponse.status === 404) {
          console.log('❌ 404: 更新対象の物件が見つかりません');
        } else if (updateResponse.status === 400) {
          console.log('❌ 400: 送信データが不正です');
        } else {
          console.log('❌ 予期しないエラー:', updateResponse.status);
        }
      } else {
        console.log('❌ 更新対象の物件が見つかりませんでした');
      }
    } catch (error) {
      console.error('❌ エラーが発生:', error);
    }
  };

  // 📋 クエリパラメータ練習を全て実行
  const runQueryParameterExamples = async () => {
    console.log('=== 📋 クエリパラメータ練習スタート ===');
    console.log('OpenAPIで定義されたパラメータを実際に使ってみます！');

    await queryParameterPractice1();
    await queryParameterPractice2();
    await queryParameterPractice3();
    await queryParameterPractice4();
    await compareAllQueries();
    await practice2025Search();
    await practiceGetPropertyDetail();
    await practiceUpdateProperty();

    console.log('\n🎉 クエリパラメータ練習完了！');
  };

  return (
    <Box sx={{ p: 3, maxWidth: 600 }}>
      <Typography variant='h4' gutterBottom>
        🎯 API練習
      </Typography>

      <Typography variant='body1' sx={{ mb: 3 }}>
        ボタンをクリックして、ブラウザの<strong>Consoleタブ</strong>で結果を確認してください！
      </Typography>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <Typography variant='h6' sx={{ mt: 2, color: 'primary.main' }}>
          📚 基本練習（JSONPlaceholder）
        </Typography>

        <Button variant='contained' onClick={simpleGetRequest} sx={{ justifyContent: 'flex-start' }}>
          🔍 1. シンプルなGETリクエスト
        </Button>

        <Button variant='contained' onClick={getWithQuery} sx={{ justifyContent: 'flex-start' }}>
          🔍 2. クエリパラメータ付きGET
        </Button>

        <Button variant='contained' onClick={simplePostRequest} sx={{ justifyContent: 'flex-start' }}>
          📝 3. POSTリクエスト
        </Button>

        <Button variant='contained' onClick={updateRequest} sx={{ justifyContent: 'flex-start' }}>
          ✏️ 4. PUTリクエスト（更新）
        </Button>

        <Button variant='contained' onClick={deleteRequest} sx={{ justifyContent: 'flex-start' }}>
          🗑️ 5. DELETEリクエスト
        </Button>

        <Button
          variant='outlined'
          onClick={runAllExamples}
          sx={{ mt: 1, justifyContent: 'flex-start' }}
          color='secondary'
        >
          🚀 基本練習を全て実行
        </Button>

        <Typography variant='h6' sx={{ mt: 3, color: 'success.main' }}>
          🏠 このプロジェクトのモックサーバー練習
        </Typography>

        <Button variant='contained' onClick={mockGetProperties} sx={{ justifyContent: 'flex-start' }} color='success'>
          🏠 物件一覧を取得
        </Button>

        <Button
          variant='contained'
          onClick={mockGetPropertiesWithQuery}
          sx={{ justifyContent: 'flex-start' }}
          color='success'
        >
          🔍 検索条件付きで物件取得
        </Button>

        <Button variant='contained' onClick={mockCreateProperty} sx={{ justifyContent: 'flex-start' }} color='success'>
          📝 新しい物件を作成
        </Button>

        <Button
          variant='outlined'
          onClick={runMockExamples}
          sx={{ mt: 1, justifyContent: 'flex-start' }}
          color='success'
        >
          🚀 モックサーバー練習を全て実行
        </Button>

        <Typography variant='h6' sx={{ mt: 3, color: 'info.main' }}>
          📋 クエリパラメータ練習（OpenAPI仕様）
        </Typography>

        <Button
          variant='contained'
          onClick={queryParameterPractice1}
          sx={{ justifyContent: 'flex-start' }}
          color='info'
        >
          📋 1. ステータス絞り込み（HOLDING）
        </Button>

        <Button
          variant='contained'
          onClick={queryParameterPractice2}
          sx={{ justifyContent: 'flex-start' }}
          color='info'
        >
          📋 2. 情報入手ルート絞り込み（DIRECT）
        </Button>

        <Button
          variant='contained'
          onClick={queryParameterPractice3}
          sx={{ justifyContent: 'flex-start' }}
          color='info'
        >
          📋 3. 複数条件組み合わせ
        </Button>

        <Button
          variant='contained'
          onClick={queryParameterPractice4}
          sx={{ justifyContent: 'flex-start' }}
          color='info'
        >
          📋 4. 日付範囲で絞り込み（2024年）
        </Button>

        <Button variant='contained' onClick={compareAllQueries} sx={{ justifyContent: 'flex-start' }} color='info'>
          🔬 5. 全パターン比較実験
        </Button>

        <Button variant='contained' onClick={practice2025Search} sx={{ justifyContent: 'flex-start' }} color='warning'>
          📅 特別: 2025年の物件を探す
        </Button>

        <Button
          variant='contained'
          onClick={practiceGetPropertyDetail}
          sx={{ justifyContent: 'flex-start' }}
          color='secondary'
        >
          🏠 物件詳細取得（pathパラメータ）
        </Button>

        <Button
          variant='contained'
          onClick={practiceUpdateProperty}
          sx={{ justifyContent: 'flex-start' }}
          color='error'
        >
          ✏️ 物件更新（PATCH）
        </Button>

        <Button
          variant='outlined'
          onClick={runQueryParameterExamples}
          sx={{ mt: 1, justifyContent: 'flex-start' }}
          color='info'
        >
          🚀 クエリパラメータ練習を全て実行
        </Button>
      </Box>

      <Typography variant='body2' sx={{ mt: 3, color: 'text.secondary' }}>
        💡 ヒント: F12キーを押して開発者ツールを開き、Consoleタブをクリックしてください
      </Typography>
    </Box>
  );
};

export default ApiPracticeComponent;
