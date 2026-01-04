import { useState, useEffect } from 'react';

interface YouTubeStats {
  subscribers: string;
  videoCount: string;
}

// ===============================================
// 🔑 YouTube APIキーの設定
// ===============================================
// 1. Google Cloud Consoleにアクセス: https://console.cloud.google.com/
// 2. 新しいプロジェクトを作成
// 3. YouTube Data API v3を有効化
// 4. 認証情報でAPIキーを作成
// 5. 下記の'YOUR_YOUTUBE_API_KEY_HERE'を実際のAPIキーに置き換えてください
const YOUTUBE_API_KEY = 'YOUR_YOUTUBE_API_KEY_HERE';
const CHANNEL_HANDLE = '@XenøFadermusic';

export function useYouTubeStats(): YouTubeStats {
  const [stats, setStats] = useState<YouTubeStats>({
    subscribers: '...',
    videoCount: '...',
  });

  useEffect(() => {
    // APIキーが設定されていない場合はフォールバック
    if (YOUTUBE_API_KEY === 'YOUR_YOUTUBE_API_KEY_HERE') {
      setStats({
        subscribers: '381+',
        videoCount: '4+',
      });
      return;
    }

    const fetchYouTubeStats = async () => {
      try {
        // チャンネル情報を取得
        const response = await fetch(
          `https://www.googleapis.com/youtube/v3/channels?part=statistics&forHandle=${encodeURIComponent(CHANNEL_HANDLE)}&key=${YOUTUBE_API_KEY}`
        );

        if (!response.ok) {
          throw new Error('Failed to fetch YouTube stats');
        }

        const data = await response.json();

        if (data.items && data.items.length > 0) {
          const statistics = data.items[0].statistics;
          
          // 登録者数をフォーマット
          const subscriberCount = parseInt(statistics.subscriberCount);
          const formattedSubscribers = subscriberCount >= 1000
            ? `${(subscriberCount / 1000).toFixed(1)}K`
            : subscriberCount.toString();

          setStats({
            subscribers: formattedSubscribers,
            videoCount: statistics.videoCount,
          });
        }
      } catch (error) {
        console.error('Error fetching YouTube stats:', error);
        // エラー時はフォールバック値を使用
        setStats({
          subscribers: '381+',
          videoCount: '4+',
        });
      }
    };

    fetchYouTubeStats();
    
    // 1時間ごとに更新
    const interval = setInterval(fetchYouTubeStats, 3600000);

    return () => clearInterval(interval);
  }, []);

  return stats;
}
