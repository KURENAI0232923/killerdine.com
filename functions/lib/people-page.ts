import { peopleAssets } from './people-assets'
import { peopleStyle, peopleResponsiveStyle } from './people-style'
import { peopleScript } from './people-script'

export function renderPeoplePage(nonce: string) {
  return `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="robots" content="noindex,nofollow,noarchive">
  <meta name="theme-color" content="#000000">
  <title>你可能想认识的人们！</title>
  <style nonce="${nonce}">${peopleStyle}${peopleResponsiveStyle}
  .profile-body em { font-style: normal; }
  </style>
</head>
<body data-theme="dark">
  <a class="skip-link" href="#archive">跳到人物档案</a>
  <header class="hero" data-theme="dark">
    <div class="archive-shell hero-top">
      <a class="home-link" href="/">鱼窝深处</a>
      <span class="archive-mark" lang="en">UNLISTED ARCHIVE</span>
    </div>
    <div class="archive-shell hero-grid">
      <div class="hero-copy">
        <p class="hero-kicker">杀丁鱼的小窝 · 人物档案</p>
        <h1>你可能想认识的人们！</h1>
        <p class="hero-intro">待更新…… <strong>完全欢迎服里活跃的大家主动申请！</strong></p>
        <p class="scroll-note">向下，认识一起生活的大家</p>
      </div>
      <div class="hero-gallery" aria-label="部分人物照片">
        <figure class="hero-portrait">
          <button class="portrait-button" type="button" aria-label="查看 Mumu_acheder 的角色形象原图">
            <img src="${peopleAssets.image3}" alt="Mumu_acheder 的角色形象">
          </button>
        </figure>
        <figure class="hero-portrait">
          <button class="portrait-button" type="button" aria-label="查看 Fall_MeL 的角色形象原图">
            <img src="${peopleAssets.image4}" alt="Fall_MeL 的角色形象">
          </button>
        </figure>
        <figure class="hero-portrait">
          <button class="portrait-button" type="button" aria-label="查看 Alcoholight 的角色形象原图">
            <img src="${peopleAssets.image5}" alt="Alcoholight 的角色形象">
          </button>
        </figure>
      </div>
    </div>
  </header>

  <main id="archive">
    <section class="chapter" data-theme="dark" aria-labelledby="management-title">
      <div class="archive-shell">
        <div class="chapter-heading">
          <div>
            <p class="chapter-label">STAFF</p>
            <h2 id="management-title">管理组</h2>
          </div>
          <p class="chapter-intro">维护这个世界的人。遇到奇怪的问题、机器故障，或者只是想说一个想法，都可以来聊聊。</p>
        </div>
        <div class="profile-list">
          <article class="profile">
            <h3>KURENAI <span>红白 / <u>紅</u></span></h3>
            <div class="profile-body">
              <p class="profile-role">目前负责服务器里插件、程序、建筑、文档编写、美术资源等等绝大部分内容制作和维护。</p>
              <p class="profile-quote">“这是我！有什么事情要帮忙处理，卡了什么奇怪的 BUG，建议反馈什么的，都可以来找我！只要没睡过去的话一般都会在的哦！”</p>
            </div>
          </article>
          <article class="profile">
            <h3>_Ailamiya_</h3>
            <div class="profile-body">
              <p class="profile-role">见习管理，目前负责服务器里插件维护、内容制作。</p>
              <p class="profile-quote">“目前正在大量学习内容产出方面的知识。发现服务器内公益机器损坏可以向我报告，对机器使用方式不太明确的同样也可以问我。”</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="chapter" data-theme="beige" aria-labelledby="ancient-title">
      <div class="archive-shell">
        <div class="chapter-heading">
          <div>
            <p class="chapter-label">THE ANCIENTS</p>
            <h2 id="ancient-title">远古老资历</h2>
          </div>
          <p class="chapter-intro">在这里出现的玩家都已经在询问后获取本人同意，陪着服务器熬过无数个日夜的玩家们，在此由衷感谢。</p>
        </div>
        <div class="profile-list">
          <div class="ancient-grid">
            <div class="ancient-entries">
              <article class="profile">
                <h3>LonelyMozy</h3>
                <div class="profile-body">
                  <p class="known">目前可知晓的情报</p>
                  <p>曾经服务器里通过绝本次数最多之人，实力依旧强大。<em><s>史上最强</s></em></p>
                </div>
              </article>
              <article class="profile">
                <h3>_Ailamiya_</h3>
                <div class="profile-body">
                  <p class="known">目前可知晓的情报</p>
                  <p>在服务器里建造了最多生电机器的玩家。</p>
                </div>
              </article>
              <article class="profile">
                <h3>Flipped_H</h3>
                <div class="profile-body">
                  <p class="known">目前可知晓的情报</p>
                  <p>服务器里特殊道具财产收集最多的玩家。</p>
                </div>
              </article>
            </div>
            <figure class="chapter-figure ancient-group" data-speed="0.14">
              <button class="portrait-button" type="button" aria-label="查看远古老资历玩家合影原图">
                <img src="${peopleAssets.image1}" alt="远古老资历玩家的合影" loading="lazy">
              </button>
              <figcaption><s>黑色三连星（？）</s> 服务器从开荒时期就出现的古老存在……</figcaption>
            </figure>
          </div>
          <article class="profile kfc-profile media-profile">
            <h3>KFC_VIVO50_ <span>和她的猫</span></h3>
            <div class="profile-body">
              <p class="known">目前可知晓的情报</p>
              <p>本人很少出现在服务器里。大多数时候都只能看到她养的 AI <em>Cute_maomao</em> 活跃着。<em><s>不过猫猫说话贱兮兮的</s></em></p>
            </div>
            <figure class="chapter-figure">
              <button class="portrait-button" type="button" aria-label="查看 KFC_VIVO50_ 和她的猫原图">
                <img src="${peopleAssets.image2}" alt="KFC_VIVO50_ 和她的猫" loading="lazy">
              </button>
            </figure>
          </article>
        </div>
      </div>
    </section>

    <section class="chapter" data-theme="sage" aria-labelledby="veteran-title">
      <div class="archive-shell">
        <div class="chapter-heading">
          <div>
            <p class="chapter-label">THE VETERANS</p>
            <h2 id="veteran-title">老资历</h2>
          </div>
        </div>
        <div class="profile-list">
          <article class="profile media-profile">
            <h3>Mumu_acheder</h3>
            <div class="profile-body">
              <p class="known">目前可知晓的情报</p>
              <p>算是现在服里建造了最多公开机器的玩家？似乎经常和 <a href="https://docs.qq.com/aio/DVk9peHpuWGpLdHV1?p=mHvYSzZ2UwQmsh5XfREqyJ&amp;client_hint=0#MIypNCxrgEuSXlyWMCtLn9" target="_blank" rel="noreferrer"><strong>某个人</strong></a> 一起结伴出现。</p>
            </div>
            <figure class="chapter-figure" data-speed="0.2">
              <button class="portrait-button" type="button" aria-label="查看 Mumu_acheder 的角色形象原图">
                <img src="${peopleAssets.image3}" alt="Mumu_acheder 的角色形象" loading="lazy">
              </button>
            </figure>
          </article>
        </div>
      </div>
    </section>

    <section class="chapter" data-theme="peach" aria-labelledby="middle-title">
      <div class="archive-shell">
        <div class="chapter-heading">
          <div>
            <p class="chapter-label">THE NEXT GENERATION</p>
            <h2 id="middle-title">中资历</h2>
          </div>
        </div>
        <div class="profile-list">
          <article class="profile media-profile">
            <h3>Fall_MeL</h3>
            <div class="profile-body">
              <p class="known">目前可知晓的情报</p>
              <p>目前和 <strong>Alcoholight</strong> 一起生活在史莱姆平原。打本很厉害……超越了 <a href="https://docs.qq.com/aio/DVk9peHpuWGpLdHV1?p=mHvYSzZ2UwQmsh5XfREqyJ&amp;client_hint=0#hQFhTq9ZeikgxoqTbxzMy9" target="_blank" rel="noreferrer"><strong>某个人</strong></a> 成为目前服务器里通过绝本次数最多之人。<em><s>现代最强<br>喜欢玩某美食类网页塔防游戏</s></em></p>
            </div>
            <figure class="chapter-figure" data-speed="0.16">
              <button class="portrait-button" type="button" aria-label="查看 Fall_MeL 的角色形象原图">
                <img src="${peopleAssets.image4}" alt="Fall_MeL 的角色形象" loading="lazy">
              </button>
            </figure>
          </article>
          <article class="profile media-profile">
            <h3>Alcoholight</h3>
            <div class="profile-body">
              <p class="known">目前可知晓的情报</p>
              <p>目前和 <strong>Fall_MeL</strong> 一起生活在史莱姆平原。非常擅长做菜和把菜喂给别人（？）</p>
            </div>
            <figure class="chapter-figure" data-speed="0.24">
              <button class="portrait-button" type="button" aria-label="查看 Alcoholight 的角色形象原图">
                <img src="${peopleAssets.image5}" alt="Alcoholight 的角色形象" loading="lazy">
              </button>
            </figure>
          </article>
        </div>
      </div>
    </section>

    <section class="newcomers" data-theme="tan" aria-labelledby="newcomers-title">
      <div class="archive-shell">
        <div class="newcomers-inner">
          <div>
            <p class="chapter-label">YOUR NAME HERE</p>
            <h2 id="newcomers-title">刚来不久的大家！</h2>
            <p><strong>再说一遍！完全欢迎服里活跃的大家主动申请！</strong></p>
          </div>
          <div>
            <p><em>目前可知晓的情报</em><br>本人是可以自如调整的（跟我说说就好）！可以像自我介绍一样。（如果没有的话就只能用我我个人的少部分第一印象当占位了）</p>
          </div>
        </div>
        <footer class="archive-footer">
          <span>鱼窝深处 · 人物档案</span>
          <a class="home-link" href="/">返回手册首页</a>
        </footer>
      </div>
    </section>
  </main>

  <dialog class="lightbox" id="portrait-lightbox" aria-label="查看人物原图">
    <button class="lightbox-close" type="button" aria-label="关闭原图">×</button>
    <figure>
      <img alt="">
      <figcaption></figcaption>
    </figure>
  </dialog>
  <script nonce="${nonce}">${peopleScript}</script>
</body>
</html>`
}
