const navLinks = [
  { href: "#services", label: "服务" },
  { href: "#process", label: "流程" },
  { href: "#reviews", label: "口碑" },
  { href: "#booking", label: "预约" },
];

const stats = [
  { value: "1宠1巾", label: "洗护用具分区消毒" },
  { value: "45分钟", label: "基础护理最快完成" },
  { value: "晚8点", label: "工作日可预约到店" },
];

const services = [
  {
    title: "基础香浴",
    description: "温和清洁、吹干梳理、耳眼清洁、脚底毛和指甲修整，适合每月日常护理。",
    price: "¥98起",
    duration: "45-70分钟",
    iconTone: "",
    icon: (
      <>
        <path d="M12 3c2.3 2.1 4 5 4 8a4 4 0 0 1-8 0c0-3 1.7-5.9 4-8Z" />
        <path d="M5 14c2 4 5 6 7 6s5-2 7-6" />
      </>
    ),
  },
  {
    title: "造型精修",
    description: "按犬猫体型、毛量和主人偏好做轮廓修剪，包含洗护和局部精细收尾。",
    price: "¥168起",
    duration: "90-150分钟",
    iconTone: "coral",
    icon: (
      <>
        <path d="M4 20h16" />
        <path d="M6 20V9a6 6 0 0 1 12 0v11" />
        <path d="M9 12h6" />
        <path d="M9 16h6" />
      </>
    ),
  },
  {
    title: "皮毛SPA",
    description: "深层梳理、除浮毛、低敏护理和轻柔按摩，适合换毛季、毛发干燥或异味明显的宠物。",
    price: "¥138起",
    duration: "60-100分钟",
    iconTone: "leaf",
    icon: (
      <>
        <path d="M20 4c-7.5.7-12 4.7-12 10.5 0 2.8 2.2 5 5 5 5.8 0 9.8-4.5 10.5-12" />
        <path d="M4 20c2-5.5 6-9.5 12-12" />
      </>
    ),
  },
];

const processSteps = [
  {
    title: "到店评估",
    description: "记录皮肤、毛结、耳道和指甲状态，确认禁忌和主人偏好。",
  },
  {
    title: "分区洗护",
    description: "独立浴台清洁，按毛质选择洗剂，敏感宠物降低水流和风力刺激。",
  },
  {
    title: "护理交付",
    description: "完成照片、护理记录和下次建议，必要时标注需观察的小问题。",
  },
];

const promises = [
  "可提前备注胆小、老年、幼宠或皮肤敏感情况",
  "接送笼、毛巾、梳具按区域独立清洁消毒",
  "护理后提供照片和下次养护建议",
];

const reviews = [
  {
    title: "“修剪很自然”",
    body: "我家比熊以前洗澡很紧张，这次美容师全程慢慢来，造型也没有剪得夸张。",
    author: "米粒主人",
  },
  {
    title: "“猫咪没有应激”",
    body: "会先沟通猫的性格，吹风声音也控制得很好，回家后状态很放松。",
    author: "小满主人",
  },
  {
    title: "“护理记录很细”",
    body: "耳朵、皮肤、脚垫都会拍照说明，比只发一张洗完照片安心很多。",
    author: "团团主人",
  },
  {
    title: "“味道清爽不刺鼻”",
    body: "洗完不是很浓的香精味，毛摸起来蓬松干净，家里老人也觉得舒服。",
    author: "豆包主人",
  },
  {
    title: "“老年犬也照顾得很稳”",
    body: "会提前确认关节和心脏情况，中间还发了休息照片，整个过程很安心。",
    author: "阿福主人",
  },
  {
    title: "“会认真处理毛结”",
    body: "没有为了省事直接剃短，而是先说明哪些能梳开，最后造型保留得很好。",
    author: "奶盖主人",
  },
  {
    title: "“预约沟通很顺”",
    body: "到店前就确认了体型和服务时间，接回时也把下次护理重点讲清楚了。",
    author: "可乐主人",
  },
  {
    title: "“环境干净透明”",
    body: "能看到工具分区和消毒记录，第一次带猫来洗也没有那么担心。",
    author: "花卷主人",
  },
];

const reviewLoop = [...reviews, ...reviews];

const petOptions = ["小型犬", "中大型犬", "猫咪", "其他宠物"];
const serviceOptions = ["基础香浴", "造型精修", "皮毛SPA", "先咨询后决定"];

function BrandMark() {
  return (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8.5 13.5c-1.7 0-3 1.3-3 3 0 2.1 2.6 3.2 6.5 3.2s6.5-1.1 6.5-3.2c0-1.7-1.3-3-3-3-1.1 0-2 .6-2.7 1.4-.4.5-1.2.5-1.6 0-.7-.8-1.6-1.4-2.7-1.4Z" />
      <path d="M6.7 10.2c1 0 1.8-1 1.8-2.2S7.7 5.8 6.7 5.8 4.9 6.8 4.9 8s.8 2.2 1.8 2.2Z" />
      <path d="M17.3 10.2c1 0 1.8-1 1.8-2.2s-.8-2.2-1.8-2.2-1.8 1-1.8 2.2.8 2.2 1.8 2.2Z" />
      <path d="M11.9 8.4c1.1 0 2-1.1 2-2.5s-.9-2.5-2-2.5-2 1.1-2 2.5.9 2.5 2 2.5Z" />
    </svg>
  );
}

function Icon({ children }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}

function SiteHeader() {
  return (
    <header className="site-header" aria-label="顶部导航">
      <nav className="nav">
        <a className="brand" href="#top" aria-label="绒光宠物洗护首页">
          <span className="brand-mark" aria-hidden="true">
            <BrandMark />
          </span>
          <span className="brand-name">绒光宠物洗护</span>
        </a>
        <div className="nav-links" aria-label="页面导航">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" aria-label="绒光宠物洗护首页">
      <div className="hero-content">
        <div className="hero-copy">
          <p className="eyebrow">猫狗洗护 · 造型修剪 · 皮毛护理</p>
          <h1>绒光宠物洗护</h1>
          <p>把每一次洗澡做成安稳的小仪式。独立洗护间、低刺激用品、透明护理记录，让毛孩子干净，也让主人放心。</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#booking">
              <Icon>
                <rect x="3" y="4" width="18" height="18" rx="2" />
                <path d="M16 2v4M8 2v4M3 10h18" />
              </Icon>
              立即预约
            </a>
            <a className="btn btn-secondary" href="tel:400-886-0920">
              <Icon>
                <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.6a2 2 0 0 1-.5 2.1L8 9.6a16 16 0 0 0 6.4 6.4l1.2-1.2a2 2 0 0 1 2.1-.5c.8.3 1.7.5 2.6.6a2 2 0 0 1 1.7 2Z" />
              </Icon>
              电话咨询
            </a>
          </div>
          <div className="hero-stats" aria-label="店铺亮点">
            {stats.map((stat) => (
              <div className="stat" key={stat.value}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" aria-labelledby="services-title">
      <div className="section-inner">
        <div className="section-head">
          <p className="section-kicker">服务套餐</p>
          <h2 id="services-title">按宠物状态选择护理，不推无关项目</h2>
          <p>从日常清洁到换季养护，每个套餐都包含基础健康观察和护理记录，完成后同步给主人。</p>
        </div>
        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card" key={service.title}>
              <div className={["service-icon", service.iconTone].filter(Boolean).join(" ")} aria-hidden="true">
                <Icon>{service.icon}</Icon>
              </div>
              <div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
              <div className="service-meta">
                <span className="price">{service.price}</span>
                <span className="duration">{service.duration}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function CheckIcon() {
  return (
    <span className="check" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none">
        <path d="m5 12 4 4L19 6" />
      </svg>
    </span>
  );
}

function Process() {
  return (
    <section id="process" className="care-band" aria-labelledby="process-title">
      <div className="section-inner process">
        <div>
          <div className="section-head">
            <p className="section-kicker">护理流程</p>
            <h2 id="process-title">从进店到回家，每一步都看得见</h2>
            <p>我们把洗护拆成清楚的节点，减少宠物紧张，也方便主人了解真实护理情况。</p>
          </div>
          <div className="process-list">
            {processSteps.map((step) => (
              <article className="process-item" key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
        <aside className="promise-panel" aria-label="安心承诺">
          <h2>不赶时间，不混用工具，不强迫护理。</h2>
          <p>如果宠物明显应激，我们会暂停、安抚并和主人沟通；洗护体验比速度更重要。</p>
          <ul className="promise-list">
            {promises.map((promise) => (
              <li key={promise}>
                <CheckIcon />
                <span>{promise}</span>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}

function Reviews() {
  return (
    <section id="reviews" aria-labelledby="reviews-title">
      <div className="section-inner">
        <div className="section-head">
          <p className="section-kicker">顾客反馈</p>
          <h2 id="reviews-title">让宠物愿意再来的洗护店</h2>
          <p>温柔、透明、干净，是我们最常收到的评价。</p>
        </div>
        <div className="reviews-carousel" aria-label="顾客评价轮播">
          <div className="reviews-track">
            {reviewLoop.map((review, index) => (
              <article className="review" key={`${review.author}-${index}`}>
                <div className="stars" aria-label="五星评价">★★★★★</div>
                <h3>{review.title}</h3>
                <p>{review.body}</p>
                <small>{review.author}</small>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function StoreMap() {
  return (
    <div className="store-map">
      <img
        src="/cartoon-store-map.png"
        alt="卡通风格门店位置小地图，标出绒光宠物洗护位于上海市宜川路街道陕西北路1620号附近。"
      />
    </div>
  );
}

function Booking() {
  return (
    <section id="booking" className="contact" aria-labelledby="booking-title">
      <div className="section-inner contact-layout">
        <div className="contact-info">
          <p className="section-kicker">预约到店</p>
          <h2 id="booking-title">今天就给毛孩子排一次舒服的洗护</h2>
          <p>提交后店员会在营业时间内确认宠物体型、毛况和可预约时段。</p>
          <dl>
            <div>
              <dt>营业时间</dt>
              <dd>周一至周日 10:00-20:00</dd>
            </div>
            <div>
              <dt>门店地址</dt>
              <dd>上海市宜川路街道陕西北路1620号</dd>
            </div>
            <div>
              <dt>咨询电话</dt>
              <dd><a href="tel:400-886-0920">400-886-0920</a></dd>
            </div>
          </dl>
          <StoreMap />
        </div>
        <div className="contact-box">
          <form className="booking-form">
            <div className="field">
              <label htmlFor="name">主人姓名</label>
              <input id="name" name="name" type="text" autoComplete="name" placeholder="例如：林女士" />
            </div>
            <div className="field">
              <label htmlFor="phone">联系电话</label>
              <input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="用于确认预约" />
            </div>
            <div className="field">
              <label htmlFor="pet">宠物类型</label>
              <select id="pet" name="pet">
                {petOptions.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="service">想预约的服务</label>
              <select id="service" name="service">
                {serviceOptions.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </div>
            <div className="field full">
              <label htmlFor="arrivalTime">期待到店时间</label>
              <input id="arrivalTime" name="arrivalTime" type="datetime-local" />
            </div>
            <div className="field full">
              <label htmlFor="message">宠物情况</label>
              <textarea id="message" name="message" placeholder="可填写体重、毛结、胆小、皮肤敏感等情况" />
            </div>
            <div className="form-actions">
              <p className="note">表单为页面展示样式，正式上线可接入门店预约系统。</p>
              <button className="btn btn-primary" type="submit">
                <Icon>
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </Icon>
                发送预约
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div><strong>绒光宠物洗护</strong> · 让洗护更温柔、更透明</div>
        <a className="icon-only" href="#top" aria-label="返回顶部">
          <Icon>
            <path d="m18 15-6-6-6 6" />
          </Icon>
        </a>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="top">
        <Hero />
        <Services />
        <Process />
        <Reviews />
        <Booking />
      </main>
      <SiteFooter />
    </>
  );
}
