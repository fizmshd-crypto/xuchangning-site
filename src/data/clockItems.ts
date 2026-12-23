import type { Lang } from './site'

type Text = Record<Lang, string>
type ClockItem = {
  hour: number
  images: string[]
  title: Text
  quote: Text
  caption: string
  badgeTag?: Text
  actionType: 'scroll' | 'modal' | 'link' | 'none'
  target: string
}

export const clockItems: ClockItem[] = [
  { hour: 12, images: ['/assets/clock/12-book-base.png', '/assets/clock/12-book-popup.png'],
    caption: 'EXPERIENCE / WORK', title: { zh: '工作经历', en: 'Experience' },
    quote: { zh: '把每一段实战写成下一页。', en: 'Each project adds a page.' },
    badgeTag: { zh: '经历', en: 'Work' }, actionType: 'scroll', target: '#experience' },
  { hour: 1, images: ['/assets/clock/01-pen.png'],
    caption: 'WRITE / ESSAY', title: { zh: '深度写作', en: 'Deep writing' },
    quote: { zh: '把复杂思考写成耐读的长文。', en: 'Make complex ideas a good read.' },
    actionType: 'none', target: '' },
  { hour: 2, images: ['/assets/clock/02-cassette.png'],
    caption: 'AUDIO / NOTE', title: { zh: '内容增长', en: 'Growth' },
    quote: { zh: '从一次播放，听见真实需求。', en: 'Listen for the need behind a view.' },
    actionType: 'none', target: '' },
  { hour: 3, images: ['/assets/clock/03-film-reel.png'],
    caption: 'MEDIA / VIDEO', title: { zh: '自媒体', en: 'Media' },
    quote: { zh: '用公开表达沉淀思考。', en: 'Think things through in public.' },
    badgeTag: { zh: '自媒体', en: 'Media' }, actionType: 'scroll', target: '#media' },
  { hour: 4, images: ['/assets/clock/04-paperclip.png'],
    caption: 'DETAIL / CRAFT', title: { zh: '账号操盘', en: 'Account ops' },
    quote: { zh: '一套排期，串联 13 个账号。', en: 'One schedule for 13 accounts.' },
    actionType: 'none', target: '' },
  { hour: 5, images: ['/assets/clock/05-keycap.png'],
    caption: 'AI / WORKFLOW', title: { zh: 'AI 工作流', en: 'AI workflow' },
    quote: { zh: '把重复交给工具，把判断留给人。', en: 'Automate repetition. Keep judgment human.' },
    actionType: 'none', target: '' },
  { hour: 6, images: ['/assets/clock/06-type-block.png'],
    caption: 'MIND / WAY', title: { zh: '关于我', en: 'About' },
    quote: { zh: '学道学做人，修道修本心。', en: 'Learn to live well. Stay true to your heart.' },
    badgeTag: { zh: '关于我', en: 'About' }, actionType: 'scroll', target: '#about' },
  { hour: 7, images: ['/assets/clock/07-headphones.png'],
    caption: 'LISTEN / INSIGHT', title: { zh: '选题洞察', en: 'Topics' },
    quote: { zh: '先听懂问题，再写第一句。', en: 'Listen before writing the first line.' },
    actionType: 'none', target: '' },
  { hour: 8, images: ['/assets/clock/08-paper-plane.png'],
    caption: 'GROWTH / REACH', title: { zh: '爆款种草', en: 'Reach' },
    quote: { zh: '一篇跨年攻略，20 万次浏览。', en: 'One New Year guide, 200K views.' },
    actionType: 'none', target: '' },
  { hour: 9, images: ['/assets/clock/09-sheep-stamp.png'],
    caption: 'CONNECT / HI', title: { zh: '联系合作', en: 'Contact' },
    quote: { zh: '好合作，从一次交流开始。', en: 'Good work starts with a conversation.' },
    badgeTag: { zh: '联系', en: 'Contact' }, actionType: 'scroll', target: '#contact' },
  { hour: 10, images: ['/assets/clock/10-microphone.png'],
    caption: 'VOICE / TALK', title: { zh: '内容编导', en: 'Directing' },
    quote: { zh: '让镜头前的人说自己的话。', en: 'Give the host room to speak naturally.' },
    actionType: 'none', target: '' },
  { hour: 11, images: ['/assets/clock/11-silver-key.png'],
    caption: 'UNLOCK / IDEA', title: { zh: '矩阵变现', en: 'Sales' },
    quote: { zh: '从内容到成交，单月最高 60 万。', en: 'From content to ¥600K in one month.' },
    actionType: 'none', target: '' },
]
