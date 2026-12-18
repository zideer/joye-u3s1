import { friends, newFriends, grownups, cloverRules } from '../data/characters.js';
import { asset } from '../utils/asset.js';
import { escapeHTML } from '../utils/dom.js';
import { icon } from '../utils/icons.js';
import { site } from '../data/site.js';

const profile = (friend, index) => {
  const reverse = index % 2 === 1;
  return `
    <article class="profile ${reverse ? 'profile--reverse' : ''}" id="${friend.id}" style="--profile-color:${friend.color};--profile-soft:${friend.soft}">
      <figure class="profile__portrait">
        <span class="profile__number">${String(index + 1).padStart(2, '0')}</span>
        <img src="${asset(friend.image)}" alt="${escapeHTML(friend.alt)}" width="900" height="1200" loading="lazy" />
        <figcaption>${friend.english ? `${friend.english} · ${friend.name}` : friend.name}</figcaption>
      </figure>
      <div class="profile__content">
        <div class="profile__topline">
          <span class="tag" style="--tag-color:${friend.color};--tag-soft:${friend.soft}">${friend.badge}</span>
          <span>${friend.role}</span>
        </div>
        <h2>${friend.name}<small>${friend.english ? `${friend.english} · ` : ''}${friend.age}</small></h2>
        <p class="profile__tagline">“${escapeHTML(friend.tagline)}”</p>
        <p class="profile__description">${escapeHTML(friend.description)}</p>
        <ul class="trait-list" aria-label="${friend.name}的性格关键词">
          ${friend.traits.map((trait) => `<li>${trait}</li>`).join('')}
        </ul>
        <div class="profile__details">
          <div><span>喜欢</span><p>${friend.likes.join(' · ')}</p></div>
          <div><span>擅长</span><p>${escapeHTML(friend.strengths)}</p></div>
          <div><span>还在练习</span><p>${escapeHTML(friend.weakness)}</p></div>
        </div>
        <blockquote class="profile__quote">${icon('quote')}<p>“${escapeHTML(friend.quote)}”</p></blockquote>
        <div class="profile__footer">
          <span class="profile__stories">${friend.appears}</span>
          <a class="text-link" href="#/stories?q=${encodeURIComponent(friend.name)}">在故事里找${friend.name} ${icon('arrowRight')}</a>
        </div>
      </div>
    </article>
  `;
};

const leafMap = [
  { name: '找步点', owner: '于佳宜 · 南江大学', color: '#A9852D', soft: '#F7F0DC' },
  { name: '拆步', owner: '秦朗 · 省城理工', color: '#567D8C', soft: '#EAF1F3' },
  { name: '记账', owner: '王恒之 · 北京', color: '#4F6B7A', soft: '#F7F0DC' },
  { name: '递手', owner: '何棠 · 省城体院', color: '#B0722F', soft: '#F8EEDF' }
];

export const charactersPage = {
  title: '新朋友，老朋友',
  description: '认识南江大学新闻学 2038 级 1 班的于佳宜、402 宿舍的邱天、温以宁、苏晚，班长陈屿、体育委员邵一舟、校报的祝小满，已毕业的编辑白露，还有只在群视频和寒暑假里出现的四叶草老队员，与《佳宜时光》大学篇的大人们。',
  render: () => `
    <div class="page page--characters">
      <section class="characters-hero">
        <div class="page-shell characters-hero__inner">
          <div class="characters-hero__text">
            <p class="eyebrow"><span class="eyebrow__line"></span>${site.school} · ${site.className}</p>
            <h1>四张床，一个群</h1>
            <p class="characters-hero__subtitle">九月二日，于佳宜跟着返校的高铁回到南江。梅园 7 栋 402 的钥匙她已经用了第四个学期，可门一开，四个人又都变了一点：重庆的邱天把机器扛得越来越稳，苏州的温以宁在通宵教室画分镜，兰州的苏晚把镜头对准了一双双手。东门的梧桐道挂满迎新横幅，她从底下走过去，抬头找了半天——没有她的名字；校报编辑部那盏灯换了人关，桌上多了一叠四十七张报名表；四叶草六个人散在四座城市，只在每周日晚八点和寒暑假里出现。</p>
            <div class="characters-hero__meta">
              <span>${icon('clover')} 新集合点：每周日晚八点，群视频</span>
              <span>${icon('user')} 队长：还是轮值</span>
            </div>
            <a class="button button--primary" href="#/stories/1">读《开学》 ${icon('arrowRight')}</a>
            <p class="characters-hero__note">那天迎新横幅一条接一条，红底白字，她抬头找了半天，没有自己的名字。招新摊前她守了一天，把每个路过的人都问了一遍“你写过什么”。复试那天，一个大一男生坐在对面，说“我想写我爷爷的船”，她握着笔，笔尖停了一下——两年前的自己，也是这样坐着的。</p>
          </div>
          <div class="characters-hero__collage" aria-label="402 宿舍与 1 班的朋友们">
            ${friends
              .map(
                (friend, index) => `<div class="collage-card collage-card--${index + 1}" style="--collage-color:${friend.color};--collage-soft:${friend.soft}">
                  <img src="${asset(friend.image)}" alt="${escapeHTML(friend.alt)}" width="900" height="1200" fetchpriority="${index < 2 ? 'high' : 'auto'}" />
                  <span>${friend.name}</span>
                </div>`
              )
              .join('')}
            <span class="characters-hero__badge">${icon('clover')} 402 · 南江</span>
          </div>
        </div>
      </section>

      <div class="page-shell page-shell--narrow">
        <section class="characters-intro">
          <p class="characters-intro__lead">大三上的功课不是往前走，是学会带人。招新、复试、分题、改稿，从前白露站的位置换成了她；稿子出了错，签字的是她；新人想退，楼梯间里坐着的是她。一次“无人化”的选题吵到天黑，一本四十七年的合订本一页一页校过去，一盏冬夜突然灭掉的灯——路已经走得熟了，难的是带着别人一起走。</p>
          <p>1 班四十个人，如今叫得出大半。陈屿把班级的事做得更松也更稳，把活分出去，自己只兜底；邵一舟的体育稿越写越细，能写对败者的表情；祝小满守摊子守到天黑，问题一个接一个；林一苇不敢敲门，在人家门口站了二十分钟。旧人没有退场：白露从江州寄来一张明信片，最后一行问“红笔还在你笔袋里吗”；顾老师入秋把一辈子的借书卡捐给了图书馆。新朋友是每天一起走路的人，老朋友是隔着几百公里也能听出你声音闷的人——两种都得有，大学才立得住。</p>
        </section>

        <section class="profiles" aria-label="402 宿舍、1 班与校报的朋友们">
          ${[...friends, ...newFriends].map((friend, index) => profile(friend, index)).join('')}
        </section>

        <section class="grownups-section" aria-labelledby="grownups-title">
          <div class="section-heading">
            <p class="eyebrow"><span class="eyebrow__line"></span>故事里的大人</p>
            <h2 id="grownups-title">他们也在慢慢学着当大人</h2>
            <p>上了大学，家里的大人退到了电话那头。国庆回家，爸爸在出站口接过箱子，掂了掂说“又沉了”；奶奶守着一口锅，说她瘦了；妈妈把菜摆了满满一桌。身边的大人也换了面孔：方老师办公室的门永远开着，桌上的铁盒里总有糖；尹老师上课带一把木尺，量版心、量行距，说“编辑的活儿是替读者省力气”；老图书馆的顾老师干了四十一年，秋天把一辈子的借书卡捐了；宿管刘阿姨记得每个晚归的名字，走廊尽头的窗台上种着葱和小米辣；商老师退休了，只在记者节托人带来一句话：报纸的生日不用过，把下一期按时印出来，就是过生日。</p>
          </div>
          <div class="grownups-grid">
            ${grownups
              .map(
                (grownup) => `
              <article class="grownup-card" style="--grownup-color:${grownup.color};--grownup-soft:${grownup.soft}">
                <span class="grownup-card__avatar">${grownup.initial}</span>
                <div>
                  <span class="grownup-card__role">${grownup.role}</span>
                  <h3>${grownup.name}</h3>
                  <p>${escapeHTML(grownup.description)}</p>
                  <div class="grownup-card__likes">${grownup.likes.map((like) => `<span>${like}</span>`).join('')}</div>
                </div>
              </article>
            `
              )
              .join('')}
          </div>
        </section>

        <section class="clover-rules" aria-labelledby="clover-rules-title">
          <div class="clover-rules__visual">
            <img src="${asset('images/scenes/magnolia.webp')}" alt="二月末的大学宿舍楼下，一树白玉兰开在灰色楼墙前，地上还有未干的水洼，冷风里一点暖光" width="1024" height="768" loading="lazy" />
            <span class="clover-rules__stamp">${icon('clover')} 新抄</span>
          </div>
          <div class="clover-rules__content">
            <p class="eyebrow"><span class="eyebrow__line"></span>人民公园 · 老槐树</p>
            <h2 id="clover-rules-title">四叶草新约</h2>
            <p class="clover-rules__note">这是四叶草那张作业纸的第七代抄本：初一写的原版，高一开学定下，高三修订，大一上添了“各自把各自的日子过好”，大一下又添了“寒暑假必聚，能到的都到”，大二上补了一句“报喜也报忧”。纸换了六回，条数越改越少，可指头还是那几根：隔着屏幕，也要举一下。</p>
            <ol class="rules-list">
              ${cloverRules.map((rule, index) => `<li><span>${String(index + 1).padStart(2, '0')}</span><p>${rule}</p></li>`).join('')}
            </ol>
            <a class="text-link" href="#/stories/35">读《除夕》 ${icon('arrowRight')}</a>
          </div>
        </section>

        <section class="leaf-map-section" aria-labelledby="leaf-map-title">
          <div class="section-heading">
            <p class="eyebrow"><span class="eyebrow__line"></span>四面八方</p>
            <h2 id="leaf-map-title">每片叶子，落在不同的城市</h2>
            <p>一片在南江的梧桐道，一片在省城的跑道，一片在北京的天桥，一片在省城理工的实验室。课间十分钟再也跨不过两座城，可每片叶子带的那个词没变：佳宜还是那个找步点的人，何棠递手，恒之记账，秦朗把每一步拆开。新朋友也有自己的词：邱天先开口，温以宁把颜色调准，苏晚把光等对，陈屿把事情做完，邵一舟把话问出口，祝小满把没人问的人写下来。</p>
          </div>
          <div class="leaf-map">
            ${leafMap
              .map(
                (leaf) => `<div class="leaf-map__item" style="--leaf-color:${leaf.color};--leaf-soft:${leaf.soft}">
                  ${icon('leaf')}
                  <strong>${leaf.name}</strong>
                  <span>${leaf.owner}</span>
                </div>`
              )
              .join('')}
          </div>
        </section>

        <aside class="characters-cta">
          <span class="characters-cta__icon">${icon('sparkle')}</span>
          <div>
            <h2>你带的人多了，才知道自己也会错</h2>
            <p>从九月二日的返校，写到一月三十一日的除夕。${site.storyCount} 篇日记都按日期排好了，先从第 1 篇读起吧。</p>
            <div class="characters-cta__actions">
              <a class="button button--primary" href="#/stories">打开故事书架</a>
              <a class="button button--ghost" href="#/about">了解整个系列 ${icon('arrowRight')}</a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  `
};
