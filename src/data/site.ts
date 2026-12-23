export type Lang = 'zh' | 'en'
export const languages = { zh: '中', en: 'EN' }
export const copyright = '© 2026'
export const motto = '学道学做人 · 修道修本心'
export const email = 'hello@xuchangning.com'
export const wechat = 'mjk030403'
export const xhs = 'https://xhslink.com/o/1KbqGvozqnS'
export const avatar = '/assets/avatar/wechat-avatar.jpg'
export const qr = { src: '/images/contact/wechat-qr.webp', zh: '微信二维码', en: 'WeChat QR code' }
export const cover = {
  src: '/images/media/xhs-viral-cover.webp',
  zh: '03年 21岁 看完我后你就不焦虑了',
  en: 'Born in 2003, now 21. My story might ease your worries.',
}

export const navigation = [
  { id: 'experience', zh: '经历与作品', en: 'Experience' },
  { id: 'media', zh: '自媒体', en: 'Media' },
  { id: 'about', zh: '关于我', en: 'About' },
]

export const platforms = [
  { zh: '微信公众号', en: 'WeChat', href: '/articles', status: 'active' },
  { zh: '小红书', en: 'RedNote', href: xhs, status: 'active' },
  { zh: '抖音', en: 'Douyin', href: 'https://v.douyin.com/rdiuoALDLFw/', status: 'planned' },
  { zh: 'X', en: 'X', href: 'https://x.com/LeopoldJamFitz', status: 'soon' },
  { zh: 'YouTube', en: 'YouTube', href: 'https://youtube.com/@mshdfiz-fr6su?si=TYZZmH2npZOr7Fqa', status: 'soon' },
] as const
export const videoPlatforms: (typeof platforms[number])[] = []

export const copy = {
  zh: {
    name: '许长宁', drag: '拖拽或滚轮旋转展墙', prevJob: '上一段', nextJob: '下一段',
    practice: '账号操盘、深度写作与 AI 自媒体实战记录。',
    mediaLine: '用公开表达沉淀思考，把真实经验做成可复用的内容作品。',
    wechatTab: '公众号', wechatTitle: '微信公众号',
    updates: '持续更新中', down: '向下滚动 · 关于我', top: '返回顶部', open: '杭州 / 开放合作',
    role: '身份', field: '内容增长 · AI 自媒体', belief: '理念', principle: '修道修本心',
    copyEmail: '复制邮箱', emailFailed: '请选中邮箱复制', message: '微信联系',
    bento: [['内容与增长', '把选题、流量与私域变现连起来。'], ['AI 工作流', '把重复劳动交给工具，把判断留给人。'], ['长期表达', '在日更中练习观察，在长文中复盘。']], menu: '导航菜单', contact: '联系合作', back: '返回首页',
    subtitle: '用内容驱动增长，用作品记录路径。', view: '查看经历',
    media: '个人自媒体', scroll: '向下滚动，或点击表盘探索', space: '个人空间 · 持续记录',
    experience: '工作经历', expand: '展开实战复盘', work: '做了什么内容', results: '做出什么成绩',
    previous: '上一个案例', next: '下一个案例', prevImage: '上一张', nextImage: '下一张',
    zoom: '放大查看', close: '关闭',
    note: '注：早期多条爆款原视频因原公司账号调整已隐藏，此处保留主账号主页记录。',
    library: '精选文章库', seeAll: '查看全部精选文章', all: '全部', read: '阅读原文',
    focus: '围绕「AI + 个人 IP」持续实践与记录，呈现一个在行动中无限进步、持续成长的真实样本。',
    metrics: '第 5 篇笔记跑出自然爆款 · 点赞 964 · 收藏 246 · 评论 317', profile: '个人定位',
    details: '详细看看', coming: '筹备中 · 敬请期待', douyin: '前往抖音主页',
    about: '关于许长宁', abilities: '我在做什么', journey: '我的路径',
    strengths: [
      ['多赛道 0-1 内容操盘', '跨越财税、文创、跨境旅游、本地生活与婚恋赛道，既能单号深耕高客单转化，也能统筹十余账号的矩阵 SOP。'],
      ['AI 辅助内容工作流', '将 AI 深度融入选题挖掘、脚本初稿与排期复盘，把高频交付变成可复制的系统效率。'],
      ['风控与商业闭环意识', '关注流量背后的真实留资与成交，懂得用合规框架与痛点翻译让内容既能跑量、也能变现。'],
    ],
    story: [
      '从传统机械类工科跨行进入内容与运营世界，最初靠着把陌生专业知识“说人话”敲开大门，也在一人管十几个号的混乱里磨出自己的方法论。',
      '工作之外，我一直保持日更写作与持续研究 AI，目前正把重心放在「AI + 个人 IP」与个人成长记录上。我不喜欢空想定位，更相信在做中学、在公开表达里慢慢长出清晰的样子。',
    ],
    quote: motto, offers: '可交流与合作方向', socials: '社媒主页直达', direct: '直接联系',
    opportunities: [
      '短视频 / 小红书内容操盘与增长合作',
      '新媒体运营、内容编导相关全职或顾问机会',
      '「AI + 个人 IP」工作流与自媒体同行交流',
    ],
    active: '持续更新', planned: '筹备中', soon: '即将上线', wechat: '微信',
    copy: '复制微信号', copied: '已复制 ✓', failed: '请长按或选中微信号复制', emailNote: '点击即可发送合作邮件',
  },
  en: {
    name: 'Xu Changning', drag: 'Drag or scroll to rotate', prevJob: 'Previous', nextJob: 'Next',
    practice: 'Account operations, long-form writing, and AI creator practice.',
    mediaLine: 'Writing in public helps me turn hands-on experience into work others can use.',
    wechatTab: 'WeChat', wechatTitle: 'WeChat Official',
    updates: 'Ongoing', down: 'Scroll to About', top: 'Back to top', open: 'Hangzhou / Available',
    role: 'Role', field: 'Content growth · AI creator', belief: 'Belief', principle: 'Stay true to your heart',
    copyEmail: 'Copy email', emailFailed: 'Select email to copy', message: 'WeChat',
    bento: [['Content & growth', 'From topic selection to reach and sales.'], ['AI workflows', 'Tools handle repetition. People make the calls.'], ['Writing in public', 'Daily notes for observation, essays for reflection.']], menu: 'Navigation', contact: 'Contact', back: 'Back home',
    subtitle: 'Driving growth through content, documenting the path through work.', view: 'View Experience',
    media: 'Personal Media', scroll: 'Scroll or tap the dial to explore', space: 'Personal space · Ongoing notes',
    experience: 'Experience', expand: 'View case study', work: 'What I did', results: 'Results',
    previous: 'Previous case', next: 'Next case', prevImage: 'Previous image', nextImage: 'Next image',
    zoom: 'Enlarge image', close: 'Close',
    note: 'The company has hidden several early videos following account changes. This screenshot documents the main profile.',
    library: 'Selected Articles', seeAll: 'View all selected articles', all: 'All', read: 'Read original',
    focus: 'I document how I use AI to build a personal brand and what I learn from trying, publishing and improving in public.',
    metrics: 'My fifth post took off organically · 964 likes · 246 saves · 317 comments', profile: 'What I share',
    details: 'Take a closer look', coming: 'In preparation · Stay tuned', douyin: 'Visit Douyin',
    about: 'About Xu Changning', abilities: 'What I do', journey: 'My path',
    strengths: [
      ['Launching and growing accounts', 'I’ve worked in tax, culture, travel, local services and matchmaking, from selling high-value services on one account to coordinating more than a dozen.'],
      ['AI-assisted production', 'I use AI to find topics, draft scripts and review publishing schedules so I can produce consistently at scale.'],
      ['Compliance and sales', 'I track inquiries and sales beyond the view count. I work within platform rules and explain technical ideas in terms customers care about.'],
    ],
    story: [
      'I moved from mechanical engineering into content by learning to explain unfamiliar subjects in plain language. Managing a dozen accounts at once taught me how to organize the work.',
      'Outside work, I write daily and explore AI. I’m now focused on using AI to build a personal brand and documenting my growth. I learn by doing, and sharing the process helps me understand where I want to go.',
    ],
    quote: 'Learn to live well. Stay true to your heart.',
    offers: 'Ways to work together', socials: 'Social profiles', direct: 'Get in touch',
    opportunities: [
      'Short video and RedNote strategy and growth',
      'Full-time or advisory roles in social media and video production',
      'Trading notes on AI, personal branding and independent publishing',
    ],
    active: 'Active', planned: 'In preparation', soon: 'Coming soon', wechat: 'WeChat',
    copy: 'Copy WeChat ID', copied: 'Copied ✓', failed: 'Select the ID to copy it manually', emailNote: 'Click to send a message',
  },
}
