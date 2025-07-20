// 🎯 API練習：fetchを使った基本的な呼び出し

console.log('=== API練習スタート ===');

// 🌟 1. 一番シンプルなGETリクエスト
async function simpleGetRequest() {
  console.log('\n🔍 1. シンプルなGETリクエスト');

  try {
    // JSONPlaceholder（練習用のAPIサービス）からデータを取得
    const response = await fetch('https://jsonplaceholder.typicode.com/posts/1');

    console.log('📡 レスポンス情報:');
    console.log('- ステータス:', response.status);
    console.log('- OK?:', response.ok);
    console.log('- URL:', response.url);

    // JSONデータに変換
    const data = await response.json();
    console.log('📄 取得したデータ:', data);
  } catch (error) {
    console.error('❌ エラーが発生:', error);
  }
}

// 🌟 2. クエリパラメータ付きGETリクエスト
async function getWithQuery() {
  console.log('\n🔍 2. クエリパラメータ付きGETリクエスト');

  try {
    // ?userId=1 でフィルタリング
    const response = await fetch('https://jsonplaceholder.typicode.com/posts?userId=1');
    const data = await response.json();

    console.log('📄 ユーザー1の投稿数:', data.length);
    console.log('📄 最初の投稿:', data[0]);
  } catch (error) {
    console.error('❌ エラーが発生:', error);
  }
}

// 🌟 3. ヘッダー付きGETリクエスト
async function getWithHeaders() {
  console.log('\n🔍 3. ヘッダー付きGETリクエスト');

  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts/1', {
      method: 'GET', // 明示的に指定（省略可能）
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': 'MyApp/1.0', // カスタムヘッダー
      },
    });

    const data = await response.json();
    console.log('📄 データ:', data.title);
  } catch (error) {
    console.error('❌ エラーが発生:', error);
  }
}

// 🚀 実行
async function runGetExamples() {
  await simpleGetRequest();
  await getWithQuery();
  await getWithHeaders();
}

// 🌟 4. シンプルなPOSTリクエスト
async function simplePostRequest() {
  console.log('\n📝 4. シンプルなPOSTリクエスト');

  try {
    const newPost = {
      title: '私の最初のブログ投稿',
      body: 'これはfetchを使って作成した投稿です！',
      userId: 1,
    };

    const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json', // 重要！JSONを送信することを伝える
      },
      body: JSON.stringify(newPost), // オブジェクトをJSON文字列に変換
    });

    console.log('📡 レスポンス情報:');
    console.log('- ステータス:', response.status);
    console.log('- 作成成功?:', response.status === 201);

    const createdPost = await response.json();
    console.log('✅ 作成された投稿:', createdPost);
  } catch (error) {
    console.error('❌ エラーが発生:', error);
  }
}

// 🌟 5. PUTリクエスト（更新）
async function updateRequest() {
  console.log('\n✏️ 5. PUTリクエスト（更新）');

  try {
    const updatedPost = {
      id: 1,
      title: '更新されたタイトル',
      body: 'この投稿は更新されました！',
      userId: 1,
    };

    const response = await fetch('https://jsonplaceholder.typicode.com/posts/1', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updatedPost),
    });

    const result = await response.json();
    console.log('✅ 更新された投稿:', result);
  } catch (error) {
    console.error('❌ エラーが発生:', error);
  }
}

// 🌟 6. DELETEリクエスト
async function deleteRequest() {
  console.log('\n🗑️ 6. DELETEリクエスト');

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
}

// 🚀 全ての例を実行
async function runAllExamples() {
  console.log('🎯 GETリクエストの練習:');
  await runGetExamples();

  console.log('\n🎯 POST/PUT/DELETEリクエストの練習:');
  await simplePostRequest();
  await updateRequest();
  await deleteRequest();

  console.log('\n🎉 練習完了！');
}

// 実行（この行をコメントアウトして個別に試すこともできます）
runAllExamples();
