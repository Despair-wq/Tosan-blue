import { useEffect, useMemo, useRef, useState } from "react";
import type React from "react";

const asset = (id: string) => `/assets/${id}`;
const logo = asset("ffdf428a-d3de-4735-863b-f3020f7ae4f8");
type Product = { id: string; title: string; code: string; image: string; range: string; standard: string; performance: string; detail: string };
const products: Product[] = [
  { id:"01", title:"لوله‌های پلی‌اتیلن آبرسانی و صنعتی", code:"HDPE / PE100", image:asset("917f53ad-c6fe-416d-b900-e2b48c98441b"), range:"۱۶ تا ۱۲۰۰ میلی‌متر", standard:"ISO 4427 / INSO 14427", performance:"PE80 و PE100 — PN4 تا PN25", detail:"مناسب شبکه‌های آبرسانی، گازرسانی و کاربردهای صنعتی، تولیدشده با مواد اولیه استاندارد و کنترل ابعادی دقیق." },
  { id:"02", title:"لوله‌های آبیاری قطره‌ای و فرعی (LDPE)", code:"LDPE / Lateral", image:asset("f682cff3-0acd-4588-b286-dede17fcf74e"), range:"۱۶ تا ۳۲ میلی‌متر", standard:"مقاوم UV و مواد شیمیایی", performance:"نصب سریع و بادوام", detail:"لوله جانبی منعطف برای اتصال مستقیم قطره‌چکان‌ها و توزیع یکنواخت آب در شبکه‌های آبیاری." },
  { id:"03", title:"لوله‌های پلی‌اتیلن خط‌دار کشاورزی", code:"Agriculture Line", image:asset("279d1890-0538-4b25-970f-d1eb225815fe"), range:"۲۰ تا ۲۵۰ میلی‌متر", standard:"PE80 / PE100", performance:"PN4 تا PN16", detail:"مقاومت بالا در برابر تنش محیطی، ضربه و خوردگی برای خطوط اصلی و نیمه‌اصلی شبکه‌های کشاورزی." },
  { id:"04", title:"نوار آبیاری بغل دوخت (درزدار / هزارتو)", code:"Seam Tape", image:asset("053aaed3-73a4-4867-8a87-7ba2d5539e15"), range:"۱۵۰ تا ۲۵۰ میکرون", standard:"رول ۱۰۰۰ تا ۳۰۰۰ متر", performance:"مسیر جریان آشفته ضدگرفتگی", detail:"مناسب کشت‌های ردیفی با مسیر جریان هزارتویی، توزیع دقیق و مصرف کنترل‌شده آب." },
  { id:"05", title:"نوار آبیاری پلاک‌دار", code:"Flat Dripper Tape", image:asset("0edfe059-d8c1-4dde-8d12-7e93b43a4530"), range:"فاصله ۱۰ تا ۳۰ سانتی‌متر", standard:"قطره‌چکان تخت دقیق", performance:"دبی یکنواخت و کم‌مصرف", detail:"مناسب خطوط طولانی و مزارع بزرگ با قطره‌چکان تخت و افت فشار کنترل‌شده." },
];
type Extra = { about: string; facts: [string,string][]; uses: string[]; perks: [string,string][]; tips?: string[] };
const pipeUses = ["آبرسانی شهری و روستایی","شبکه‌های گازرسانی","سیستم‌های زهکشی","آبیاری قطره‌ای و بارانی","آبیاری متحرک","پوشش کابل مخابرات و فیبر نوری","پوشش کابل برق","کانال‌های تهویه"];
const tapeTips = ["حمل در بسته‌بندی اصلی و نگهداری دور از نور مستقیم","شست‌وشوی شبکه و استفاده از فیلتر مناسب پیش از راه‌اندازی","نصب با قطره‌چکان رو به بالا و رعایت فشار کاری توصیه‌شده"];
const extras: Record<string, Extra> = {
  "01": { about:"لوله‌های پلی‌اتیلن پرکاربردترین گزینه در شبکه‌های آبرسانی تحت فشارند و به‌خاطر وزن کم، عمر طولانی و مقاومت در برابر خوردگی، جایگزین مناسبی برای لوله‌های فلزی، PVC و GRP شده‌اند.", facts:[["PE80","۳.۲ تا ۲۵ بار"],["PE100","۴ تا ۲۵ بار"],["قطر","۱۶ تا ۱۲۰۰ م‌م"]], uses:pipeUses, perks:[["مقاوم در برابر خوردگی","بدون زنگ‌زدگی و رسوب در طول عمر شبکه"],["وزن سبک","حمل، جابه‌جایی و نصب سریع‌تر"],["عمر طولانی","طول عمر بیش از ۵۰ سال در شرایط استاندارد"],["اتصال جوشی","اتصالات یکپارچه و بدون نشتی"]] },
  "02": { about:"لوله‌های لترال (جانبی) به‌دلیل فشار کاری کم، از پلی‌اتیلن با دانسیته پایین (LDPE) ساخته می‌شوند و آب را مستقیماً به قطره‌چکان‌ها و ریشه گیاه می‌رسانند.", facts:[["قطر","۱۶ تا ۳۲ م‌م"],["مواد","LDPE"],["فشار","PN2.5 تا PN6"]], uses:["باغات و درختان میوه","گلخانه‌ها","فضای سبز شهری","آبیاری قطره‌ای مزارع"], perks:[["انعطاف‌پذیری بالا","مناسب مسیرهای پیچ‌دار و نصب روی زمین"],["مقاوم در برابر UV","پایداری در برابر تابش مستقیم خورشید"],["مقاومت شیمیایی","سازگار با کودها و سموم کشاورزی"],["نصب سریع","اتصال آسان قطره‌چکان و اتصالات"]] },
  "03": { about:"لوله‌های خط‌دار کشاورزی از گریدهای PE80 و PE100 تولید می‌شوند و به‌عنوان خطوط اصلی و نیمه‌اصلی شبکه‌های آبیاری تحت فشار به کار می‌روند.", facts:[["قطر","۲۰ تا ۲۵۰ م‌م"],["فشار","PN4 تا PN16"],["گرید","PE80 / PE100"]], uses:["خطوط اصلی آبیاری","آبیاری قطره‌ای و بارانی","سیستم‌های آبیاری متحرک","انتقال آب چاه و استخر"], perks:[["مقاومت در برابر تنش","پایدار در برابر ترک‌خوردگی محیطی"],["مقاوم در برابر ضربه","مناسب شرایط سخت مزرعه"],["خط شناسایی","تشخیص سریع کلاس فشاری در محل"],["هزینه نگهداری کم","بدون نیاز به سرویس دوره‌ای"]] },
  "04": { about:"نوار آبیاری بغل دوخت (نوار تیپ) با مسیر جریان هزارتویی، آب و کود را با دقت و یکنواخت در طول ردیف کشت توزیع می‌کند و برای کشت‌های فصلی گزینه‌ای اقتصادی است.", facts:[["ضخامت","۱۵۰ تا ۲۵۰ میکرون"],["طول رول","۱۰۰۰ تا ۳۰۰۰ متر"],["دبی","۱.۴ تا ۳ لیتر/ساعت"]], uses:["کشت‌های ردیفی و صیفی","گلخانه‌ها","زمین‌های با شیب و بافت محدود"], perks:[["کاهش تلفات آب","حذف تبخیر و رواناب سطحی"],["نصب روی یا زیر خاک","انعطاف در طراحی شبکه"],["کاهش علف هرز","آبیاری فقط در محدوده ریشه"],["افزایش بازدهی","رشد یکنواخت و محصول بیشتر"]], tips:tapeTips },
  "05": { about:"نوار آبیاری پلاک‌دار با قطره‌چکان تخت داخلی، دبی یکنواختی را حتی در خطوط طولانی حفظ می‌کند و برای مزارع بزرگ و کشت‌های متراکم مناسب است.", facts:[["فاصله قطره‌چکان","۱۰ تا ۳۰ س‌م"],["قطره‌چکان","تخت داخلی"],["طول خط","مناسب خطوط بلند"]], uses:["مزارع کشاورزی","کشت‌های گلخانه‌ای","کشت‌های نواری و چندردیفی","فضای سبز"], perks:[["یکنواختی بالا","دبی ثابت در سراسر طول خط"],["ضدگرفتگی","مسیر جریان آشفته و فیلتر داخلی"],["صرفه‌جویی در انرژی","کارکرد در فشار پایین"],["مقاوم در برابر کود","سازگار با کودآبیاری"]], tips:tapeTips },
};
const diameters = [16,20,25,32,40,50,63,75,90,110,125,160,200,250,315,400];
const fa = (n:number, d=0) => n.toLocaleString("fa-IR",{minimumFractionDigits:d,maximumFractionDigits:d});
const Arrow = () => <svg viewBox="0 0 24 24"><path d="m14 6-6 6 6 6M8 12h10"/></svg>;
const Diagonal = () => <svg viewBox="0 0 24 24"><path d="M17 17 7 7M7 16V7h9"/></svg>;
const Logo = ({small=false}:{small?:boolean}) => <div className={`logo ${small?"small":""}`}><img src={logo} alt="توسن پایپ"/></div>;

export default function App(){
  const [scrolled,setScrolled]=useState(false), [menu,setMenu]=useState(false), [active,setActive]=useState(0);
  const [detail,setDetail]=useState<Product|null>(null), [drawer,setDrawer]=useState(false), [flash,setFlash]=useState(false), [slide,setSlide]=useState(0);
  const step=(d:number)=>setSlide(s=>(s+d+products.length)%products.length);
  const touch=useRef<{x:number;y:number}|null>(null), swiped=useRef(false);
  const onTouchStart=(e:React.TouchEvent)=>{touch.current={x:e.touches[0].clientX,y:e.touches[0].clientY};swiped.current=false};
  const onTouchEnd=(e:React.TouchEvent)=>{const t=touch.current;touch.current=null;if(!t)return;const dx=e.changedTouches[0].clientX-t.x,dy=e.changedTouches[0].clientY-t.y;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.2){swiped.current=true;step(dx>0?1:-1)}};
  const [prev,setPrev]=useState(0);
  useEffect(()=>{if(detail)return;const t=setTimeout(()=>{setPrev(active);setActive((active+1)%products.length)},4500);return()=>clearTimeout(t)},[active,detail]);
  const [group,setGroup]=useState("HDPE PE100 - PN16 (SDR11)"), [diameter,setDiameter]=useState(250), [length,setLength]=useState(100), [count,setCount]=useState(1), [summary,setSummary]=useState("");
  const inquiry=useRef<HTMLElement>(null);
  useEffect(()=>{document.documentElement.lang="fa";document.documentElement.dir="ltr";document.body.dir="rtl";const fn=()=>setScrolled(scrollY>40);fn();addEventListener("scroll",fn,{passive:true});return()=>removeEventListener("scroll",fn)},[]);
  const tape=group.includes("نوار"), wall=diameter/(group.includes("SDR11")?11:group.includes("SDR17")?17:21);
  const per=useMemo(()=>tape?.0095:group.includes("LDPE")?Math.max(.09,diameter*diameter*.00018):Math.PI*(diameter-wall)*wall*.00095,[diameter,group,tape,wall]);
  const total=length*count, weight=per*total;
  const go=(id:string)=>{setMenu(false);if(detail&&(id==="calculator"||id==="contact")){document.getElementById(id)?.scrollIntoView({behavior:"smooth"});return}setDetail(null);setTimeout(()=>id==="home"?scrollTo({top:0,behavior:"smooth"}):document.getElementById(id)?.scrollIntoView({behavior:"smooth"}),30)};
  const open=(p:Product)=>{setDetail(p);setGroup(p.id==="04"||p.id==="05"?`نوار آبیاری — ${p.code}`:p.id==="02"?"لوله فرعی LDPE - PN4":"HDPE PE100 - PN16 (SDR11)");setDiameter(p.id==="02"||+p.id>3?16:250);scrollTo({top:0,behavior:"smooth"})};
  const transfer=()=>{setSummary(`${group} | قطر ${fa(diameter)} میلی‌متر | ${fa(count)} کلاف/شاخه × ${fa(length)} متر | طول کل ${fa(total)} متر | وزن تقریبی ${fa(weight,2)} کیلوگرم`);setFlash(true);inquiry.current?.scrollIntoView({behavior:"smooth",block:"center"});setTimeout(()=>setFlash(false),1300)};

  const Calculator=()=> <section className="calculator" id="calculator">
    <Heading tag="" title="محاسبه‌گر مهندسی لوله و آبیاری" text="برآورد اولیه طول و وزن؛ مقدار نهایی بر اساس تلرانس تولید و پیش‌فاکتور تأیید می‌شود."/>
    <div className="calc-grid"><div className="calc-fields">
      <label>گروه محصول و کلاس فشاری<select value={group} onChange={e=>setGroup(e.target.value)}><option>HDPE PE100 - PN16 (SDR11)</option><option>HDPE PE100 - PN10 (SDR17)</option><option>HDPE PE80 - PN6 (SDR21)</option><option>لوله فرعی LDPE - PN4</option><option>نوار آبیاری — Seam Tape</option><option>نوار آبیاری — Flat Dripper Tape</option></select></label>
      <div className="field-row"><label>قطر خارجی (میلی‌متر)<select value={diameter} onChange={e=>setDiameter(+e.target.value)}>{diameters.map(d=><option key={d}>{d}</option>)}</select></label><label>طول هر شاخه / کلاف<input type="number" min="1" value={length} onChange={e=>setLength(Math.max(1,+e.target.value))}/></label><label>تعداد شاخه / کلاف<input type="number" min="1" value={count} onChange={e=>setCount(Math.max(1,+e.target.value))}/></label></div>
    </div><div className="outputs"><small>خروجی محاسبات</small><div><span>وزن تقریبی هر متر</span><b>{fa(per,3)} <i>کیلوگرم</i></b></div><div className="blue"><span>وزن کل محاسبه‌شده</span><b>{fa(weight,2)} <i>کیلوگرم</i></b></div><p>طول کل: <b>{fa(total)} متر</b>　 تعداد: <b>{fa(count)}</b></p><button className="btn primary full" onClick={transfer}>ثبت استعلام با این مشخصات ↓</button></div></div>
  </section>;
  const Inquiry=()=> <section className={`inquiry ${flash?"flash":""}`} id="contact" ref={inquiry}>
    <div><h2>درخواست قیمت و پیش‌فاکتور</h2><p>مشخصات فنی و مقدار را ثبت کنید. واحد فروش برای تأیید موجودی، قیمت و زمان ارسال با شما تماس می‌گیرد.</p><a href="https://wa.me/989133661744">ارتباط مستقیم در واتساپ <Arrow/></a></div>
    <form onSubmit={e=>e.preventDefault()}><div className="field-row two"><label>نام و نام شرکت<input required placeholder="مثال: شرکت کشت آریا"/></label><label>شماره همراه / تلفن<input required placeholder="۰۹۱۲۱۲۳۴۵۶۷"/></label></div><label>محصول و خلاصه مشخصات<textarea value={summary} onChange={e=>setSummary(e.target.value)} placeholder="نوع محصول، قطر، فشار کاری و متراژ مورد نیاز"/></label><button className="btn primary">ارسال درخواست <Arrow/></button></form>
  </section>;
  const topbar=<header className={`topbar ${scrolled||menu||detail?"show":""}`}><button className="hamb" onClick={()=>setMenu(!menu)}>☰</button><button className="logo-link" onClick={()=>go("home")} aria-label="صفحه اصلی"><Logo small/></button><nav className={menu?"open":""}>{[["home","صفحه اصلی"],["products","محصولات"],["calculator","ماشین‌حساب"],["contact","ارتباط با ما"]].map(x=><button key={x[0]} onClick={()=>go(x[0])}>{x[1]}</button>)}</nav></header>;
  if(detail)return <main>{topbar}<div className="detail-nav"><button onClick={()=>{setDetail(null);scrollTo(0,0)}}>بازگشت به نمای کلی <Arrow/></button></div><section className="detail-hero"><img src={detail.image} alt={detail.title}/><div><h1>{detail.title}</h1><p>{detail.detail}</p><div className="specs"><p><span>محدوده ابعادی</span><b>{detail.range}</b></p><p><span>استاندارد / ساختار</span><b>{detail.standard}</b></p><p><span>فشار / عملکرد</span><b>{detail.performance}</b></p><p><span>کنترل کیفیت</span><b>آزمون مواد، ابعاد و فشار</b></p></div></div></section><div className="shell"><ProductDetails id={detail.id}/>{Calculator()}{Inquiry()}</div><Footer go={go}/><Assistant open={drawer} setOpen={setDrawer}/></main>;
  return <main>
    {topbar}
    <button className={`dots ${scrolled||menu?"hide":""}`} onClick={()=>setMenu(true)}>•••</button>
    <section className="hero" id="home"><div className="brand-wall"><div className="brand-center"><img src={logo} alt="لوگوی اصلی توسن پایپ"/><p>تولیدکننده لوله‌های پلی‌اتیلن و سیستم‌های نوین آبیاری با استانداردهای ملی و جهانی</p></div></div>
      <div className="catalog"><button className="preview" onClick={()=>open(products[active])}><img className="base" src={products[prev].image} alt=""/><img key={active} className="top" src={products[active].image} alt={products[active].title}/><em key={"w"+active} className="wipe-line"/></button></div>
    </section>
    <section className="products" id="products"><Heading tag="" title="گروه‌های محصول" text=""/>
      <div className="showcase">
        <div className="watermark" aria-hidden="true">{products[slide].code}</div>
        <div className="stage" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd} onTouchCancel={()=>{touch.current=null}}>
          {products.map((p,i)=>{const off=(i-slide+products.length)%products.length;const pos=off===0?"center":off===1?"next":off===products.length-1?"prev":"away";return <button key={p.id} className={`slide ${pos}`} tabIndex={pos==="away"?-1:0} aria-label={p.title} onClick={()=>{if(swiped.current){swiped.current=false;return}pos==="center"?open(p):setSlide(i)}}><img src={p.image} alt=""/></button>})}
          <button className="round nav-prev" onClick={()=>step(-1)} aria-label="محصول قبلی"><Arrow/></button>
          <button className="round nav-next" onClick={()=>step(1)} aria-label="محصول بعدی"><Arrow/></button>
        </div>
        <div className="slide-info" key={slide}>
          <h3>{products[slide].title}</h3>
          <p className="slide-spec">{products[slide].range}<i/>{products[slide].standard}<i/>{products[slide].performance}</p>
          <p className="slide-text">{products[slide].detail}</p>
          <div className="slide-actions"><button className="btn primary" onClick={()=>open(products[slide])}>مشاهده مشخصات کامل</button><button className="round filled" onClick={()=>open(products[slide])} aria-label="مشاهده محصول"><Diagonal/></button></div>
          <div className="pager">{products.map((p,i)=><button key={p.id} className={i===slide?"on":""} onClick={()=>setSlide(i)} aria-label={p.title}/>)}</div>
        </div>
      </div>
    </section>
    <div className="shell">{Calculator()}{Inquiry()}</div><Footer go={go}/><Assistant open={drawer} setOpen={setDrawer}/>
  </main>;
}

function Heading({tag,title,text}:{tag:string;title:string;text:string}){return <div className="heading"><div>{tag&&<span className="eyebrow">{tag}</span>}<h2>{title}</h2></div>{text&&<p>{text}</p>}</div>}
function Footer({go}:{go:(s:string)=>void}){return <footer><div><img src={logo} alt="توسن پایپ"/><p>تولیدکننده لوله‌های پلی‌اتیلن و سیستم‌های نوین آبیاری</p><small>ISO 4427:2017 / INSO 14427</small></div><div><h4>دسترسی سریع</h4>{products.map(p=><button key={p.id} onClick={()=>go("products")}>{p.id} — {p.title}</button>)}<button onClick={()=>go("calculator")}>محاسبه‌گر وزن و متراژ</button></div><div><h4>دفتر و کارخانه</h4><div className="addr"><b>دفتر مرکزی (اصفهان)</b><p>سپاهان‌شهر، توحید شرقی، کوچه شبنم ۵، بن‌بست عقیق، ساختمان توسن</p><span>کد پستی: ۸۱۷۹۹۹۶۷۴۱</span></div><div className="addr"><b>کارخانه</b><p>کیلومتر ۵۰ جاده اصفهان-شیراز، شهرک صنعتی بزرگ رازی، خیابان سوم</p><span>کد پستی: ۸۶۳۹۱۱۰۰۲۳</span></div><a href="mailto:info@tosanpipe.com">info@tosanpipe.com</a><a href="tel:+989133661744">۰۹۱۳۳۶۶۱۷۴۴</a><p>۰۳۱-۴۲۵۳۰۳۵۴ | ۰۳۱-۴۲۵۳۰۳۵۳ | ۰۳۱-۴۲۵۳۰۳۵۲</p><small>امکان ثبت سفارش عمده و هماهنگی ارسال مستقیم از کارخانه به سراسر کشور</small></div><aside><span>© توسن صنعت آپادانا</span><span>مهندسی جریان، برای زیرساخت پایدار</span></aside></footer>}
// Edit this list to change the chatbot's predefined questions and answers.
const faqs: { q: string; a: string }[] = [
  { q: "برای اینکه هزینه خرید لوله‌های پروژه‌ام رو دقیق‌تر برآورد کنم، توسن چه کمکی می‌تونه بهم بکنه؟", a: "برای برآورد دقیق‌تر هزینه پروژه، می‌تونید ابتدا از ابزار «محاسبه‌گر وزن لوله» توسن استفاده کنید. با وارد کردن مشخصات لوله و مقادیر موردنیاز، وزن تقریبی محصول موردنظر خودتون رو محاسبه کنید.\n\nاگر برای محاسبات، انتخاب محصول یا دریافت اطلاعات بیشتر نیاز به راهنمایی دارید، کارشناسان واحد پشتیبانی توسن آماده پاسخ‌گویی به شما هستند." },
  { q: "آیا محصولات توسن پایپ دارای گارانتی و پوشش بیمه‌ای هستند؟", a: "بله. محصولات شرکت تحت پوشش بیمه قرار دارند تا مشتریان بتوانند با اطمینان خاطر از مدت گارانتی محصولات بهره‌مند شوند و در چارچوب شرایط بیمه‌نامه، از حمایت و جبران خسارت توسط سازمان‌های معتبر بیمه‌ای برخوردار شوند." },
  { q: "برای آبیاری قطره‌ای مزرعه‌ام کدوم محصول توسن مناسب‌تره؟", a: "بستگی به نوع کشت داره:\n\n• برای باغ‌ها و درختان، لوله‌های آبیاری قطره‌ای و فرعی (LDPE) در قطر ۱۶ تا ۳۲ میلی‌متر مناسب هستند.\n• برای کشت‌های ردیفی و صیفی، نوار آبیاری بغل دوخت (نوار تیپ) گزینه‌ای اقتصادی است.\n• برای خطوط طولانی و مزارع بزرگ، نوار آبیاری پلاک‌دار دبی یکنواخت‌تری ارائه می‌ده.\n\nبرای انتخاب دقیق‌تر، کارشناسان توسن آماده راهنمایی شما هستند." },
  { q: "چطور سفارش عمده ثبت کنم و آیا ارسال به شهر من هم امکان‌پذیره؟", a: "بله. امکان ثبت سفارش عمده و هماهنگی ارسال مستقیم از کارخانه به سراسر کشور وجود داره.\n\nکافیه از فرم «درخواست قیمت و پیش‌فاکتور» در پایین صفحه استفاده کنید یا با شماره ۰۹۱۳۳۶۶۱۷۴۴ تماس بگیرید تا واحد فروش برای تأیید موجودی، قیمت و زمان ارسال با شما هماهنگ کنه." },
];
const greeting = "سلام! به دستیار توسن پایپ خوش آمدید. یکی از سوالات زیر را انتخاب کنید تا پاسخ آن را ببینید.";
type Msg = { from: "bot" | "user"; text: string };

function Assistant({open,setOpen}:{open:boolean;setOpen:(v:boolean)=>void}){
  const [msgs,setMsgs]=useState<Msg[]>([{from:"bot",text:greeting}]);
  const [typing,setTyping]=useState(false);
  const [asked,setAsked]=useState<number[]>([]);
  const log=useRef<HTMLDivElement>(null);
  const timer=useRef<number|undefined>(undefined);
  useEffect(()=>{const el=log.current;if(el)el.scrollTo({top:el.scrollHeight,behavior:"smooth"})},[msgs,typing]);
  useEffect(()=>()=>clearTimeout(timer.current),[]);
  const ask=(i:number)=>{if(typing)return;setMsgs(m=>[...m,{from:"user",text:faqs[i].q}]);setAsked(a=>a.includes(i)?a:[...a,i]);setTyping(true);timer.current=window.setTimeout(()=>{setMsgs(m=>[...m,{from:"bot",text:faqs[i].a}]);setTyping(false)},700)};
  const reset=()=>{clearTimeout(timer.current);setTyping(false);setAsked([]);setMsgs([{from:"bot",text:greeting}])};
  return <><button className="assistant" onClick={()=>setOpen(!open)} aria-label="دستیار فنی" aria-expanded={open}><i/><svg viewBox="0 0 24 24"><path d="M4 13v-2a8 8 0 0 1 16 0v2M6 18H5a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2h1v6Zm12 0h1a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-1v6Zm0 0c0 2-2 3-5 3"/></svg></button>
  <div className={`drawer chat ${open?"open":""}`} role="dialog" aria-label="دستیار فنی و فروش توسن پایپ">
    <header><div className="chat-id"><span className="chat-avatar"><svg viewBox="0 0 24 24"><path d="M4 13v-2a8 8 0 0 1 16 0v2M6 18H5a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2h1v6Zm12 0h1a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-1v6Z"/></svg></span><div><h3>دستیار فنی و فروش توسن پایپ</h3><small>پاسخ به سوالات متداول</small></div></div><div className="chat-tools"><button onClick={reset} aria-label="شروع دوباره" title="شروع دوباره"><svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 0 2.3-5.6M4 4v4h4"/></svg></button><button onClick={()=>setOpen(false)} aria-label="بستن">×</button></div></header>
    <div className="chat-log" ref={log} aria-live="polite">{msgs.map((m,i)=><div key={i} className={`msg ${m.from}`}>{m.text}</div>)}{typing&&<div className="msg bot typing" aria-label="در حال نوشتن"><i/><i/><i/></div>}</div>
    <div className="chat-faqs"><small>سوالات متداول</small><div>{faqs.map((f,i)=><button key={f.q} className={asked.includes(i)?"asked":""} disabled={typing} onClick={()=>ask(i)}>{f.q}</button>)}</div></div>
  </div></>;
}

function ProductDetails({id}:{id:string}){const e=extras[id];return <section className="pd">
  <div className="pd-block pd-about"><h2>درباره محصول</h2><p>{e.about}</p><div className="pd-facts">{e.facts.map(([k,v])=><div key={k}><span>{k}</span><b>{v}</b></div>)}</div></div>
  <div className="pd-block"><h2>کاربردها</h2><div className="pd-uses">{e.uses.map(u=><span key={u}>{u}</span>)}</div></div>
  <div className="pd-block pd-wide"><h2>مزایای کلیدی</h2><div className="pd-perks">{e.perks.map(([t,d])=><div key={t}><i><svg viewBox="0 0 24 24"><path d="m5 12 5 5 9-10"/></svg></i><b>{t}</b><p>{d}</p></div>)}</div></div>
  {e.tips&&<div className="pd-block pd-wide pd-tips"><h2>نکات حمل و نصب</h2><ol>{e.tips.map(t=><li key={t}>{t}</li>)}</ol></div>}
</section>}
