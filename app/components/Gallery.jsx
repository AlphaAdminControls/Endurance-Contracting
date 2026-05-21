'use client';
import { useState, useEffect, useRef } from 'react';

const IMG_BASE = '/images/';
const G_DATA = [
  {cat:'residential',folder:'residential',label:'Residential',files:['48.jpg','49.jpg','515440132_122104814253015515_5261501701425117590_n.jpg','533569321_10235037938946060_1291746675525954591_n.jpg','548865923_122104691301015515_6520776770056084214_n.jpg','548916076_122104691247015515_5432308768737987023_n.jpg','550041891_122104691259015515_1618177654408587992_n.jpg','552700134_122105058531015515_2027406698057727368_n.jpg','553049496_122104814307015515_3059878125561194567_n.jpg','553357690_122105288979015515_4895030583775161535_n.jpg','553380279_122105289033015515_5031636841080675297_n.jpg','553782091_10235513140185794_4580133975453973063_n.jpg','554241150_10235513080944313_61696519523104638_n.jpg','554454291_10235513140865811_8194216159033031037_n.jpg','554805259_122105288973015515_3964162655815098819_n.jpg','560547304_10236124167021083_4597822721960687283_n.jpg','561534512_10236020339465459_1853348452020053008_n.jpg','564762458_10236020339865469_539182888588479707_n.jpg','565176999_122109840759015515_8903873143567720250_n.jpg','565354210_122109840681015515_8748181609081815790_n.jpg','566232519_122109840747015515_1708222046475324808_n.jpg','566380772_122109840711015515_5725443917125398844_n.jpg','569867808_10236124166301065_5715883133380199041_n.jpg','574501383_122111812971015515_8835734736418239748_n.jpg','575174754_122112687549015515_4275470484584601270_n.jpg','577407656_122112948789015515_2798139987850246203_n.jpg','577562860_122112234429015515_3727694465619304831_n.jpg','577643508_122112234333015515_128817502459027499_n.jpg','579399909_10236276034857684_4691247279524041229_n.jpg','580551713_122112948795015515_1976252328364543358_n.jpg','580832527_122113162011015515_4711808751308510675_n.jpg','586619416_10236453756700619_3220502565265315857_n.jpg','586840090_10236382486518909_719410009175208534_n.jpg','587029180_122113921845015515_7148653404103340227_n.jpg','587890908_10236442136290116_2414873517813525534_n.jpg','588328932_10236453756860623_2009143412823393854_n.jpg']},
  {cat:'commercial',folder:'commercial',label:'Commercial',files:['54.jpg','55.jpg','552567422_122105058453015515_5058985320413623983_n.jpg','552625920_122105058543015515_185598599454383354_n.jpg','562372492_122112234345015515_3112133373777479254_n.jpg','573081466_122111812959015515_4934362862776822994_n.jpg','574276440_122111812947015515_5453963137965680858_n.jpg','575129109_122111995029015515_8541777508615869521_n.jpg','575179277_122112258513015515_5865088138475015976_n.jpg','577012453_122112258549015515_8592333515065591750_n.jpg','577310858_122111995059015515_879783719012696396_n.jpg','577440225_122111995077015515_9130920427051571837_n.jpg','57770770_122111995095015515_8988448747903199359_n.jpg','578673372_122112258483015515_1550954937262895692_n.jpg','580285608_122112948831015515_329803213725218535_n.jpg','591740697_122115297999015515_413402666265405583_n.jpg','595345724_122115298035015515_1810489922122785182_n.jpg','632472236_10237437552174891_8670087730121539233_n.jpg','Claim filed, Claim approved on this metal roofed commercial property. 1.jpg','Claim filed, Claim approved on this metal roofed commercial property. 2.jpg','Claim filed, Claim approved on this metal roofed commercial property. 3.jpg','Claim filed, Claim approved on this metal roofed commercial property. 4.jpg','Claim filed, Claim approved on this metal roofed commercial property. 5.jpg','Commercial 1.jpg','Commercial 2.jpg','Commercial 3.jpg']},
  {cat:'before-after',folder:'before-after',label:'Before & After',files:['50.jpg','51.jpg','58.jpg','59.jpg','60.jpg','61.jpg','62.jpg','63.jpg','544919595_10235340267504085_5655770606424376042_n.jpg','546402762_10235381769141600_8924207587584339300_n.jpg','552713743_122105058441015515_2209145336987851801_n.jpg','552723962_122104814265015515_8617875666099408967_n.jpg','565322024_122109840693015515_8219792626782531879_n.jpg','565737401_10236018279173953_5569153817991637464_n.jpg','566214510_10236018279413959_2811626632586204635_n.jpg','577794461_122112687579015515_2706557330647899224_n.jpg','581718736_122112687555015515_6618852046807729545_n.jpg','583245779_122113162005015515_297998529132303567_n.jpg','588798820_122114216877015515_7967518912201792158_n.jpg','589241742_10236442135490096_107021040064515612_n.jpg','589525845_122114216895015515_2689917261197842900_n.jpg','632472236_10237437552174891_8670087730121539233_n.jpg','633776523_10237489453872401_6615052796867817835_n(1).jpg','634086257_10237448000596095_3768728193622587567_n.jpg','Claim filed, Claim approved on this metal roofed commercial property. 1.jpg','Claim filed, Claim approved on this metal roofed commercial property. 2.jpg','Claim filed, Claim approved on this metal roofed commercial property. 3.jpg','Claim filed, Claim approved on this metal roofed commercial property. 4.jpg','Claim filed, Claim approved on this metal roofed commercial property. 5.jpg','Commercial 1.jpg','Commercial 2.jpg','Commercial 3.jpg']},
  {cat:'gutters',folder:'gutters',label:'Gutters',files:['65.jpg','drywalls.jpg','Gutters 2.jpg','Gutters 3.jpg','Gutters 4.jpg','Gutters 5.jpg','Gutters 6.jpg','Gutters 7.jpg','Gutters 8.jpg','Gutters 9.jpg','Gutters 10.jpg','Gutters Fresh black gutters and downspouts to frame and drain this home neatly.jpg','painting.jpg']},
  {cat:'storm',folder:'storm',label:'Storm Damage',files:['56 Tree down - Roof inspection - Water stains on ceiling.jpg','543416369_10235340266784067_5476618426644995247_n.jpg','545809742_10235340267304080_7510976064980886024_n.jpg','high winds and rain blew through overnight. 2.jpg','high winds and rain blew through overnight. 3.jpg','high winds and rain blew through overnight. 4.jpg','high winds and rain blew through overnight. 5.jpg','New Project high winds and rain blew through overnight. 1.jpg']},
  {cat:'buddy',folder:'buddy-the-racer',label:'Buddy the Racer',files:['555658821_10235680366326343_8961755151537500889_n.jpg','556263903_10235680366766354_2731635924976568560_n.jpg','557274982_10235680364806305_4176800289887041655_n.jpg','570120547_10236085138605397_8686225910623604905_n.jpg','570327368_10236085137285364_8989943060156506328_n.jpg','571187278_10236085138085384_4339494151964799554_n.jpg','571263014_10236085139005407_8534817364007725130_n.jpg','Quote.PNG']},
  {cat:'team',folder:'team',label:'Team',files:["53 Today's 120sq metal roof project..jpg",'57 Incoming Roof Replacement this chilly morning.jpg','64.jpg','505443024_10234186775987518_4015126150020162177_n.jpg','515499878_10234630676604756_7722301101590602676_n.jpg','516884167_10227630645370398_7814889144999602593_n.jpg','545540419_10235340266624063_6409733783542449714_n.jpg','545845519_10235355919975387_1250407247885551458_n.jpg','546249796_122100189777015515_7059710060833090604_n.jpg','546548457_10235381763381456_6416826359535282812_n.jpg','558894231_10235830444038192_2223089225486615443_n.jpg','564657425_122109840723015515_1922317224566737288_n.jpg','566216137_10236042149130687_2908403177578156677_n.jpg','567719199_10236042149450695_4083005370913236119_n.jpg','571202559_10236124166461069_5696189761449144349_n.jpg','574584332_122111812935015515_5142366323800213587_n.jpg','577754851_122112234399015515_5079366510089637145_n.jpg','578065638_10236276034657679_3189485254420663943_n.jpg','584753065_122113671363015515_730045831705359603_n.jpg','587714236_10236453757500639_5363165107988319947_n.jpg','631999027_10237448010436341_1040871683052693212_n.jpg','634368854_10237453061282609_5814583212552716783_n(1).jpg','Buddy on a Bike.jpg','Team on the roof.jpg','WhatsApp Image 2025-10-09 at 2.44.54 PM.jpeg','WhatsApp Image 2025-10-20 at 4.05.22 PM.jpeg']},
];

const ALL_CARDS = G_DATA.flatMap(d => d.files.map((f, i) => ({
  cat: d.cat,
  src: IMG_BASE + d.folder + '/' + encodeURIComponent(f),
  label: f.replace(/_n(\(\d+\))?\.jpg$/i,'').replace(/^\d+\.jpg$/,d.label+' '+(i+1)).replace(/\.\w+$/,'').substring(0,40),
})));

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [lbIdx, setLbIdx] = useState(null);

  const filtered = activeFilter === 'all' ? ALL_CARDS : ALL_CARDS.filter(c => c.cat === activeFilter);

  const openLB = (idx) => { setLbIdx(idx); document.body.style.overflow = 'hidden'; };
  const closeLB = () => { setLbIdx(null); document.body.style.overflow = ''; };
  const navLB = (dir) => setLbIdx(i => (i + dir + filtered.length) % filtered.length);

  useEffect(() => {
    const handler = (e) => {
      if (lbIdx === null) return;
      if (e.key === 'Escape') closeLB();
      if (e.key === 'ArrowLeft') navLB(-1);
      if (e.key === 'ArrowRight') navLB(1);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [lbIdx]);

  const totalPics = ALL_CARDS.length;

  return (
    <section className="sec-d" id="gallery">
      <div className="mx">
        <div style={{textAlign:'center'}} className="rv">
          <div className="tag" style={{justifyContent:'center'}}>Our Work</div>
          <h2 style={{fontSize:'clamp(2rem,4.5vw,3.2rem)',lineHeight:'1'}}>The Scoreboard<br /><span className="g">Doesn&apos;t Lie.</span></h2>
          <p style={{color:'rgba(255,255,255,.35)',fontSize:'.95rem',marginTop:'12px'}}>42 residential · 25 commercial · 31 before/after · 13 gutters · 8 storm · 8 buddy the racer · 25 team</p>
        </div>

        <div className="gtabs rv">
          <button className={`gt${activeFilter === 'all' ? ' ac' : ''}`} onClick={() => setActiveFilter('all')}>All ({totalPics})</button>
          {G_DATA.map(d => (
            <button key={d.cat} className={`gt${activeFilter === d.cat ? ' ac' : ''}`} onClick={() => setActiveFilter(d.cat)}>
              {d.label} ({d.files.length})
            </button>
          ))}
        </div>

        <div className="gg">
          {filtered.map((card, i) => (
            <div key={i} className="gc" onClick={() => openLB(i)}>
              <img
                src={card.src}
                alt={card.label}
                loading="lazy"
                onError={e => { e.currentTarget.parentElement.classList.add('ph'); e.currentTarget.parentElement.innerHTML = `<span style="font-size:1.5rem;opacity:.2">📷</span><span>${card.label}</span>`; }}
              />
              <div className="go"><span>{card.label}</span></div>
            </div>
          ))}
        </div>
      </div>

      {lbIdx !== null && (
        <div className="lightbox active" onClick={e => { if (e.target === e.currentTarget) closeLB(); }}>
          <button className="lb-close" onClick={closeLB}>✕</button>
          <button className="lb-nav lb-prev" onClick={() => navLB(-1)}>‹</button>
          <img src={filtered[lbIdx]?.src} alt={filtered[lbIdx]?.label} />
          <button className="lb-nav lb-next" onClick={() => navLB(1)}>›</button>
        </div>
      )}
    </section>
  );
}
