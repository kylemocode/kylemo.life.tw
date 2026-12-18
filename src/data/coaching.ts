// 職涯諮詢頁的內容（從 Notion 搬過來）。中英各一份，改文字就改這裡。
import type { Lang } from './i18n'

type Service = { icon: string; title: string; lead?: string; body: string[] }

export type CoachingContent = {
  title: string
  seo: string
  intro: string[]
  careerTitle: string
  careerHead: [string, string, string]
  career: [string, string, string][]
  philosophyTitle: string
  philosophy: string[]
  quote: string
  servicesTitle: string
  audience: string
  services: Service[]
  pricingTitle: string
  pricing: { name: string; price: string; unit: string; note?: string }[]
  payNote: string
  bookingTitle: string
  bookingNote: string
  cta: string
  booking: { text: string; link?: string }[] // link 是文字裡要變成連結的那段
}

export const FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSftqA3UgfYIKgz8aAAufHDLYxqVt6ePG710yKJ6-lZg2RPMNQ/viewform'

const zh: CoachingContent = {
  title: '職涯諮詢',
  seo: 'Kyle Mo（老莫）的軟體職涯諮詢：Coffee Chat、模擬面試、三個月長期一對一職涯與生涯陪跑。',
  intro: [
    '目前在外商擔任軟體工程師，主要專注在 Web 開發領域，職位是 Fullstack Developer，但真的要說應該是 FE 70%、BE 與其他軟體技能 30%。同時也是自媒體創作者，以及產品人訂閱制社群的社群經理。',
  ],
  careerTitle: '職涯歷程',
  careerHead: ['時間', '職稱', '公司'],
  career: [
    ['2026.01 - 現在', '社群經理', '產品人訂閱制社群'],
    ['2023.10 - 現在', 'Sr. Software Engineer', 'Netskope（2025 年 9 月於 Nasdaq 上市）'],
    ['2022.10 - 現在', 'Content Creator', '@kylemo.life.tw'],
    ['2022.03 - 2023.07', 'Sr. Software Engineer', 'LINE Taiwan'],
    ['2021.04 - 2022.03', 'Web Developer', 'OneDegree'],
    ['2020.07 - 2020.12', 'Web Frontend Developer Intern', 'Dcard'],
    ['2019.08 - 2020.06', 'Web Developer Intern', 'VeryBuy'],
  ],
  philosophyTitle: '我怎麼看這件事',
  philosophy: [
    '我得誠實說，讓我感到滿足與充滿成就感的，大多不是工作上的成就與身份。我不想跟我的工作綁定在一起，例如談到 Kyle，我不希望被定義成「那個在美國上市外商公司上班的軟體工程師」，或是「那個軟體工程師 IG 自媒體」。',
    '（題外話，時間維度拉長一點，我甚至不希望被定型成工程師，我有個 35 歲之後就不當工程師的夢想，至於之後要做什麼，我想我會找到答案的。）',
    '我做過很多自己覺得很有意義的事：出書、Podcast、舉辦社群、職涯諮詢、廣告代言、開設課程⋯⋯有些事仍在持續，有些早就半途而廢，但那不是重點。正因為有這些經歷，全部合在一起，才是現在的我。',
    '經驗無法被複製，但想法跟精神可以被傳承。希望讀到這裡仍想跟我對談的你，是覺得我在某方面的想法或經驗啟發了你，能給你一點勇氣，去探索屬於你自己的答案。我們不必被某種身份定義，更不需要循著別人設好的路前進。',
  ],
  quote: '人生本來就該是一場實驗或體驗，而你「可以」也「一定」要成為自己故事的創作者。',
  servicesTitle: '我提供的服務',
  audience: '建議對象：軟體工程師、正在轉職工程師的路上，或是對社群經營、舉辦活動有興趣的你',
  services: [
    {
      icon: '💡',
      title: '職涯諮詢 / Coffee Chat',
      lead: '無論是轉職規劃、職涯焦慮，或只是想聽聽不同的觀點，這是一個輕鬆、沒有壓力的對談機會。',
      body: ['如果你正在思考職涯下一步該往哪走，想找人對焦方向、釐清想法，歡迎跟我聊聊！'],
    },
    {
      icon: '🧑‍🤝‍🧑',
      title: '長期一對一職涯 & 生涯陪跑',
      lead: '時長 3 個月，共 6 次，每次線上視訊對話一小時，三個月內可隨時用訊息聯繫討論。',
      body: [
        '針對不滿足於現況、想要改變卻不知如何做起、想法很多難以梳理，對於下一步充滿未知與迷惘的你。',
        '教練式對話：自我覺察、釐清階段目標、聚焦成長方向、創建行動與實質改變。',
      ],
    },
    {
      icon: '💈',
      title: '模擬面試',
      lead: '模擬真實面試情境，幫助你提升表達力、自信與臨場反應（中英文皆可）。',
      body: ['無論是履歷優化、技術問答，還是 Behavioral Interview，我會給你具體回饋與改進建議，讓你離理想 Offer 更近一步。'],
    },
  ],
  pricingTitle: '服務收費方式',
  pricing: [
    { name: '職涯諮詢、Coffee Chat、模擬面試', price: 'NTD$ 1,500', unit: '/ 1 hr' },
    {
      name: '長期一對一職涯 & 生涯陪跑',
      price: 'NTD$ 8,000',
      unit: '/ 3 個月',
      note: '6 次對談，加上無限次訊息溝通',
    },
  ],
  payNote: '服務結束後請私訊老莫，我會提供匯款資訊，轉帳後通知末 5 碼即可。',
  bookingTitle: '預約流程',
  bookingNote: '適用於單次諮詢，長期陪跑請直接私訊。',
  cta: '填寫預約表單 →',
  booking: [
    { text: '填寫職涯服務表單，預約時間並提供相關資訊', link: '職涯服務表單' },
    { text: '透過 IG 或 Email 私訊我，我們會確認預約是否成功，或是需要更換時間' },
    { text: '在預約時段進行 Google Meet 線上會議' },
    { text: '服務結束後再匯款即可' },
  ],
}

const en: CoachingContent = {
  title: 'Career Coaching',
  seo: "Kyle Mo's software career coaching: coffee chats, mock interviews, and a 3-month one-on-one career and life coaching program.",
  intro: [
    "I'm a software engineer at a multinational company, working mostly on the web. My title is Fullstack Developer, but honestly it's about 70% frontend and 30% backend and other software skills. I'm also a content creator and the community manager of a product people subscription community.",
  ],
  careerTitle: 'Career timeline',
  careerHead: ['Time', 'Title', 'Company'],
  career: [
    ['2026.01 - Present', 'Community Manager', 'Product people subscription community'],
    ['2023.10 - Present', 'Sr. Software Engineer', 'Netskope (IPO in September 2025 on the Nasdaq)'],
    ['2022.10 - Present', 'Content Creator', '@kylemo.life.tw'],
    ['2022.03 - 2023.07', 'Sr. Software Engineer', 'LINE Taiwan'],
    ['2021.04 - 2022.03', 'Web Developer', 'OneDegree'],
    ['2020.07 - 2020.12', 'Web Frontend Developer Intern', 'Dcard'],
    ['2019.08 - 2020.06', 'Web Developer Intern', 'VeryBuy'],
  ],
  philosophyTitle: 'How I see it',
  philosophy: [
    "To be honest, what makes me feel fulfilled is mostly not my work achievements or titles. I don't want to be tied to my job. When people talk about Kyle, I don't want to be defined as \"the software engineer at a US-listed company\" or \"that engineer with an Instagram page\".",
    "(Zooming out further, I don't even want to be typecast as an engineer. I have a dream of no longer being one after 35. As for what comes next, I think I'll find the answer.)",
    "I've done many things I find meaningful: publishing a book, a podcast, running communities, career coaching, brand endorsements, teaching courses... Some are ongoing and some were dropped halfway, but that's not the point. Put together, they are who I am now.",
    "Experience can't be copied, but ideas and spirit can be passed on. If you've read this far and still want to talk, I hope something in my thinking or experience inspired you and gave you a bit of courage to look for your own answers. We don't have to be defined by an identity, or follow a path someone else laid out.",
  ],
  quote: 'Life is meant to be an experiment or an experience, and you can, and must, be the author of your own story.',
  servicesTitle: 'What I offer',
  audience: 'Best for: software engineers, people on the road to becoming one, and anyone interested in community building or hosting events',
  services: [
    {
      icon: '💡',
      title: 'Career chat / Coffee chat',
      lead: 'Job-change planning, career anxiety, or just wanting another point of view. A relaxed, no-pressure conversation.',
      body: ["If you're thinking about your next career step and want someone to help you find direction, let's talk!"],
    },
    {
      icon: '🧑‍🤝‍🧑',
      title: 'Long-term one-on-one career & life coaching',
      lead: '3 months, 6 sessions of one hour each over video call, with messaging available any time in between.',
      body: [
        "For you if you're unsatisfied with where you are, want change but don't know where to start, have many thoughts that are hard to sort out, and feel lost about the next step.",
        'Coaching-style conversations: self-awareness, clarifying goals for each stage, focusing on growth, and creating action and real change.',
      ],
    },
    {
      icon: '💈',
      title: 'Mock interview',
      lead: 'A realistic interview setting to build your communication, confidence and thinking on your feet (English or Chinese).',
      body: ["Resume polish, technical Q&A or behavioral interviews: I'll give you concrete feedback and improvements to bring you closer to your ideal offer."],
    },
  ],
  pricingTitle: 'Pricing',
  pricing: [
    { name: 'Career chat, coffee chat, mock interview', price: 'NTD$ 1,500', unit: '/ 1 hr' },
    {
      name: 'Long-term one-on-one career & life coaching',
      price: 'NTD$ 8,000',
      unit: '/ 3 months',
      note: '6 sessions plus unlimited messaging',
    },
  ],
  payNote: "Pay after the session. Message me and I'll send the transfer details; just tell me the last 5 digits once you've transferred.",
  bookingTitle: 'How to book',
  bookingNote: 'For single sessions. For the long-term program, message me directly.',
  cta: 'Open the booking form →',
  booking: [
    { text: 'Fill in the career service form to pick a time and share some background', link: 'career service form' },
    { text: "Message me on IG or by email, and we'll confirm the booking or adjust the time" },
    { text: 'Meet online on Google Meet at the scheduled time' },
    { text: 'Pay after the session' },
  ],
}

export const coaching: Record<Lang, CoachingContent> = { zh, en }
