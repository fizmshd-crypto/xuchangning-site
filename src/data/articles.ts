export const categories = {
  action: { zh: '行动与效率', en: 'Action & productivity' },
  growth: { zh: '跨界与成长', en: 'Career change & growth' },
  ai: { zh: 'AI 与工作流', en: 'AI & workflows' },
}

export type Category = keyof typeof categories

export const articles = [
  {
    date: '2025.02.26',
    href: 'https://mp.weixin.qq.com/s/b1-5RxG5m2kgX6jwXJQSyg',
    category: 'growth',
    zh: {
      title: '22岁，从找不到工作到上班第三天，明白了4个人生关键道理！！！',
      summary: '从传统工科跨行求职到试岗前三天的真实复盘，记录跨界起步最容易踩的坑与心得。'
    },
    en: {
      title: 'At 22, four lessons from my job search and my first three days at work',
      summary: 'What I learned in my trial period after switching from engineering to content, and the traps I wish I’d seen sooner.'
    }
  },
  {
    date: '2025.01.27',
    href: 'https://mp.weixin.qq.com/s/sjMaxGfMyUYpb3zM1deglA',
    category: 'action',
    zh: {
      title: '半年就逆袭的人，90%都改掉了这2个“好习惯”',
      summary: '复盘自己日更 240 天后突然断更的经历，拆解“自律陷阱”，探讨可持续的长期行动节奏。'
    },
    en: {
      title: '90% of people who turn things around in six months drop these two “good” habits',
      summary: 'After 240 days of daily posts, I stopped. Here’s how I got caught up in discipline and found a pace I could sustain.'
    }
  },
  {
    date: '2025.01.15',
    href: 'https://mp.weixin.qq.com/s/ClvAjXg4Yq5k3UxcXtVvGQ',
    category: 'action',
    zh: {
      title: '没人敢惹的行动达人，都有这2个好习惯！',
      summary: '从跳出“计数器陷阱”聊起，拆解对抗拖延、降低行动心理阻力的两个具体方法。'
    },
    en: {
      title: 'Two habits of people who always follow through',
      summary: 'How I stopped counting streaks and found two practical ways to make starting easier.'
    }
  },
  {
    date: '2025.01.10',
    href: 'https://mp.weixin.qq.com/s/fXPIuKfmffwwWr1CZ_Xa_A',
    category: 'growth',
    zh: {
      title: '随口说出的两个字，很可能会让你损失百万！',
      summary: '结合学拍摄与做自媒体的切身经历，反思为什么别用“随便玩玩”掩盖投入却无成长的停滞。'
    },
    en: {
      title: 'Two casual words that could cost you a million',
      summary: 'Learning to film and publish taught me how saying “just playing” can disguise a lack of progress.'
    }
  }
] as const
