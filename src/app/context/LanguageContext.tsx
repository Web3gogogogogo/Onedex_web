import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Language = 'EN' | 'ZH' | 'JA' | 'KO' | 'ES' | 'DE' | 'PT' | 'AR' | 'RU';

export const languages: { code: Language; label: string }[] = [
  { code: 'EN', label: 'English' },
  { code: 'ZH', label: '简体中文' },
  { code: 'JA', label: '日本語' },
  { code: 'KO', label: '한국어' },
  { code: 'ES', label: 'Español' },
  { code: 'DE', label: 'Deutsch' },
  { code: 'PT', label: 'Português' },
  { code: 'AR', label: 'العربية' },
  { code: 'RU', label: 'Русский' },
];

type Translations = {
  [key in Language]: {
    nav: {
      markets: string;
      signals: string;
      strategy: string;
      docs: string;
      login: string;
      launch: string;
      language: string;
    };
    hero: {
      badge: string;
      title_prefix: string;
      title_highlight: string;
      description: string;
      download: string;
      waitlist: string;
      platform: string;
      gas: string;
    };
    mobile: {
      balance: string;
      today: string;
      live_signals: string;
      alert: string;
      order_filled: string;
    };
    terminal: {
      confidence: string;
    };
    features: {
      title: string;
      subtitle: string;
      description: string;
      cards: {
        one_app: { title: string; desc: string };
        ai: { title: string; desc: string };
        copy: { title: string; desc: string };
        liquidity: { title: string; desc: string };
      };
    };
    ai: {
      badge: string;
      title: string;
      subtitle: string;
      description: string;
      list: [string, string, string, string];
      trade_now: string;
      conf: string;
    };
    copy: {
      title: string;
      subtitle: string;
      description: string;
      roi: string;
      risk: string;
      copiers: string;
      copy_btn: string;
    };
    cta: {
      badge: string;
      title: string;
      subtitle: string;
      description: string;
      ios: string;
      android: string;
    };
    footer: {
      description: string;
      product: string;
      resources: string;
      privacy: string;
      terms: string;
      rights: string;
      links: {
        markets: string;
        signals: string;
        copy: string;
        referral: string;
        docs: string;
        api: string;
        community: string;
        help: string;
      };
    };
  };
};

const translations: Translations = {
  EN: {
    nav: {
      markets: 'Markets',
      signals: 'AI Signals',
      strategy: 'Strategy',
      docs: 'Docs',
      login: 'Log In',
      launch: 'Launch App',
      language: 'Language',
    },
    hero: {
      badge: 'The Super App for Traders',
      title_prefix: 'Everything is a',
      title_highlight: 'Perp.',
      description: 'Politics, Sports, News, Crypto, Stocks, Gold, RWA. If it has an outcome, you can long or short it. The first mobile app integrating Hyperliquid and Polymarket into one seamless experience.',
      download: 'Download App',
      waitlist: 'Join Waitlist',
      platform: 'iOS & Android',
      gas: 'Zero Gas Fees',
    },
    mobile: {
      balance: 'Portfolio Balance',
      today: 'Today',
      live_signals: 'LIVE SIGNALS',
      alert: 'Alert',
      order_filled: 'Order Filled',
    },
    terminal: {
      confidence: 'Confidence',
    },
    features: {
      title: 'The Everything App',
      subtitle: 'for Risk Takers.',
      description: "OneDEX isn't just an aggregator. It's the first platform where every outcome in the world is a tradable asset.",
      cards: {
        one_app: {
          title: 'One App, Infinite Markets',
          desc: 'Trade Crypto, Sports, Politics, and News events from a single intuitive mobile interface.',
        },
        ai: {
          title: 'AI-Powered Alpha',
          desc: 'Our engine scans X (Twitter) for real-time sentiment on match results, election odds, and token launches.',
        },
        copy: {
          title: 'Copy The Winners',
          desc: "Don't know who will win the Super Bowl? Copy the top prediction market traders with one tap.",
        },
        liquidity: {
          title: 'Universal Liquidity',
          desc: 'Your USDC collateral works for everything. Long BTC and Short the Weather using the same margin balance.',
        },
      },
    },
    ai: {
      badge: 'Powered by Deep Learning',
      title: 'Market Intelligence,',
      subtitle: 'Decoded.',
      description: 'Stop scrolling. Start earning. Our AI engine parses thousands of tweets, news articles, and on-chain events to deliver actionable signals in milliseconds.',
      list: [
        'Real-time Sentiment Analysis',
        'Fake News Detection',
        'Confidence Scoring',
        'Instant Execution Link',
      ],
      trade_now: 'Trade Now',
      conf: 'Conf.',
    },
    copy: {
      title: 'Trade like a',
      subtitle: 'Pro.',
      description: 'One-click copy trading. Automatically mirror the positions of the top performers on Hyperliquid and Polymarket.',
      roi: '30d ROI',
      risk: 'Risk Score',
      copiers: 'copiers',
      copy_btn: 'Copy',
    },
    cta: {
      badge: '2-Tier Referral System Live',
      title: 'Start Trading in',
      subtitle: 'Seconds.',
      description: "No complex KYC. Just connect your wallet or email, deposit USDC/USDT, and access the world's best markets.",
      ios: 'Download for iOS',
      android: 'Download for Android',
    },
    footer: {
      description: 'The ultimate aggregator for Hyperliquid and Polymarket. Trade smarter with AI-driven insights and copy trading.',
      product: 'Product',
      resources: 'Resources',
      privacy: 'Privacy Policy',
      terms: 'Terms of Service',
      rights: 'OneDEX. All rights reserved.',
      links: {
        markets: 'Markets',
        signals: 'AI Signals',
        copy: 'Copy Trading',
        referral: 'Referral Program',
        docs: 'Documentation',
        api: 'API',
        community: 'Community',
        help: 'Help Center',
      },
    },
  },
  ZH: {
    nav: {
      markets: '市场',
      signals: 'AI 信号',
      strategy: '策略',
      docs: '文档',
      login: '登录',
      launch: '启动应用',
      language: '语言',
    },
    hero: {
      badge: '交易者的超级应用',
      title_prefix: '万物皆可',
      title_highlight: 'Perp',
      description: '政治、体育、新闻、加密货币、股票、黄金、RWA。只要有结果，你就可以做多或做空。首个将 Hyperliquid 和 Polymarket 完美融合的移动端应用。',
      download: '下载应用',
      waitlist: '加入候补名单',
      platform: 'iOS & Android',
      gas: '零 Gas 费',
    },
    mobile: {
      balance: '投资组合余额',
      today: '今日',
      live_signals: '实时信号',
      alert: '提醒',
      order_filled: '订单已成交',
    },
    terminal: {
      confidence: '置信度',
    },
    features: {
      title: '全能应用',
      subtitle: '为冒险者而生',
      description: 'OneDEX 不仅仅是一个聚合器。它是第一个将世界上每一个结果都变成可交易资产的平台。',
      cards: {
        one_app: {
          title: '一个应用，无限市场',
          desc: '通过一个直观的移动界面交易加密货币、体育、政治和新闻事件。',
        },
        ai: {
          title: 'AI 驱动的 Alpha',
          desc: '我们的引擎扫描 X (Twitter) 以获取比赛结果、选举赔率和代币发行的实时情绪。',
        },
        copy: {
          title: '复制赢家',
          desc: '不知道谁会赢得超级碗？一键复制顶级预测市场交易员的操作。',
        },
        liquidity: {
          title: '通用流动性',
          desc: '您的 USDC 抵押品适用于一切。使用相同的保证金余额做多 BTC 和做空天气。',
        },
      },
    },
    ai: {
      badge: '深度学习驱动',
      title: '市场情报，',
      subtitle: '解码呈现',
      description: '停止无效浏览，开始通过信息获利。我们的 AI 引擎解析成千上万条推文、新闻文章和链上事件，在毫秒级内提供可操作的信号。',
      list: [
        '实时情绪分析',
        '假新闻检测',
        '置信度评分',
        '即时执行链接',
      ],
      trade_now: '立即交易',
      conf: '置信度',
    },
    copy: {
      title: '像',
      subtitle: '专业人士一样交易',
      description: '一键跟单。自动镜像 Hyperliquid 和 Polymarket 上表现最佳者的头寸。',
      roi: '30天回报率',
      risk: '风险评分',
      copiers: '跟单者',
      copy_btn: '复制',
    },
    cta: {
      badge: '两级推荐系统已上线',
      title: '几秒钟内',
      subtitle: '开始交易',
      description: '无需复杂的 KYC。只需连接您的钱包或邮箱，存入 USDC/USDT，即可访问全球最佳市场。',
      ios: '下载 iOS 版',
      android: '下载 Android 版',
    },
    footer: {
      description: 'Hyperliquid 和 Polymarket 的终极聚合器。利用 AI 驱动的洞察和跟单交易更明智地交易。',
      product: '产品',
      resources: '资源',
      privacy: '隐私政策',
      terms: '服务条款',
      rights: 'OneDEX. 版权所有。',
      links: {
        markets: '市场',
        signals: 'AI 信号',
        copy: '跟单交易',
        referral: '推荐计划',
        docs: '文档',
        api: 'API',
        community: '社区',
        help: '帮助中心',
      },
    },
  },
  JA: {
    nav: {
      markets: '市場',
      signals: 'AIシグナル',
      strategy: '戦略',
      docs: 'ドキュメント',
      login: 'ログイン',
      launch: 'アプリ起動',
      language: '言語',
    },
    hero: {
      badge: 'トレーダー向けスーパーアプリ',
      title_prefix: 'すべてが',
      title_highlight: 'Perpになる',
      description: '政治、スポーツ、ニュース、暗号資産、株式、金、RWA。結果があるものなら、ロングもショートも可能。HyperliquidとPolymarketをシームレスに統合した初のモバイルアプリ。',
      download: 'アプリをダウンロード',
      waitlist: '待機リストに参加',
      platform: 'iOS & Android',
      gas: 'ガス代ゼロ',
    },
    mobile: {
      balance: 'ポートフォリオ残高',
      today: '今日',
      live_signals: 'ライブシグナル',
      alert: 'アラート',
      order_filled: '注文約定',
    },
    terminal: {
      confidence: '信頼度',
    },
    features: {
      title: 'あらゆるもののアプリ',
      subtitle: 'リスクテイカーのために',
      description: 'OneDEXは単なるアグリゲーターではありません。世界中のあらゆる結果を取引可能な資産にする初のプラットフォームです。',
      cards: {
        one_app: {
          title: '一つのアプリ、無限の市場',
          desc: '暗号資産、スポーツ、政治、ニュースイベントを一つの直感的なモバイルインターフェースで取引。',
        },
        ai: {
          title: 'AI駆動のアルファ',
          desc: '当社のエンジンはX (Twitter) をスキャンし、試合結果、選挙オッズ、トークンローンチのリアルタイムセンチメントを取得します。',
        },
        copy: {
          title: '勝者をコピー',
          desc: 'スーパーボウルの勝者がわからない？トップ予測市場トレーダーをワンタップでコピーしましょう。',
        },
        liquidity: {
          title: 'ユニバーサル流動性',
          desc: 'USDC担保はすべてに対応。同じ証拠金残高でBTCをロングし、天気をショートできます。',
        },
      },
    },
    ai: {
      badge: 'ディープラーニング駆動',
      title: '市場インテリジェンス、',
      subtitle: '解読完了',
      description: 'スクロールをやめて、稼ぎ始めましょう。当社のAIエンジンは何千ものツイート、ニュース記事、オンチェーンイベントを解析し、ミリ秒単位で実行可能なシグナルを提供します。',
      list: [
        'リアルタイムセンチメント分析',
        'フェイクニュース検出',
        '信頼度スコアリング',
        '即時実行リンク',
      ],
      trade_now: '今すぐ取引',
      conf: '信頼度',
    },
    copy: {
      title: 'プロのように',
      subtitle: '取引する',
      description: 'ワンクリックコピートレード。HyperliquidとPolymarketのトップパフォーマーのポジションを自動的にミラーリングします。',
      roi: '30日ROI',
      risk: 'リスクスコア',
      copiers: 'コピー中',
      copy_btn: 'コピー',
    },
    cta: {
      badge: '2段階紹介システム稼働中',
      title: '数秒で',
      subtitle: '取引開始',
      description: '複雑なKYCは不要。ウォレットまたはメールを接続し、USDC/USDTを入金するだけで、世界最高の市場にアクセスできます。',
      ios: 'iOS版ダウンロード',
      android: 'Android版ダウンロード',
    },
    footer: {
      description: 'HyperliquidとPolymarketの究極のアグリゲーター。AI主導の洞察とコピートレードでより賢く取引しましょう。',
      product: '製品',
      resources: 'リソース',
      privacy: 'プライバシーポリシー',
      terms: '利用規約',
      rights: 'OneDEX. 全著作権所有。',
      links: {
        markets: '市場',
        signals: 'AIシグナル',
        copy: 'コピートレード',
        referral: '紹介プログラム',
        docs: 'ドキュメント',
        api: 'API',
        community: 'コミュニティ',
        help: 'ヘルプセンター',
      },
    },
  },
  KO: {
    nav: {
      markets: '시장',
      signals: 'AI 신호',
      strategy: '전략',
      docs: '문서',
      login: '로그인',
      launch: '앱 실행',
      language: '언어',
    },
    hero: {
      badge: '트레이더를 위한 슈퍼 앱',
      title_prefix: '모든 것이',
      title_highlight: 'Perp입니다',
      description: '정치, 스포츠, 뉴스, 암호화폐, 주식, 금, RWA. 결과가 있다면 롱 또는 숏 포지션을 잡을 수 있습니다. Hyperliquid와 Polymarket을 하나의 원활한 경험으로 통합한 최초의 모바일 앱.',
      download: '앱 다운로드',
      waitlist: '대기자 명단 가입',
      platform: 'iOS 및 Android',
      gas: '가스비 제로',
    },
    mobile: {
      balance: '포트폴리오 잔액',
      today: '오늘',
      live_signals: '실시간 신호',
      alert: '알림',
      order_filled: '주문 체결됨',
    },
    terminal: {
      confidence: '신뢰도',
    },
    features: {
      title: '모든 것을 위한 앱',
      subtitle: '위험 감수자를 위한',
      description: 'OneDEX는 단순한 애그리게이터가 아닙니다. 세상의 모든 결과를 거래 가능한 자산으로 만드는 최초의 플랫폼입니다.',
      cards: {
        one_app: {
          title: '하나의 앱, 무한한 시장',
          desc: '하나의 직관적인 모바일 인터페이스에서 암호화폐, 스포츠, 정치 및 뉴스 이벤트를 거래하세요.',
        },
        ai: {
          title: 'AI 기반 알파',
          desc: '우리의 엔진은 X (Twitter)를 스캔하여 경기 결과, 선거 배당률 및 토큰 출시에 대한 실시간 정서를 파악합니다.',
        },
        copy: {
          title: '승자를 복사하세요',
          desc: '누가 슈퍼볼에서 우승할지 모르시나요? 탭 한 번으로 최고의 예측 시장 트레이더를 복사하세요.',
        },
        liquidity: {
          title: '범용 유동성',
          desc: 'USDC 담보는 모든 것에 사용됩니다. 동일한 마진 잔액으로 BTC 롱과 날씨 숏을 동시에 진행하세요.',
        },
      },
    },
    ai: {
      badge: '딥러닝 기반',
      title: '시장 정보,',
      subtitle: '해독됨',
      description: '스크롤을 멈추고 수익을 창출하세요. 우리의 AI 엔진은 수천 개의 트윗, 뉴스 기사 및 온체인 이벤트를 분석하여 밀리초 만에 실행 가능한 신호를 제공합니다.',
      list: [
        '실시간 정서 분석',
        '가짜 뉴스 감지',
        '신뢰도 점수',
        '즉시 실행 링크',
      ],
      trade_now: '지금 거래하기',
      conf: '신뢰도',
    },
    copy: {
      title: '프로처럼',
      subtitle: '거래하세요',
      description: '원클릭 카피 트레이딩. Hyperliquid와 Polymarket에서 최고의 성과를 내는 사람들의 포지션을 자동으로 미러링합니다.',
      roi: '30일 ROI',
      risk: '위험 점수',
      copiers: '복사자',
      copy_btn: '복사',
    },
    cta: {
      badge: '2단계 추천 시스템 라이브',
      title: '몇 초 만에',
      subtitle: '거래 시작',
      description: '복잡한 KYC가 없습니다. 지갑이나 이메일을 연결하고 USDC/USDT를 입금하여 세계 최고의 시장에 액세스하세요.',
      ios: 'iOS용 다운로드',
      android: 'Android용 다운로드',
    },
    footer: {
      description: 'Hyperliquid와 Polymarket을 위한 궁극의 애그리게이터. AI 기반 통찰력과 카피 트레이딩으로 더 스마트하게 거래하세요.',
      product: '제품',
      resources: '리소스',
      privacy: '개인정보 처리방침',
      terms: '서비스 약관',
      rights: 'OneDEX. 판권 소유.',
      links: {
        markets: '시장',
        signals: 'AI 신호',
        copy: '카피 트레이딩',
        referral: '추천 프로그램',
        docs: '문서',
        api: 'API',
        community: '커뮤니티',
        help: '고객 센터',
      },
    },
  },
  ES: {
    nav: {
      markets: 'Mercados',
      signals: 'Señales IA',
      strategy: 'Estrategia',
      docs: 'Docs',
      login: 'Entrar',
      launch: 'Iniciar App',
      language: 'Idioma',
    },
    hero: {
      badge: 'La Super App para Traders',
      title_prefix: 'Todo es un',
      title_highlight: 'Perp.',
      description: 'Política, Deportes, Noticias, Cripto, Acciones, Oro, RWA. Si tiene un resultado, puedes ir en largo o en corto. La primera app móvil que integra Hyperliquid y Polymarket.',
      download: 'Descargar App',
      waitlist: 'Unirse a la lista',
      platform: 'iOS y Android',
      gas: 'Cero comisiones de gas',
    },
    mobile: {
      balance: 'Saldo de Cartera',
      today: 'Hoy',
      live_signals: 'SEÑALES EN VIVO',
      alert: 'Alerta',
      order_filled: 'Orden Completada',
    },
    terminal: {
      confidence: 'Confianza',
    },
    features: {
      title: 'La App para Todo',
      subtitle: 'para los que arriesgan.',
      description: 'OneDEX no es solo un agregador. Es la primera plataforma donde cada resultado en el mundo es un activo negociable.',
      cards: {
        one_app: {
          title: 'Una App, Mercados Infinitos',
          desc: 'Opera Cripto, Deportes, Política y eventos de Noticias desde una interfaz móvil intuitiva.',
        },
        ai: {
          title: 'Alpha impulsado por IA',
          desc: 'Nuestro motor escanea X (Twitter) para obtener el sentimiento en tiempo real sobre resultados de partidos, elecciones y lanzamientos de tokens.',
        },
        copy: {
          title: 'Copia a los Ganadores',
          desc: '¿No sabes quién ganará la Super Bowl? Copia a los mejores traders del mercado de predicción con un toque.',
        },
        liquidity: {
          title: 'Liquidez Universal',
          desc: 'Tu colateral en USDC funciona para todo. Ve largo en BTC y corto en el Clima usando el mismo saldo.',
        },
      },
    },
    ai: {
      badge: 'Impulsado por Deep Learning',
      title: 'Inteligencia de Mercado,',
      subtitle: 'Decodificada.',
      description: 'Deja de hacer scroll. Empieza a ganar. Nuestro motor de IA analiza miles de tweets, artículos y eventos on-chain para entregar señales en milisegundos.',
      list: [
        'Análisis de Sentimiento en tiempo real',
        'Detección de Noticias Falsas',
        'Puntuación de Confianza',
        'Enlace de Ejecución Instantánea',
      ],
      trade_now: 'Operar Ahora',
      conf: 'Conf.',
    },
    copy: {
      title: 'Opera como un',
      subtitle: 'Profesional.',
      description: 'Copy trading con un clic. Refleja automáticamente las posiciones de los mejores en Hyperliquid y Polymarket.',
      roi: 'ROI 30d',
      risk: 'Riesgo',
      copiers: 'copiadores',
      copy_btn: 'Copiar',
    },
    cta: {
      badge: 'Sistema de Referidos de 2 Niveles',
      title: 'Empieza a operar en',
      subtitle: 'Segundos.',
      description: 'Sin KYC complejo. Solo conecta tu wallet o email, deposita USDC/USDT y accede a los mejores mercados del mundo.',
      ios: 'Descargar para iOS',
      android: 'Descargar para Android',
    },
    footer: {
      description: 'El agregador definitivo para Hyperliquid y Polymarket. Opera de manera más inteligente con insights de IA y copy trading.',
      product: 'Producto',
      resources: 'Recursos',
      privacy: 'Política de Privacidad',
      terms: 'Términos de Servicio',
      rights: 'OneDEX. Todos los derechos reservados.',
      links: {
        markets: 'Mercados',
        signals: 'Señales IA',
        copy: 'Copy Trading',
        referral: 'Programa de Referidos',
        docs: 'Documentación',
        api: 'API',
        community: 'Comunidad',
        help: 'Centro de Ayuda',
      },
    },
  },
  DE: {
    nav: {
      markets: 'Märkte',
      signals: 'KI-Signale',
      strategy: 'Strategie',
      docs: 'Doku',
      login: 'Anmelden',
      launch: 'App starten',
      language: 'Sprache',
    },
    hero: {
      badge: 'Die Super-App für Trader',
      title_prefix: 'Alles ist ein',
      title_highlight: 'Perp.',
      description: 'Politik, Sport, Nachrichten, Krypto, Aktien, Gold, RWA. Wenn es ein Ergebnis hat, können Sie long oder short gehen. Die erste mobile App, die Hyperliquid und Polymarket integriert.',
      download: 'App herunterladen',
      waitlist: 'Warteliste beitreten',
      platform: 'iOS & Android',
      gas: 'Keine Gasgebühren',
    },
    mobile: {
      balance: 'Portfolio-Guthaben',
      today: 'Heute',
      live_signals: 'LIVE-SIGNALE',
      alert: 'Alarm',
      order_filled: 'Order ausgeführt',
    },
    terminal: {
      confidence: 'Konfidenz',
    },
    features: {
      title: 'Die Alles-App',
      subtitle: 'für Risikofreudige.',
      description: 'OneDEX ist nicht nur ein Aggregator. Es ist die erste Plattform, auf der jedes Ergebnis der Welt ein handelbares Gut ist.',
      cards: {
        one_app: {
          title: 'Eine App, unendliche Märkte',
          desc: 'Handeln Sie Krypto, Sport, Politik und Nachrichtenereignisse über eine einzige intuitive mobile Schnittstelle.',
        },
        ai: {
          title: 'KI-gesteuertes Alpha',
          desc: 'Unsere Engine scannt X (Twitter) nach Echtzeit-Stimmung zu Spielergebnissen, Wahlquoten und Token-Launches.',
        },
        copy: {
          title: 'Kopieren Sie die Gewinner',
          desc: 'Wissen Sie nicht, wer den Super Bowl gewinnt? Kopieren Sie die besten Prognosemarkt-Trader mit einem Fingertipp.',
        },
        liquidity: {
          title: 'Universelle Liquidität',
          desc: 'Ihre USDC-Sicherheiten funktionieren für alles. Gehen Sie Long auf BTC und Short auf das Wetter mit demselben Margin-Guthaben.',
        },
      },
    },
    ai: {
      badge: 'Angetrieben durch Deep Learning',
      title: 'Marktintelligenz,',
      subtitle: 'Entschlüsselt.',
      description: 'Hören Sie auf zu scrollen. Fangen Sie an zu verdienen. Unsere KI-Engine analysiert Tausende von Tweets, Nachrichtenartikeln und On-Chain-Ereignissen, um in Millisekunden umsetzbare Signale zu liefern.',
      list: [
        'Echtzeit-Stimmungsanalyse',
        'Fake-News-Erkennung',
        'Konfidenz-Scoring',
        'Sofort-Ausführungslink',
      ],
      trade_now: 'Jetzt handeln',
      conf: 'Konf.',
    },
    copy: {
      title: 'Handeln wie ein',
      subtitle: 'Profi.',
      description: 'Ein-Klick-Copy-Trading. Spiegeln Sie automatisch die Positionen der Top-Performer auf Hyperliquid und Polymarket.',
      roi: '30t ROI',
      risk: 'Risiko',
      copiers: 'Kopierer',
      copy_btn: 'Kopieren',
    },
    cta: {
      badge: '2-Stufiges Empfehlungssystem Live',
      title: 'Beginnen Sie den Handel in',
      subtitle: 'Sekunden.',
      description: 'Kein komplexes KYC. Verbinden Sie einfach Ihre Wallet oder E-Mail, zahlen Sie USDC/USDT ein und greifen Sie auf die besten Märkte der Welt zu.',
      ios: 'Für iOS herunterladen',
      android: 'Für Android herunterladen',
    },
    footer: {
      description: 'Der ultimative Aggregator für Hyperliquid und Polymarket. Handeln Sie intelligenter mit KI-gesteuerten Erkenntnissen und Copy-Trading.',
      product: 'Produkt',
      resources: 'Ressourcen',
      privacy: 'Datenschutz',
      terms: 'Nutzungsbedingungen',
      rights: 'OneDEX. Alle Rechte vorbehalten.',
      links: {
        markets: 'Märkte',
        signals: 'KI-Signale',
        copy: 'Copy-Trading',
        referral: 'Empfehlungsprogramm',
        docs: 'Dokumentation',
        api: 'API',
        community: 'Community',
        help: 'Hilfe-Center',
      },
    },
  },
  PT: {
    nav: {
      markets: 'Mercados',
      signals: 'Sinais IA',
      strategy: 'Estratégia',
      docs: 'Docs',
      login: 'Entrar',
      launch: 'Iniciar App',
      language: 'Idioma',
    },
    hero: {
      badge: 'A Super App para Traders',
      title_prefix: 'Tudo é um',
      title_highlight: 'Perp.',
      description: 'Política, Esportes, Notícias, Cripto, Ações, Ouro, RWA. Se tem um resultado, você pode operar long ou short. A primeira app móvel integrando Hyperliquid e Polymarket.',
      download: 'Baixar App',
      waitlist: 'Entrar na Lista',
      platform: 'iOS e Android',
      gas: 'Taxas de Gás Zero',
    },
    mobile: {
      balance: 'Saldo do Portfólio',
      today: 'Hoje',
      live_signals: 'SINAIS AO VIVO',
      alert: 'Alerta',
      order_filled: 'Ordem Preenchida',
    },
    terminal: {
      confidence: 'Confiança',
    },
    features: {
      title: 'A App de Tudo',
      subtitle: 'para quem arrisca.',
      description: 'OneDEX não é apenas um agregador. É a primeira plataforma onde cada resultado no mundo é um ativo negociável.',
      cards: {
        one_app: {
          title: 'Uma App, Mercados Infinitos',
          desc: 'Opere Cripto, Esportes, Política e eventos de Notícias de uma única interface móvel intuitiva.',
        },
        ai: {
          title: 'Alpha impulsionado por IA',
          desc: 'Nosso motor escaneia X (Twitter) para sentimento em tempo real sobre resultados de jogos, eleições e lançamentos de tokens.',
        },
        copy: {
          title: 'Copie os Vencedores',
          desc: 'Não sabe quem vai ganhar o Super Bowl? Copie os melhores traders do mercado de previsão com um toque.',
        },
        liquidity: {
          title: 'Liquidez Universal',
          desc: 'Seu colateral em USDC funciona para tudo. Vá long em BTC e short no Clima usando o mesmo saldo.',
        },
      },
    },
    ai: {
      badge: 'Impulsionado por Deep Learning',
      title: 'Inteligência de Mercado,',
      subtitle: 'Decodificada.',
      description: 'Pare de rolar. Comece a ganhar. Nosso motor de IA analisa milhares de tweets, artigos e eventos on-chain para entregar sinais em milissegundos.',
      list: [
        'Análise de Sentimento em tempo real',
        'Detecção de Notícias Falsas',
        'Pontuação de Confiança',
        'Link de Execução Instantânea',
      ],
      trade_now: 'Operar Agora',
      conf: 'Conf.',
    },
    copy: {
      title: 'Opere como um',
      subtitle: 'Profissional.',
      description: 'Copy trading com um clique. Espelhe automaticamente as posições dos melhores desempenhos na Hyperliquid e Polymarket.',
      roi: 'ROI 30d',
      risk: 'Risco',
      copiers: 'copiadores',
      copy_btn: 'Copiar',
    },
    cta: {
      badge: 'Sistema de Indicação de 2 Níveis',
      title: 'Comece a operar em',
      subtitle: 'Segundos.',
      description: 'Sem KYC complexo. Apenas conecte sua carteira ou email, deposite USDC/USDT e acesse os melhores mercados do mundo.',
      ios: 'Baixar para iOS',
      android: 'Baixar para Android',
    },
    footer: {
      description: 'O agregador definitivo para Hyperliquid e Polymarket. Opere de forma mais inteligente com insights de IA e copy trading.',
      product: 'Produto',
      resources: 'Recursos',
      privacy: 'Política de Privacidade',
      terms: 'Termos de Serviço',
      rights: 'OneDEX. Todos os direitos reservados.',
      links: {
        markets: 'Mercados',
        signals: 'Sinais IA',
        copy: 'Copy Trading',
        referral: 'Programa de Indicação',
        docs: 'Documentação',
        api: 'API',
        community: 'Comunidade',
        help: 'Central de Ajuda',
      },
    },
  },
  AR: {
    nav: {
      markets: 'الأسواق',
      signals: 'إشارات الذكاء الاصطناعي',
      strategy: 'إستراتيجية',
      docs: 'وثائق',
      login: 'تسجيل الدخول',
      launch: 'تشغيل التطبيق',
      language: 'لغة',
    },
    hero: {
      badge: 'تطبيق السوبر للمتداولين',
      title_prefix: 'كل شيء هو',
      title_highlight: 'Perp.',
      description: 'السياسة، الرياضة، الأخبار، العملات المشفرة، الأسهم، الذهب، الأصول الحقيقية. إذا كان لها نتيجة، يمكنك الشراء أو البيع. أول تطبيق جوال يدمج Hyperliquid و Polymarket.',
      download: 'تحميل التطبيق',
      waitlist: 'الانضمام إلى قائمة الانتظار',
      platform: 'iOS و Android',
      gas: 'رسوم غاز صفرية',
    },
    mobile: {
      balance: 'رصيد المحفظة',
      today: 'اليوم',
      live_signals: 'إشارات مباشرة',
      alert: 'تنبيه',
      order_filled: 'تم تنفيذ الطلب',
    },
    terminal: {
      confidence: 'ثقة',
    },
    features: {
      title: 'تطبيق كل شيء',
      subtitle: 'للمخاطرين.',
      description: 'OneDEX ليس مجرد مجمع. إنها أول منصة تكون فيها كل نتيجة في العالم أصلًا قابلاً للتداول.',
      cards: {
        one_app: {
          title: 'تطبيق واحد، أسواق لا حصر لها',
          desc: 'تداول العملات المشفرة، الرياضة، السياسة، وأحداث الأخبار من واجهة جوال بديهية واحدة.',
        },
        ai: {
          title: 'ألفا مدعوم بالذكاء الاصطناعي',
          desc: 'محركنا يمسح X (Twitter) للحصول على المشاعر في الوقت الفعلي حول نتائج المباريات، احتمالات الانتخابات، وإطلاق الرموز.',
        },
        copy: {
          title: 'انسخ الفائزين',
          desc: 'لا تعرف من سيفوز في Super Bowl؟ انسخ أفضل متداولي سوق التنبؤ بنقرة واحدة.',
        },
        liquidity: {
          title: 'سيولة عالمية',
          desc: 'ضمان USDC الخاص بك يعمل لكل شيء. اشترِ BTC وبع الطقس باستخدام نفس رصيد الهامش.',
        },
      },
    },
    ai: {
      badge: 'مدعوم بالتعلم العميق',
      title: 'ذكاء السوق،',
      subtitle: 'مفكوك التشفير.',
      description: 'توقف عن التمرير. ابدأ في الكسب. يحلل محرك الذكاء الاصطناعي لدينا آلاف التغريدات والمقالات الإخبارية والأحداث على السلسلة لتقديم إشارات قابلة للتنفيذ في أجزاء من الثانية.',
      list: [
        'تحليل المشاعر في الوقت الفعلي',
        'كشف الأخبار المزيفة',
        'تسجيل الثقة',
        'رابط التنفيذ الفوري',
      ],
      trade_now: 'تداول الآن',
      conf: 'ثقة',
    },
    copy: {
      title: 'تداول مثل',
      subtitle: 'محترف.',
      description: 'نسخ التداول بنقرة واحدة. عكس تلقائي لمراكز أفضل المؤدين على Hyperliquid و Polymarket.',
      roi: 'عائد 30 يومًا',
      risk: 'مخاطرة',
      copiers: 'ناسخون',
      copy_btn: 'نسخ',
    },
    cta: {
      badge: 'نظام إحالة من مستويين مباشر',
      title: 'ابدأ التداول في',
      subtitle: 'ثوانٍ.',
      description: 'لا يوجد KYC معقد. فقط قم بتوصيل محفظتك أو بريدك الإلكتروني، وأودع USDC/USDT، وادخل إلى أفضل الأسواق في العالم.',
      ios: 'تحميل لنظام iOS',
      android: 'تحميل لنظام Android',
    },
    footer: {
      description: 'المجمع النهائي لـ Hyperliquid و Polymarket. تداول بذكاء أكبر مع رؤى مدعومة بالذكاء الاصطناعي ونسخ التداول.',
      product: 'منتج',
      resources: 'موارد',
      privacy: 'سياسة الخصوصية',
      terms: 'شروط الخدمة',
      rights: 'OneDEX. جميع الحقوق محفوظة.',
      links: {
        markets: 'الأسواق',
        signals: 'إشارات الذكاء الاصطناعي',
        copy: 'نسخ التداول',
        referral: 'برنامج الإحالة',
        docs: 'وثائق',
        api: 'API',
        community: 'مجتمع',
        help: 'مركز المساعدة',
      },
    },
  },
  RU: {
    nav: {
      markets: 'Рынки',
      signals: 'AI Сигналы',
      strategy: 'Стратегия',
      docs: 'Документы',
      login: 'Войти',
      launch: 'Запустить',
      language: 'Язык',
    },
    hero: {
      badge: 'Супер-приложение для трейдеров',
      title_prefix: 'Все есть',
      title_highlight: 'Perp.',
      description: 'Политика, спорт, новости, крипта, акции, золото, RWA. Если есть исход, вы можете открыть лонг или шорт. Первое мобильное приложение, объединяющее Hyperliquid и Polymarket.',
      download: 'Скачать приложение',
      waitlist: 'В лист ожидания',
      platform: 'iOS и Android',
      gas: 'Нулевые комиссии за газ',
    },
    mobile: {
      balance: 'Баланс портфеля',
      today: 'Сегодня',
      live_signals: 'ЖИВЫЕ СИГНАЛЫ',
      alert: 'Оповещение',
      order_filled: 'Ордер исполнен',
    },
    terminal: {
      confidence: 'Уверенность',
    },
    features: {
      title: 'Приложение для всего',
      subtitle: 'для тех, кто рискует.',
      description: 'OneDEX — это не просто агрегатор. Это первая платформа, где любой исход в мире является торгуемым активом.',
      cards: {
        one_app: {
          title: 'Одно приложение, бесконечные рынки',
          desc: 'Торгуйте криптой, спортом, политикой и новостными событиями из одного интуитивно понятного мобильного интерфейса.',
        },
        ai: {
          title: 'Альфа на базе ИИ',
          desc: 'Наш движок сканирует X (Twitter) на предмет настроений в реальном времени по результатам матчей, шансам на выборах и запускам токенов.',
        },
        copy: {
          title: 'Копируйте победителей',
          desc: 'Не знаете, кто выиграет Супербоул? Копируйте лучших трейдеров рынка прогнозов одним нажатием.',
        },
        liquidity: {
          title: 'Универсальная ликвидность',
          desc: 'Ваше обеспечение в USDC работает для всего. Лонгуйте BTC и шортите погоду, используя один и тот же маржинальный баланс.',
        },
      },
    },
    ai: {
      badge: 'На базе глубокого обучения',
      title: 'Рыночный интеллект,',
      subtitle: 'расшифрованный.',
      description: 'Хватит скроллить. Начните зарабатывать. Наш ИИ-движок анализирует тысячи твитов, новостных статей и событий в блокчейне, чтобы выдавать действенные сигналы за миллисекунды.',
      list: [
        'Анализ настроений в реальном времени',
        'Обнаружение фейковых новостей',
        'Оценка уверенности',
        'Ссылка на мгновенное исполнение',
      ],
      trade_now: 'Торговать сейчас',
      conf: 'Увер.',
    },
    copy: {
      title: 'Торгуйте как',
      subtitle: 'Профи.',
      description: 'Копи-трейдинг в один клик. Автоматически копируйте позиции лучших исполнителей на Hyperliquid и Polymarket.',
      roi: 'ROI за 30д',
      risk: 'Риск',
      copiers: 'копировщиков',
      copy_btn: 'Копировать',
    },
    cta: {
      badge: '2-уровневая реферальная система',
      title: 'Начните торговать за',
      subtitle: 'секунды.',
      description: 'Без сложного KYC. Просто подключите кошелек или email, внесите USDC/USDT и получите доступ к лучшим рынкам мира.',
      ios: 'Скачать для iOS',
      android: 'Скачать для Android',
    },
    footer: {
      description: 'Окончательный агрегатор для Hyperliquid и Polymarket. Торгуйте умнее с инсайтами на базе ИИ и копи-трейдингом.',
      product: 'Продукт',
      resources: 'Ресурсы',
      privacy: 'Политика конфиденциальности',
      terms: 'Условия обслуживания',
      rights: 'OneDEX. Все права защищены.',
      links: {
        markets: 'Рынки',
        signals: 'AI Сигналы',
        copy: 'Копи-трейдинг',
        referral: 'Реферальная программа',
        docs: 'Документация',
        api: 'API',
        community: 'Сообщество',
        help: 'Центр помощи',
      },
    },
  },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations[Language];
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('EN');

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t: translations[language] }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
