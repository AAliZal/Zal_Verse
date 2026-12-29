// ============================================================
// ZALVERSE CORE: PERSIAN TEXT + SETTINGS + ACCENT + ANIMATIONS + AVATAR
// All Persian texts live in one central dictionary below.
// ============================================================

const ZV_STORAGE_KEY = "zvSettings";
const ZV_DEFAULTS = {
    accent: "#0071e3",
    animations: true,
    avatar: { icon: "fox" }
};

const ZV_ACCENT_PRESETS = [
    { id: "blue", color: "#0071e3" },
    { id: "violet", color: "#7c3aed" },
    { id: "emerald", color: "#0f9d76" },
    { id: "orange", color: "#e8590c" },
    { id: "rose", color: "#d6336c" },
    { id: "teal", color: "#0d9488" }
];

const ZV_AVATARS = [
    { id: "fox", src: "Web-files/More-photos/Avatars/01.png", emoji: "🦊" },
    { id: "panda", src: "Web-files/More-photos/Avatars/02.png", emoji: "🐼" },
    { id: "owl", src: "Web-files/More-photos/Avatars/03.png", emoji: "🦉" },
    { id: "rocket", src: "Web-files/More-photos/Avatars/04.png", emoji: "🚀" },
    { id: "microscope", src: "Web-files/More-photos/Avatars/05.png", emoji: "🔬" },
    { id: "atom", src: "Web-files/More-photos/Avatars/06.png", emoji: "⚛️" },
    { id: "bolt", src: "Web-files/More-photos/Avatars/07.png", emoji: "⚡" },
    { id: "globe", src: "Web-files/More-photos/Avatars/08.png", emoji: "🌍" },
    { id: "books", src: "Web-files/More-photos/Avatars/09.png", emoji: "📚" }
];

// Central translation dictionary. Keys are structured: section.item[.variant]
const TRANSLATIONS = {"fa":{"nav.brand":"ZalVerse | زال‌ورس","nav.about":"درباره سایت","nav.help":"راهنما","nav.news":"تازه ها","nav.support":"پشتیبانی","nav.settings":"تنظیمات","nav.challenge":"🎯 چالش امروز","help.title":"❓ راهنمای کامل استفاده از زال‌ورس","help.intro":"👋 به زال‌ورس خوش آمدید. <br> اینجا می‌توانی علوم مختلف را فقط با خواندن یاد نگیری، بلکه با شبیه‌سازهای تعاملی آزمایش کنی، کشف کنی و تجربه به دست بیاوری.","help.s1.title":"🔬 شبیه‌سازهای علمی","help.s1.1":"در صفحه اصلی کارت‌های مختلف علمی را مشاهده می‌کنی.","help.s1.2":"با انتخاب هر کارت وارد محیط شبیه‌سازی همان موضوع می‌شوی.","help.s1.3":"هر شبیه‌ساز امکانات مخصوص خود را دارد؛ مانند تغییر شرایط، مشاهده حرکت‌ها، انجام آزمایش و بررسی نتیجه‌ها.","help.s1.4":"برای یادگیری بهتر، پیشنهاد می‌شود فقط توضیحات را نخوانی و با بخش‌های تعاملی آزمایش انجام دهی.","help.s2.title":"🔎 جستجو و پیدا کردن مطالب","help.s2.1":"از نوار جستجو برای پیدا کردن سریع شبیه‌سازها استفاده کن.","help.s2.2":"جستجو در نام کارت، توضیحات و کلمات مرتبط انجام می‌شود.","help.s2.3":"می‌توانی موضوعاتی مانند: زیست، شیمی، فیزیک، زمین و فضا یا نام یک آزمایش را جستجو کنی.","help.s3.title":"📚 دسته‌بندی موضوعات","help.s3.1":"کارت‌ها در دسته‌های علمی مختلف قرار گرفته‌اند.","help.s3.2":"با انتخاب هر دسته فقط مطالب مرتبط نمایش داده می‌شوند.","help.s3.3":"این بخش کمک می‌کند سریع‌تر موضوع مورد علاقه خود را پیدا کنی.","help.s4.title":"⭐ علاقه‌مندی‌ها","help.s4.1":"روی علامت ⭐ کنار هر کارت کلیک کن تا آن شبیه‌ساز به علاقه‌مندی‌ها اضافه شود.","help.s4.2":"کارت‌های مورد علاقه در بالای صفحه قرار می‌گیرند.","help.s4.3":"انتخاب‌های تو ذخیره می‌شوند و بعد از ورود دوباره باقی می‌مانند.","help.s5.title":"🤖 زال‌بات","help.s5.1":"زال‌بات دستیار هوشمند سایت است و درباره امکانات سایت، نکته‌های علمی و پیشنهادهای آموزشی صحبت می‌کند.","help.s5.2":"با کلیک روی ربات می‌توانی وارد پروفایل کاربری شوی.","help.s5.3":"ربات با توجه به فعالیت‌های تو می‌تواند پیشنهادهای مرتبط بدهد.","help.s5.4":"در تنظیمات می‌توانی فعال یا غیرفعال بودن ربات، اندازه، زمان پیام‌ها و پس‌زمینه را تغییر دهی.","help.s6.title":"👤 پروفایل کاربری","help.s6.1":"با کلیک روی زال‌بات می‌توانی پروفایل خود را باز کنی.","help.s6.2":"در پروفایل اطلاعاتی مانند سطح، امتیاز، ماموریت‌ها، اولین ورود و شبیه‌سازهای کشف شده نمایش داده می‌شود.","help.s6.3":"با انجام فعالیت‌های مختلف امتیاز کسب کن و سطح خود را افزایش بده.","help.s7.title":"🎯 ماموریت‌های روزانه","help.s7.1":"هر روز ماموریت‌های جدید برای انجام دادن دریافت می‌کنی.","help.s7.2":"با باز کردن بخش‌های مختلف سایت و انجام فعالیت‌ها ماموریت‌ها کامل می‌شوند.","help.s7.3":"با کامل کردن ماموریت‌ها امتیاز دریافت می‌کنی.","help.s8.title":"🌓 حالت روشن و تاریک","help.s8.1":"با دکمه تغییر تم می‌توانی بین حالت روز و شب جابه‌جا شوی.","help.s8.2":"انتخاب تم ذخیره می‌شود و در ورودهای بعدی باقی می‌ماند.","help.s8.3":"زال‌بات نیز می‌تواند با حالت روز و شب هماهنگ شود.","help.s9.title":"🌌 پس‌زمینه سایت","help.s9.1":"در تنظیمات می‌توانی بین پس‌زمینه پویا و ساده انتخاب کنی.","help.s9.2":"در حالت پویا، افکت‌هایی مانند ستاره‌ها و شهاب‌ها نمایش داده می‌شوند.","help.s9.3":"انتخاب پس‌زمینه ذخیره می‌شود.","help.s10.title":"🎲 انتخاب تصادفی شبیه‌ساز","help.s10.1":"با گزینه آزمایش تصادفی، سایت یک شبیه‌ساز را به صورت اتفاقی انتخاب می‌کند.","help.s10.2":"کارت انتخاب شده مشخص می‌شود تا بتوانی موضوعات جدید را کشف کنی.","help.s11.title":"🖼 گالری تصاویر","help.s11.1":"برای مشاهده تصاویر موجود در گالری روی آن‌ها کلیک کن.","help.s11.2":"تصویر به صورت بزرگ نمایش داده می‌شود.","help.s11.3":"برای خروج می‌توانی روی علامت ✕ یا خارج از تصویر کلیک کنی.","help.s12.title":"📊 آمار سایت","help.s12.1":"در بخش درباره سایت می‌توانی اطلاعاتی را مشاهده کنی.","help.s12.2":"فعالیت‌های تو در سایت باعث ثبت پیشرفت و آمار کاربری می‌شود.","help.s13.title":"💡 نکات مهم","help.s13.1":"برای بهترین تجربه از آخرین نسخه Chrome یا Edge استفاده کن.","help.s13.2":"سایت برای لپ‌تاپ و کامپیوتر طراحی شده است.","help.s13.3":"اگر مشکلی دیدی یا پیشنهادی داشتی از بخش پشتیبانی استفاده کن.","help.s13.4":"به یاد داشته باش: بهترین روش یادگیری علوم، تجربه کردن است 🔬✨","support.title":"🛠 پشتیبانی","support.body":"اگر با مشکلی مواجه شدید، ایده‌ای برای شبیه‌ساز جدید دارید یا می‌خواهید پیشنهادی ارائه دهید، خوشحال می‌شوم با من در ارتباط باشم.\n<br><br>\nبرای ارتباط با پشتیبانی در پیام‌رسان‌های <b>بله</b> و <b>ایتا</b> به آیدی زیر پیام دهید:\n<br><br>\n📩 <b>@zal_otako</b>\n<br><br>\nمنتظر دریافت گزارش‌ها، پیشنهادها و ایده‌های شما هستم. 🌱","hero.badge":"آزمایشگاه تعاملی علوم","hero.titleLead":"علوم را فقط نخوان؛","hero.titleHighlight":"کشفش کن.","hero.subtitle":"در زال‌ورس می‌توانی مفاهیم علوم را با شبیه‌ساز، آزمایش، مقاله و ابزارهای تعاملی تجربه کنی.","hero.random":"🎲 آزمایش تصادفی","hero.chat":"🤖 مکالمه با زال‌بات","search.placeholder":"نام شبیه‌ساز، موضوع یا کلمه‌کلیدی را جستجو کنید...","cat.all":"همه","cat.bio":"🧬 زیست","cat.chem":"⚗️ شیمی","cat.physics":"⚡ فیزیک","cat.earth":"🌍 زمین و فضا","cat.other":"📚 غیره","card.microskop.title":"میکروسکوپ","card.microskop.desc":"مشاهده چندین بافت و ذره با لرزش طبیعی","card.jadval.title":"۱۱۸ عنصر شیمی","card.jadval.desc":"اطلس کامل عناصر به زبان فارسی","card.maghz.title":"مغز","card.maghz.desc":"شبیه‌ساز ساختار مغز، نورون‌ها و عملکرد آن","card.atom.title":"اتم","card.atom.desc":"شبیه‌ساز اتم و ذرات زیراتمی","card.charkheab.title":"چرخه آب","card.charkheab.desc":"شبیه‌ساز فرآیند چرخه آب در زمین","card.damasanj.title":"دماسنج","card.damasanj.desc":"شبیه‌ساز ساده از عملکرد دماسنج","card.enerji.title":"انرژی‌ها","card.enerji.desc":"بررسی انواع روش‌های تولید برق","card.ghalb.title":"قلب","card.ghalb.desc":"آناتومی و شبیه‌ساز پمپاژ خون","card.molkool.title":"مولکول","card.molkool.desc":"ترکیب اتم‌ها و ساختارهای مولکولی","card.niroosanj.title":"ابزارهای علمی","card.niroosanj.desc":"نیروسنج، ترازو و آزمایش‌های فیزیک","card.garma.title":"آزمایش رسانایی","card.garma.desc":"تست رسانایی مواد با افکت‌های رنگی","card.yakhte.title":"یاخته","card.yakhte.desc":"مشاهده میکروسکوپی اجزای یاخته","card.govaresh.title":"گوارش","card.govaresh.desc":"مشاهده مسیر و اندام‌های گوارشی","card.kashti.title":"کشتی","card.kashti.desc":"شبیه ساز ساخت و آزمایش کشتی","card.cheshm.title":"چشم","card.cheshm.desc":"مشاهده اجزای چشم انسان در شرایط مختلف","card.madar.title":"مدار","card.madar.desc":"ساخت مدار برق به صورت دستی و آزمایش آن","card.shosh.title":"شُش","card.shosh.desc":"آناتومی و شبیه‌ساز شش","card.faza.title":"فضا","card.faza.desc":"شبیه ساز سیاره ها, سیارک ها و ... در منظومه شمسی","card.mizazmayesh.title":"آزمایشگاه شیمی","card.mizazmayesh.desc":"شبیه ساز واکنش‌های شیمیایی، ترکیب مواد، تولید گاز، رسوب و تغییرات دما","card.atashfeshan.title":"آتشفشان","card.atashfeshan.desc":"شبیه ساز فوران آتشفشان، حرکت ماگما، فشار زیرزمینی و تشکیل گدازه","card.khoon.title":"خون","card.khoon.desc":"بررسی سلول‌های خونی، حرکت در رگ، مقابله با باکتری‌ها، عملکرد واکسن و ترمیم زخم","card.makhloot.title":"آزمایشگاه مواد","card.makhloot.desc":"ترکیب مواد مختلف، استفاده از ابزارهای آزمایشگاهی و مشاهده واکنش‌ها و تغییرات شیمیایی","card.meghnatis.title":"آهن‌ربا","card.meghnatis.desc":"مشاهده میدان مغناطیسی و آزمایش جذب و دفع آهن‌رباها","card.kani.title":"کانی‌ها","card.kani.desc":"آزمایش سختی ۱۵ کانی با ایجاد خراش و مقایسه آن‌ها","card.noor.title":"آزمایش نور","card.noor.desc":"آزمایش شکست نور با منشور، ایجاد سایه و بررسی عملکرد عدسی","card.maghalat.title":"مقاله‌ها","card.maghalat.desc":"مجموعه‌ای از مقاله‌های علمی و آموزشی","card.mooshak.title":"موشک","card.mooshak.desc":"از ساخت تا پرتاب یک موشک با گاز","card.bini.title":"بینی","card.bini.desc":"شبیه‌ساز ساختار بینی، بویایی و تنفس","card.goosh.title":"گوش","card.goosh.desc":"شبیه‌ساز ساختار گوش و شنوایی","card.zaban.title":"زبان","card.zaban.desc":"شبیه‌ساز جوانه‌های چشایی و مزه‌ها","card.ostokhan.title":"اسکلت‌ها","card.ostokhan.desc":"شبیه‌ساز ساختار استخوان‌ها و اسکلت انسان","card.fibrnoori.title":"فیبر نوری","card.fibrnoori.desc":"شبیه‌ساز انتقال نور در فیبر نوری و بررسی بازتاب کلی داخلی","card.rudkhane.title":"رودخانه","card.rudkhane.desc":"شبیه‌ساز جریان آب، فرسایش بستر رودخانه، حمل رسوبات و تشکیل پیچ‌وخم رودها","card.ghar.title":"غار و ستون‌های رسوبی","card.ghar.desc":"شبیه‌ساز تشکیل قندیل‌های آهکی، استالاکتیت، استالاگمیت و ستون‌های غاری","card.badan.title":"اطلس بدن انسان","card.badan.desc":"کاوش تعاملی ساختار بدن انسان، اندام‌ها، استخوان‌ها و دستگاه‌های مختلف بدن","card.abzamin.title":"سفره آب زیرزمینی","card.abzamin.desc":"شبیه‌ساز نفوذ آب در لایه‌های زمین، تشکیل آبخوان، سطح ایستابی و عملکرد چاه‌ها","card.halgh.title":"حلق","card.halgh.desc":"شبیه‌ساز ساختار حلق، مسیر عبور هوا و غذا و نقش آن در تنفس و بلع","gallery.note":"مجموعه‌ای از تصاویر استاد محمدی ثابت در این قسمت قرار دارد.","footer.text":"طراحی شده توسط امیرعلی زال - ۱۴۰۵","challenge.title":"چالش امروز","challenge.subtitle":"هر روز یک شبیه‌ساز خاص با جایزه ویژه","about.name":"امیرعلی زال","about.p1":"سلام من امیرعلی زال هستم، دانش‌آموز دبیرستان فرهنگ دوره 37 و متولد سال 1392. این سایت را در سال 1405 با هدف راحت‌تر شدن تدریس علوم استاد محمدی ثابت و یادگیری بهتر دانش‌آموزان طراحی کرده‌ام.","about.p2":"در این مجموعه می‌توانید از کارت‌های متنوع آموزشی استفاده کنید که با کلیک روی هرکدام به صفحه مربوط به آن منتقل می‌شوید و به شبیه‌سازهای علمی، مدل‌های آموزشی و مطالب مختلف علوم دسترسی پیدا می‌کنید.","about.p3":"علاقه من به فناوری، برنامه‌نویسی و طراحی باعث شد این پروژه را ایجاد کنم تا آموزش علوم ساده‌تر، جذاب‌تر و تعاملی‌تر شود و ابزارهای مفیدی در اختیار دانش‌آموزان و اساتید قرار گیرد.","about.p4":"امیدوارم استفاده از این سایت برای شما مفید، آموزنده و لذت‌بخش باشد. :)","settings.title":"تنظیمات","settings.subtitle":"ظاهر و آواتار سایت را شخصی‌سازی کن.","settings.tab.appearance":"ظاهر و شخصی‌سازی","settings.tab.animations":"انیمیشن‌ها","settings.tab.avatar":"آواتار","settings.tab.robot":"زال‌بات","settings.theme.title":"تم سایت","settings.theme.desc":"بین حالت روشن و تاریک جابه‌جا شو. انتخاب تو ذخیره می‌شود.","settings.theme.light":"حالت روشن","settings.theme.dark":"حالت تاریک","settings.accent.title":"رنگ تأکیدی","settings.accent.desc":"روی دکمه‌ها، لینک‌ها و نشانگرهای سایت اعمال می‌شود.","settings.accent.custom":"رنگ سفارشی","settings.accent.blue":"آبی","settings.accent.violet":"بنفش","settings.accent.emerald":"سبز زمردی","settings.accent.orange":"نارنجی","settings.accent.rose":"صورتی","settings.accent.teal":"فیروزه‌ای","settings.animations.title":"انیمیشن‌های سایت","settings.animations.desc":"با غیرفعال کردن، حرکت‌ها و افکت‌های تزئینی متوقف می‌شوند.","settings.animations.hint":"تغییر بلافاصله و بدون رفرش اعمال می‌شود.","settings.animations.systemHint":"حالت کاهش حرکت در سیستم‌عامل فعال است؛ انیمیشن‌ها تا غیرفعال شدن آن کم می‌مانند.","settings.avatar.preview":"پیش‌نمایش زنده","settings.avatar.previewHint":"تغییرات بلافاصله در پروفایل اعمال می‌شوند.","settings.avatar.reset":"بازگردانی به پیش‌فرض","settings.avatar.iconTitle":"انتخاب آواتار","settings.avatar.iconDesc":"یکی از آواتارهای آماده را انتخاب کن.","settings.avatar.bgTitle":"پس‌زمینه آواتار","settings.avatar.bgDesc":"پس‌زمینه آواتار خودکار از رنگ تأکیدی و تم روشن یا تاریک سایت ساخته می‌شود.","settings.avatar.customBg":"رنگ سفارشی","settings.avatar.choose":"انتخاب آواتار","settings.robot.enable.title":"فعال بودن ربات","settings.robot.enable.desc":"زال‌بات را در صفحه نمایش بده یا پنهان کن.","settings.robot.size.title":"اندازه ربات","settings.robot.size.desc":"اندازه تصویر زال‌بات را انتخاب کن.","settings.robot.size.small":"کوچک","settings.robot.size.medium":"متوسط","settings.robot.size.large":"بزرگ","settings.robot.bg.title":"پس‌زمینه سایت","settings.robot.bg.desc":"بین پس‌زمینه پویا و ساده یکی را انتخاب کن.","settings.robot.bg.dynamic":"پویا 🌌","settings.robot.bg.simple":"ساده ☀️","settings.robot.autotalk.title":"پیام‌های خودکار ربات","settings.robot.autotalk.desc":"ربات به‌صورت خودکار نکته بگوید.","settings.robot.talktime.title":"زمان پیام‌های ربات","settings.robot.talktime.desc":"فاصله بین پیام‌های خودکار ربات.","settings.robot.talktime.15":"هر ۱۵ ثانیه","settings.robot.talktime.30":"هر ۳۰ ثانیه","settings.robot.talktime.60":"هر ۱ دقیقه","settings.robot.talktime.120":"هر ۲ دقیقه","settings.robot.talktime.300":"هر ۵ دقیقه","settings.robot.msgtime.title":"مدت نمایش پیام ربات","settings.robot.msgtime.desc":"پیام ربات چقدر روی صفحه بماند.","settings.robot.msgtime.5":"۵ ثانیه","settings.robot.msgtime.8":"۸ ثانیه","settings.robot.msgtime.15":"۱۵ ثانیه","settings.robot.music.title":"موزیک پس‌زمینه","settings.robot.music.desc":"پخش موزیک پس‌زمینه را فعال یا غیرفعال کن.","settings.robot.skin.title":"پوسته‌های زال‌بات","settings.robot.skin.desc":"ظاهر زال‌بات را انتخاب کن.","settings.robot.skin.classic":"پوسته کلاسیک (پیش‌فرض)","settings.robot.skin.teacher":"پوسته معلم","profile.title":"پروفایل من","profile.openSettings":"تنظیمات پروفایل","profile.chat":"مکالمه با زال‌بات","profile.chatSub":"دستیار علمی هوشمند","profile.level":"سطح شما","profile.levelLabel":"سطح","profile.score":"امتیاز شما","profile.xp":"XP","profile.toNextLevel":"{percent}٪ تا سطح بعدی","profile.missionsTitle":"ماموریت‌های امروز","profile.mission":"ماموریت {n}","profile.missionDone":"1 از 1 انجام شده ✅","profile.missionTodo":"0 از 1 انجام شده","profile.noMissions":"امروز ماموریتی برای تو ثبت نشده است.","profile.statsTitle":"اطلاعات و آمار","profile.firstJoin":"اولین ورود شما","profile.firstJoinTime":"ساعت اولین ورود","profile.firstCard":"اولین شبیه‌ساز کشف شده","profile.lastCard":"آخرین شبیه‌ساز باز شده","profile.mostVisited":"بیشترین بازدید","profile.visits":"تعداد مشاهده","profile.discovered":"شبیه‌سازهای کشف شده","profile.of":"از","profile.noneOpened":"هنوز چیزی باز نشده","profile.none":"ندارد","profile.defaultName":"دانش‌آموز زال‌ورس","profile.defaultLevel":"تازه‌کار","profile.avatarAlt":"آواتار کاربر","missions.teacher.title":"🖼 مشاهده تصاویر استاد","missions.teacher.text":"یکی از تصاویر استاد را مشاهده کن","missions.news.title":"🚀 دیدن تازه‌ها","missions.news.text":"بخش تازه‌های سایت را باز کن","missions.help.title":"❓ مطالعه راهنما","missions.help.text":"راهنمای سایت را باز کن","missions.robot.title":"🤖 ملاقات با زال‌بات","missions.robot.text":"روی ربات کلیک کن","missions.favorite.title":"⭐ ساخت علاقه‌مندی","missions.favorite.text":"یک کارت را به علاقه‌مندی‌ها اضافه کن","missions.card.title":"🔬 آزمایش علمی","missions.card.text":"یک شبیه‌ساز را باز کن","missions.bio.title":"🧬 زیست‌شناس","missions.bio.text":"یک کارت زیست را باز کن","missions.chem.title":"⚗️ شیمیدان","missions.chem.text":"یک کارت شیمی را باز کن","missions.physics.title":"⚡ فیزیک‌دان","missions.physics.text":"یک کارت فیزیک را باز کن","missions.earth.title":"🌍 کاوشگر زمین","missions.earth.text":"یک کارت زمین و فضا را باز کن","achievement.missionDone":"ماموریت انجام شد!","achievement.newLevel":"🎖 سطح جدید!","achievement.levelUp":"تبریک! به سطح {level} رسیدی 🚀","achievement.teacher":"🖼 مشاهده تصاویر استاد","achievement.challengeDone":"چالش امروز انجام شد!","robot.welcome":"سلام! دوباره خوش آمدی 🤖<br>آماده‌ای امروز چیزهای جدیدی کشف کنیم؟ 🔬","robot.help":"اینجا می‌توانی نحوه استفاده از امکانات زال‌ورس را یاد بگیری 📚","robot.news":"چند قابلیت جدید به زال‌ورس اضافه شده! 🚀","robot.support":"اگر مشکلی دیدی یا پیشنهادی داشتی، خوشحال می‌شوم کمک کنم 🤖","robot.suggest.bio":"فکر کنم امروز از یکی از شبیه‌سازهای زیست خوشت بیاد 🧬","robot.suggest.chem":"امروز دوست داری یک آزمایش شیمی انجام بدی؟ ⚗️","robot.suggest.physics":"یک آزمایش فیزیک جالب منتظر توست ⚡","robot.suggest.earth":"شاید امروز سفر به زمین و فضا برات جذاب باشد 🌍","robot.suggest.other":"فکر کنم یک سر به بخش فایل‌ها و مطالب آموزشی بزنی 📚","challenge.noCard":"هنوز کارتی برای چالش امروز آماده نیست.","challenge.doneTitle":"✅ امروز این چالش را انجام دادی!","challenge.doneSub":"فردا چالش جدیدی منتظرت است 🌟","challenge.goAgain":"🔄 رفتن دوباره به شبیه‌ساز","challenge.reward":"🎁 جایزه: +۱۵۰ امتیاز","challenge.start":"🚀 شروع چالش","stats.loading":"در حال محاسبه...","stats.prefix":"این سایت از ","stats.cards":"{count} کارت","stats.and":" و بیش از ","stats.lines":"50000 خط کد","stats.suffix":" تشکیل شده است.","robot.msg.1":"آیا می‌دانستی قلب انسان در هر روز حدود ۱۰۰ هزار بار می‌تپد؟ ❤️","robot.msg.2":"بدن انسان از میلیاردها سلول ساخته شده است 🧬","robot.msg.3":"DNA اطلاعات ساخت و عملکرد موجودات زنده را ذخیره می‌کند 🧬","robot.msg.4":"نور خورشید حدود ۸ دقیقه و ۲۰ ثانیه طول می‌کشد تا به زمین برسد ☀️","robot.msg.5":"بیشتر سطح زمین را آب پوشانده، اما بیشتر این آب شور است 🌊","robot.msg.6":"مغز انسان میلیاردها سلول عصبی دارد و یکی از پیچیده‌ترین بخش‌های بدن است 🧠","robot.msg.7":"کوچک‌ترین واحد زنده بدن، سلول است و هر سلول وظیفه خاصی دارد 🔬","robot.msg.8":"گیاهان با کمک نور خورشید غذا تولید می‌کنند؛ این فرایند فتوسنتز نام دارد 🌱","robot.msg.9":"برخی فلزها وقتی با هم ترکیب شوند، آلیاژهایی با ویژگی‌های جدید می‌سازند ⚙️","robot.msg.10":"آتشفشان‌ها می‌توانند مواد درون زمین را به سطح آن بیاورند 🌋","robot.msg.11":"در زال‌ورس می‌توانی شبیه‌سازهای مختلف را امتحان کنی و فقط با خواندن یاد نگیری، بلکه آزمایش هم انجام بدهی 🔬","robot.msg.12":"می‌توانی کارت‌های مورد علاقه‌ات را با ستاره ⭐ علامت بزنی تا همیشه بالاتر نمایش داده شوند.","robot.msg.13":"با کلیک روی من 🤖 می‌توانی پروفایل خودت، امتیازها، سطح و ماموریت‌های روزانه را ببینی.","robot.msg.14":"اگر دنبال موضوع خاصی هستی، از بخش جستجو استفاده کن تا سریع‌تر پیدایش کنی 🔎","robot.msg.15":"می‌توانی از دسته‌بندی‌های زیست، شیمی، فیزیک و زمین و فضا برای پیدا کردن شبیه‌سازها استفاده کنی 🌍","robot.msg.16":"تا حالا امتحان کردی ببینی یک آلیاژ جدید چه ویژگی‌هایی دارد؟ ⚙️","robot.msg.17":"به نظرت اگر فشار زیر زمین زیاد شود چه اتفاقی برای آتشفشان می‌افتد؟ 🌋","robot.msg.18":"اگر جای یک دانشمند بودی، اول کدام شبیه‌ساز را آزمایش می‌کردی؟ 🔬","robot.msg.19":"فکر می‌کنی قلب انسان چگونه بدون توقف سال‌ها کار می‌کند؟ ❤️","robot.msg.20":"اگر دنبال یک آزمایش جالب هستی، یکی از شبیه‌سازهای علمی را امتحان کن 🔬","robot.msg.21":"فکر کنم امروز شبیه‌ساز قلب را دوست داشته باشی ❤️","robot.msg.22":"شاید ساخت یک مدار الکتریکی و روشن کردن لامپ برایت جالب باشد ⚡","robot.msg.23":"اگر به کشف بدن انسان علاقه داری، شبیه‌ساز شُش و گوارش را امتحان کن 🫁","robot.msg.24":"یک کشف علمی جدید همیشه با یک سؤال کوچک شروع می‌شود 🤔","robot.msg.25":"عالی پیش می‌روی! هر آزمایش یک قدم به دانشمند شدن نزدیک‌ترت می‌کند 🚀","robot.msg.26":"یادگیری علوم وقتی جذاب‌تر می‌شود که خودت تجربه‌اش کنی ✨","robot.msg.27":"برای یادگیری بهتر، فقط توضیحات را نخوان؛ با شبیه‌سازها آزمایش هم انجام بده 🧪","robot.msg.28":"هر کارت سایت یک موضوع علمی متفاوت دارد؛ شاید موضوع مورد علاقه‌ات را پیدا کنی 🌟","robot.msg.29":"اشتباه کردن در آزمایش‌ها بخشی از یادگیری و کشف کردن است 🧪","news.title":"🚀 تازه‌ها","news.intro":"از اولین نسخه تا امروز؛ هر نسخه چه چیز تازه‌ای به زال‌ورس اضافه کرد؟","news.v35.title":"🧩 نسخه 3.5 | شبیه‌سازهای تازه و تجربه‌ی روان‌تر","news.v35.1":"🎛️ بازطراحی پنل‌های «تنظیمات» و «پروفایل» و رفع چند باگ.","news.v35.2":"👄 اضافه شدن شبیه‌ساز جدید حلق.","news.v35.3":"🩸 شبیه‌ساز خون: خون از زخم بیرون می‌ریزد، با رسیدن پلاکت‌ها خونریزی کم می‌شود و نمایش آن در گوشی بهتر شد.","news.v35.4":"⚡ شبیه‌ساز مدار: گرافیک تازه بدون ایموجی؛ لامپ بدون مقاومت نور خیلی زیاد می‌دهد و با مقاومت نور عادی با نوسان کم؛ قطعه‌ها و سیم‌ها دیگر روی هم نمی‌افتند.","news.v35.5":"🏞️ اضافه شدن شبیه‌ساز جدید سفره‌ی زیرزمینی.","news.v35.6":"🧪 اصلاح جهت جدول مندلیف.","news.v35.7":"🧍 اضافه شدن شبیه‌ساز جدید بدن با نمایش همه‌ی دستگاه‌های بدن.","news.v35.8":"📂 بهبود کارت مدار.","news.v35.9":"📱 بهینه‌سازی نمایش سایت در گوشی‌های موبایل.","news.v34.title":"🏞️ نسخه 3.4 | رودخانه، غار و دنیای زمین","news.v34.1":"🏞️ اضافه شدن شبیه‌ساز جدید رودخانه با نمایش جریان آب و فرسایش.","news.v34.2":"🕳️ اضافه شدن شبیه‌ساز جدید غار با نمایش تشکیل استالاکتیت و استالاگمیت.","news.v34.3":"📱 بهینه‌سازی شبیه‌سازهای جدید برای نمایش بهتر در گوشی‌های موبایل.","news.v33.title":"🔬 نسخه 3.3 | آزمایشگاه‌های دقیق‌تر و گرافیک تازه","news.v33.1":"🔢 اصلاح نام و شماره‌ی آیکون‌های همه‌ی کارت‌ها برای نمایش درست و یکپارچه.","news.v33.2":"🗂️ بهبود ساختار فایل‌های پروژه.","news.v33.3":"🔬 اضافه شدن شبیه‌ساز جدید فیبر نوری با محتوای آموزشی و گرافیک اختصاصی.","news.v33.4":"🌋 ارتقای شبیه‌ساز آتشفشان با گرافیک سه‌بعدی و جلوه‌های بصری بهتر.","news.v33.5":"🌡️ توسعه‌ی شبیه‌ساز دماسنج با دماسنج‌های جدید و جلوه‌های گرافیکی بهتر.","news.v33.6":"⚡ گسترش شبیه‌ساز انرژی با موارد و آیتم‌های آموزشی بیشتر.","news.v33.7":"🌌 بهبود شبیه‌ساز فضا از نظر گرافیک، اطلاعات علمی و محتوای آموزشی.","news.v33.8":"🔥 ارتقای جلوه‌های بصری و ظاهر شبیه‌ساز گرما.","news.v33.9":"🫀 دقیق‌تر شدن ساختار و شکل‌های نمایشی در شبیه‌ساز گوارش.","news.v33.10":"🧪 بهبود گرافیک و رابط کاربری شبیه‌ساز ابزارهای علمی.","news.v33.11":"💡 ارتقای جلوه‌های بصری و گرافیک شبیه‌ساز نور.","news.v33.12":"📱 بهینه‌سازی کارت‌ها و شبیه‌سازهای به‌روزشده برای نمایش بهتر و اجرای روان‌تر در گوشی‌های موبایل.","news.v32.title":"🧠 نسخه 3.2 | بدن انسان و آزمایشگاه‌های بازسازی‌شده","news.v32.1":"🧠 اضافه شدن پنج شبیه‌ساز آموزشی جدید شامل مغز، بینی، گوش، زبان و اسکلت انسان؛ همراه با نمایش ساختار اندام‌ها و آزمایش‌های تعاملی.","news.v32.2":"👁️ بازسازی گسترده‌ی شبیه‌ساز چشم و ارتقای شبیه‌سازهای قلب، اتم سه‌بعدی، میکروسکوپ و یاخته.","news.v32.3":"🌧️ گسترش شبیه‌ساز چرخه‌ی آب با بررسی بارش، رواناب، نفوذ آب در خاک و تغییر سطح ایستابی.","news.v32.4":"🌡️ بازطراحی آزمایشگاه دما با ابزارهای اندازه‌گیری مختلف و افزودن امکانات تازه به آزمایشگاه‌های نیرو و شناوری.","news.v32.5":"🤖 اضافه شدن صفحه‌ی مستقل گفت‌وگو با زال‌بات، با پشتیبانی از پوسته‌های مختلف و هماهنگی با تم روز و شب.","news.v32.6":"🎯 اضافه شدن چالش روزانه با انتخاب خودکار شبیه‌ساز و دریافت امتیاز تشویقی.","news.v32.7":"🌌 بهبود جلوه‌های بصری صفحه‌ی اصلی: ابرهای پویا، ستاره‌های چندلایه، شهاب‌های شبانه و آیکون‌های علمی تصادفی.","news.v32.8":"🗂️ بازسازی ساختار پوشه‌های پروژه، یکپارچه‌سازی مسیر فایل‌ها و انگلیسی‌سازی نام فایل‌های تصاویر ربات و موسیقی.","news.v31.title":"🚀 نسخه 3.1 | موشک و پوسته‌ی تازه‌ی زال‌بات","news.v31.1":"🚀 اضافه شدن کارت جدید «موشک» برای آشنایی با ساختار موشک و نحوه‌ی کار آن.","news.v31.2":"🤖 اضافه شدن پوسته‌ی جدید «معلم» برای زال‌بات، با ظاهری آموزشی و متفاوت.","news.v30.title":"💎 نسخه 3.0 | گسترش آزمایشگاه علمی","news.v30.1":"📚 اضافه شدن کارت «مقالات علمی» و گسترش محتوای آموزشی سایت؛ این بخش اکنون <strong>۱۹ مقاله</strong> علمی و آموزشی دارد.","news.v30.2":"💎 اضافه شدن کارت «کانی‌ها» برای آشنایی با کانی‌ها، ویژگی‌ها و آزمایش‌های آن‌ها.","news.v30.3":"🧲 اضافه شدن کارت «آهنربا» برای بررسی قطب‌های آهنربا و مشاهده و آزمایش میدان مغناطیسی.","news.v30.4":"🧪 اضافه شدن کارت «آزمایشگاه مواد» برای انجام آزمایش‌های مختلف با مواد و مشاهده‌ی نتیجه‌ی ترکیب و تغییر آن‌ها.","news.v30.5":"💡 اضافه شدن کارت «آزمایش نور» برای بررسی پدیده‌هایی مانند بازتاب، شکست، عبور نور، عدسی و تغییر مسیر نور.","news.v30.6":"🗑️ حذف شدن کارت «بانک فایل‌ها» به دلیل حجم زیاد فایل‌ها و جلوگیری از سنگین شدن و کند شدن سایت.","news.v30.7":"🎨 بهبود ظاهر کارت‌ها، صفحات و بخش‌های مختلف سایت برای رابط کاربری منظم‌تر و حرفه‌ای‌تر.","news.v30.8":"🐛 رفع باگ‌های جزئی و اصلاح مشکلات کوچک شبیه‌سازها، کارت‌ها و بخش‌های مختلف سایت.","news.v30.9":"🌐 اضافه شدن پروژه به صفحه‌ی GitHub توسعه‌دهنده برای دسترسی عمومی‌تر و مشاهده‌ی روند توسعه:<br><br><a class=\"github-link\" href=\"https://github.com/AAliZal\" target=\"_blank\" rel=\"noopener noreferrer\">🔗 مشاهده‌ی پروژه در GitHub</a>","news.v20.title":"🤖 نسخه 2.0 | نسخه‌ی هوشمند و تعاملی","news.v20.1":"🧬 بهبود شبیه‌ساز مولکول: حذف مولکول‌های اضافی، نمایش نام مولکول و درصد ترکیب عناصر، و مشخص شدن اتم‌های استفاده‌شده با علامت تأیید ✅.","news.v20.2":"⚙️ بهبود سیستم آلیاژها، حذف تشخیص‌های اشتباه و دقیق‌تر شدن بررسی ترکیب فلزات.","news.v20.3":"🧪 اصلاح اطلاعات جدول مندلیف و بهتر شدن توضیحات کارت‌های آموزشی.","news.v20.4":"📝 اضافه شدن توضیحات کامل‌تر برای کارت‌ها و پنل توضیحات در شبیه‌سازهای گوارش و کشتی.","news.v20.5":"❤️ اضافه شدن ضربان قلب خودکار و باز و بسته شدن دریچه‌های میترال و سه‌لختی در شبیه‌ساز قلب.","news.v20.6":"🧩 اضافه شدن کارت‌های جدید و گسترش مجموعه‌ی شبیه‌سازهای علمی:<br>🌬️ شُش، 🌌 فضا، 🧪 آزمایشگاه شیمی، 🌋 آتشفشان، 🩸 خون، 💡 مدار، 🔭 شگفتی‌های علم، 🔬 کشف‌های علمی","news.v20.7":"🗂️ اضافه شدن فایل‌های جدید به بانک فایل‌ها و مرتب‌سازی ساختار پوشه‌های پروژه.","news.v20.8":"🧭 اضافه شدن نوار اصلی سایت برای دسترسی سریع‌تر به بخش‌های مختلف.","news.v20.9":"🗂️ دسته‌بندی کارت‌ها در گروه‌های زیست، شیمی، فیزیک، زمین و فضا و غیره.","news.v20.10":"🔍 اضافه شدن جستجو با کلمات کلیدی مخصوص هر کارت برای پیدا کردن سریع‌تر مطالب.","news.v20.11":"📦 حذف فایل کامل پروژه از بانک فایل‌ها به دلیل حجم بالا و جلوگیری از اختلال در سایت.","news.v20.12":"⭐ اضافه شدن علاقه‌مندی‌ها با ستاره روی کارت‌ها؛ کارت‌های مورد علاقه بالای لیست قرار می‌گیرند و می‌توان آن‌ها را فعال یا غیرفعال کرد.","news.v20.13":"🌤️ اضافه شدن پس‌زمینه‌ی پویا شامل خورشید، ماه، ستاره‌ها، ابرها و شهاب‌ها، با امکان انتخاب بین پس‌زمینه‌ی پویا و ساده از تنظیمات.","news.v20.14":"🌓 بهبود تم روشن و تاریک و ذخیره‌ی آخرین حالت انتخاب‌شده‌ی کاربر.","news.v20.15":"🤖 اضافه شدن زال‌بات با قابلیت تغییر حالت، واکنش به کارت‌ها، پیام‌های خودکار و هماهنگی با تم روز و شب.","news.v20.16":"🎛️ اضافه شدن تنظیمات زال‌بات: فعال یا غیرفعال کردن ربات، تغییر اندازه، تنظیم پس‌زمینه و شخصی‌سازی ربات.","news.v20.17":"👤 اضافه شدن پروفایل کاربر؛ با کلیک روی زال‌بات می‌توان سطح، امتیاز، تعداد شبیه‌سازهای کشف‌شده، آمار فعالیت‌ها و ماموریت‌های روزانه را دید.","news.v20.18":"🎯 اضافه شدن ماموریت‌های روزانه با انتخاب تصادفی و دریافت امتیاز، همراه با پیام موفقیت پس از انجام هر ماموریت.","news.v20.19":"🧠 زال‌بات رفتار شما را بررسی می‌کند و بر اساس علاقه‌مندی‌هایتان کارت‌های مرتبط را پیشنهاد می‌دهد.","news.v10.title":"🌱 نسخه 1.0 | آغاز زال‌ورس","news.v10.1":"🌱 ایجاد اولین نسخه‌ی سایت با هدف آموزش علوم به‌صورت تعاملی و جذاب.","news.v10.2":"🏠 طراحی صفحه‌ی اصلی (لابی) و کارت‌های آموزشی برای ورود به شبیه‌سازها.","news.v10.3":"🧰 اضافه شدن اولین مجموعه‌ی شبیه‌سازها:","news.v10.4":"🔬 میکروسکوپ","news.v10.5":"🧪 جدول ۱۱۸ عنصر شیمیایی","news.v10.6":"📂 بانک فایل‌ها","news.v10.7":"⚙️ آلیاژ","news.v10.8":"⚛️ اتم","news.v10.9":"💧 چرخه‌ی آب","news.v10.10":"🌡️ دماسنج","news.v10.11":"⚡ انرژی‌ها","news.v10.12":"❤️ قلب","news.v10.13":"🧬 مولکول","news.v10.14":"🧰 ابزارهای علمی","news.v10.15":"🔌 رسانایی","news.v10.16":"🦠 یاخته","news.v10.17":"🍎 گوارش","news.v10.18":"🚢 کشتی","news.v10.19":"🔍 اضافه شدن جستجوی ساده برای پیدا کردن کارت‌ها.","news.v10.20":"📁 ایجاد ساختار اولیه‌ی فایل‌ها و صفحات سایت.","news.v10.21":"ℹ️ اضافه شدن بخش‌های اولیه‌ی «درباره سایت»، «راهنما» و «پشتیبانی».","news.v10.22":"🚀 ساخت پایه‌ی اولیه‌ی یک محیط آموزشی که بعدها به نسخه‌ی هوشمند و تعاملی تبدیل شد."}};

// ---------- safe storage helpers ----------
function zvSafeGet(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
}
function zvSafeSet(key, value) {
    try { localStorage.setItem(key, value); return true; } catch (e) { return false; }
}
function zvSafeJSON(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        if (!raw) return fallback;
        const parsed = JSON.parse(raw);
        return (parsed === null || parsed === undefined) ? fallback : parsed;
    } catch (e) { return fallback; }
}
function zvEscapeHTML(value) {
    return String(value === null || value === undefined ? "" : value).replace(/[&<>"']/g, c => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[c]));
}

// ---------- settings state (one central store, independent fields) ----------
function zvIsHex(value) {
    return typeof value === "string" && /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(value.trim());
}
function zvNormalizeHex(value) {
    let c = value.trim().toLowerCase();
    if (c.length === 4) c = "#" + c[1] + c[1] + c[2] + c[2] + c[3] + c[3];
    return c;
}
function zvLoadSettings() {
    const raw = zvSafeJSON(ZV_STORAGE_KEY, {});
    const out = {
        accent: ZV_DEFAULTS.accent,
        animations: ZV_DEFAULTS.animations,
        avatar: { icon: ZV_DEFAULTS.avatar.icon }
    };
    if (!raw || typeof raw !== "object") return out;
    if (zvIsHex(raw.accent)) out.accent = zvNormalizeHex(raw.accent);
    if (typeof raw.animations === "boolean") out.animations = raw.animations;
    if (raw.avatar && typeof raw.avatar === "object") {
        if (ZV_AVATARS.some(a => a.id === raw.avatar.icon)) out.avatar.icon = raw.avatar.icon;
    }
    return out;
}
let zvSettings = zvLoadSettings();
function zvSaveSettings() {
    zvSafeSet(ZV_STORAGE_KEY, JSON.stringify(zvSettings));
}

// ---------- i18n ----------
function zvLookup(lang, key) {
    const pack = TRANSLATIONS[lang];
    if (!pack || !Object.prototype.hasOwnProperty.call(pack, key)) return undefined;
    return pack[key];
}
function t(key, fallback, vars) {
    let value = zvLookup("fa", key);
    if (value === undefined) value = (typeof fallback === "string" ? fallback : key);
    if (vars && typeof value === "string") {
        value = value.replace(/\{(\w+)\}/g, (m, name) => (vars[name] !== undefined ? vars[name] : m));
    }
    return value;
}
function applyTranslations(root) {
    const scope = root || document;
    scope.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        const finalValue = zvLookup("fa", key);
        if (finalValue !== undefined) el.textContent = finalValue;
    });
    scope.querySelectorAll("[data-i18n-html]").forEach(el => {
        const key = el.getAttribute("data-i18n-html");
        const finalValue = zvLookup("fa", key);
        if (finalValue !== undefined) el.innerHTML = finalValue;
    });
    scope.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
        const key = el.getAttribute("data-i18n-placeholder");
        const finalValue = zvLookup("fa", key);
        if (finalValue !== undefined) el.setAttribute("placeholder", finalValue);
    });
    scope.querySelectorAll("[data-i18n-title]").forEach(el => {
        const key = el.getAttribute("data-i18n-title");
        const finalValue = zvLookup("fa", key);
        if (finalValue !== undefined) el.setAttribute("title", finalValue);
    });
    scope.querySelectorAll("[data-i18n-aria]").forEach(el => {
        const key = el.getAttribute("data-i18n-aria");
        const finalValue = zvLookup("fa", key);
        if (finalValue !== undefined) el.setAttribute("aria-label", finalValue);
    });
}
function applyLanguage() {
    const html = document.documentElement;
    html.lang = "fa";
    html.dir = "rtl";
    document.title = "ZalVerse | زال‌ورس";
    applyTranslations(document);
    const search = document.getElementById("searchInput");
    if (search) search.dir = "rtl";
    try { renderSettingsUI(); } catch (e) {}
    if (typeof zvUpdateStats === "function") {
        try { zvUpdateStats(); } catch (e) {}
    }
    if (typeof showUserProfile === "function") {
        try { showUserProfile(); } catch (e) {}
    }
    if (typeof filterCards === "function") {
        try { filterCards(); } catch (e) {}
    }
}

// ---------- accent color ----------
function zvHexToRgb(hex) {
    const h = zvNormalizeHex(hex).slice(1);
    return { r: parseInt(h.slice(0, 2), 16), g: parseInt(h.slice(2, 4), 16), b: parseInt(h.slice(4, 6), 16) };
}
function zvRelLum(hex) {
    const { r, g, b } = zvHexToRgb(hex);
    const f = c => { c /= 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}
function zvContrastRatio(a, b) {
    const la = zvRelLum(a), lb = zvRelLum(b);
    return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}
function zvMix(hex, targetHex, amount) {
    const a = zvHexToRgb(hex), b = zvHexToRgb(targetHex);
    const mix = (x, y) => Math.round(x + (y - x) * amount);
    const toHex = v => v.toString(16).padStart(2, "0");
    return "#" + toHex(mix(a.r, b.r)) + toHex(mix(a.g, b.g)) + toHex(mix(a.b, b.b));
}
function zvEnsureContrastText(color, bg, minRatio) {
    let result = color;
    const toward = zvRelLum(bg) < 0.5 ? "#ffffff" : "#000000";
    for (let i = 0; i < 20 && zvContrastRatio(result, bg) < minRatio; i++) {
        result = zvMix(result, toward, 0.14);
    }
    return result;
}
function applyAccent(color, persist) {
    if (!zvIsHex(color)) color = ZV_DEFAULTS.accent;
    color = zvNormalizeHex(color);
    zvSettings.accent = color;
    if (persist !== false) zvSaveSettings();
    const root = document.documentElement;
    const dark = document.body.getAttribute("data-theme") === "dark" || document.body.classList.contains("night");
    const bg = dark ? "#000000" : "#ffffff";
    let contrast = zvContrastRatio("#101114", color) > zvContrastRatio("#ffffff", color) ? "#101114" : "#ffffff";
    const accentText = zvEnsureContrastText(color, dark ? "#1c1c1e" : "#ffffff", 4.5);
    const rgb = zvHexToRgb(color);
    root.style.setProperty("--accent", color);
    if (document.body) document.body.style.setProperty("--accent", color);
    root.style.setProperty("--accent-contrast", contrast);
    root.style.setProperty("--accent-text", accentText);
    root.style.setProperty("--accent-rgb", rgb.r + ", " + rgb.g + ", " + rgb.b);
    root.style.setProperty("--accent-soft", "rgba(" + rgb.r + ", " + rgb.g + ", " + rgb.b + ", 0.18)");
    root.style.setProperty("--accent-border", "rgba(" + rgb.r + ", " + rgb.g + ", " + rgb.b + ", 0.45)");
    const custom = document.getElementById("accentCustom");
    if (custom) custom.value = color;
    updateAccentUI();
}
function updateAccentUI() {
    document.querySelectorAll("#accentPresets [data-accent]").forEach(btn => {
        const active = zvNormalizeHex(btn.dataset.accent) === zvSettings.accent;
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
}

// ---------- animations ----------
const zvMotionQuery = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
function zvSystemReducedMotion() {
    return !!(zvMotionQuery && zvMotionQuery.matches);
}
function zvMotionEnabled() {
    return zvSettings.animations && !zvSystemReducedMotion();
}
function zvScrollBehavior() {
    return zvMotionEnabled() ? "smooth" : "auto";
}
function applyAnimations(enabled, persist) {
    if (typeof enabled !== "boolean") enabled = zvSettings.animations;
    zvSettings.animations = enabled;
    if (persist !== false) zvSaveSettings();
    const systemReduced = zvSystemReducedMotion();
    const off = !enabled || systemReduced;
    document.documentElement.classList.toggle("anim-off", off);
    document.documentElement.dataset.animations = enabled ? "on" : "off";
    const toggle = document.getElementById("animationsToggle");
    if (toggle) toggle.checked = enabled;
    const hint = document.getElementById("animationsHint");
    if (hint) hint.textContent = systemReduced ? t("settings.animations.systemHint") : t("settings.animations.hint");
}

// ---------- avatar ----------
function zvGetAvatar() {
    const av = zvSettings.avatar;
    const icon = av && typeof av === "object" ? av.icon : undefined;
    return { icon: ZV_AVATARS.some(a => a.id === icon) ? icon : ZV_DEFAULTS.avatar.icon };
}
function zvAvatarImage(item) {
    return '<img class="zv-avatar-img" src="' + item.src + '" alt="" loading="lazy" onerror="this.style.display=\'none\';var g=this.nextElementSibling;if(g)g.style.display=\'block\';">';
}
function zvAvatarGlyph(item) {
    return '<span class="zv-avatar-glyph" style="display:none">' + item.emoji + '</span>';
}
function zvAvatarMarkup(extraClass) {
    const av = zvGetAvatar();
    const item = ZV_AVATARS.find(a => a.id === av.icon) || ZV_AVATARS[0];
    return '<span class="zv-avatar ' + (extraClass || "") + '" role="img" aria-label="' + zvEscapeHTML(t("profile.avatarAlt")) + '">' + zvAvatarImage(item) + zvAvatarGlyph(item) + '</span>';
}
function applyAvatar(next, persist) {
    const current = zvGetAvatar();
    const icon = next && next.icon !== undefined ? next.icon : current.icon;
    zvSettings.avatar = {
        icon: ZV_AVATARS.some(a => a.id === icon) ? icon : ZV_DEFAULTS.avatar.icon
    };
    if (persist !== false) zvSaveSettings();
    updateAvatarUI();
    if (typeof showUserProfile === "function") {
        try { showUserProfile(); } catch (e) {}
    }
}
function updateAvatarUI() {
    const av = zvGetAvatar();
    const preview = document.getElementById("avatarPreview");
    if (preview) preview.innerHTML = zvAvatarMarkup("avatar-preview-badge");
    document.querySelectorAll("#avatarOptions [data-avatar-icon]").forEach(btn => {
        const active = btn.dataset.avatarIcon === av.icon;
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
}

// ---------- settings UI rendering ----------
function renderSettingsUI() {
    const settings = zvSettings;

    const accentBox = document.getElementById("accentPresets");
    if (accentBox) {
        accentBox.innerHTML = ZV_ACCENT_PRESETS.map(p => {
            const label = zvEscapeHTML(t("settings.accent." + p.id));
            const active = settings.accent === p.color;
            return '<button type="button" class="accent-swatch' + (active ? " active" : "") + '" data-accent="' + p.color + '" style="--swatch:' + p.color + '" title="' + label + '" aria-label="' + label + '" aria-pressed="' + (active ? "true" : "false") + '"><span class="accent-swatch-check">✓</span></button>';
        }).join("");
    }

    const avatarBox = document.getElementById("avatarOptions");
    if (avatarBox) {
        const av = zvGetAvatar();
        avatarBox.innerHTML = ZV_AVATARS.map(a => {
            const active = a.id === av.icon;
            return '<button type="button" class="avatar-option' + (active ? " active" : "") + '" data-avatar-icon="' + a.id + '" title="' + zvEscapeHTML(t("settings.avatar.choose")) + '" aria-label="' + zvEscapeHTML(t("settings.avatar.choose")) + '" aria-pressed="' + (active ? "true" : "false") + '"><span>' + zvAvatarImage(a) + zvAvatarGlyph(a) + '</span></button>';
        }).join("");
    }

    const themeLabel = document.getElementById("settingsThemeLabel");
    if (themeLabel) {
        const dark = document.body.getAttribute("data-theme") === "dark";
        themeLabel.textContent = dark ? t("settings.theme.light") : t("settings.theme.dark");
    }

    const animToggle = document.getElementById("animationsToggle");
    if (animToggle) animToggle.checked = settings.animations;
    const hint = document.getElementById("animationsHint");
    if (hint) hint.textContent = zvSystemReducedMotion() ? t("settings.animations.systemHint") : t("settings.animations.hint");

    updateAvatarUI();
    updateAccentUI();
}

// ---------- settings events ----------
let zvSettingsUIReady = false;
function openSettingsTab(tabName) {
    const modal = document.getElementById("robotSettings");
    if (!modal) return;
    modal.querySelectorAll(".settings-tab").forEach(btn => {
        const active = btn.dataset.settingsTab === tabName;
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-selected", active ? "true" : "false");
    });
    modal.querySelectorAll(".settings-panel").forEach(panel => {
        panel.classList.toggle("active", panel.dataset.panel === tabName);
    });
    renderSettingsUI();
}
function initSettingsUI() {
    if (zvSettingsUIReady) return;
    const modal = document.getElementById("robotSettings");
    if (!modal) return;
    zvSettingsUIReady = true;

    modal.querySelectorAll(".settings-tab").forEach(btn => {
        btn.addEventListener("click", () => openSettingsTab(btn.dataset.settingsTab));
    });

    const accentBox = document.getElementById("accentPresets");
    if (accentBox) {
        accentBox.addEventListener("click", e => {
            const btn = e.target.closest("[data-accent]");
            if (btn) applyAccent(btn.dataset.accent, true);
        });
    }
    const accentCustom = document.getElementById("accentCustom");
    if (accentCustom) {
        accentCustom.addEventListener("input", e => applyAccent(e.target.value, true));
    }

    const animToggle = document.getElementById("animationsToggle");
    if (animToggle) {
        animToggle.addEventListener("change", e => applyAnimations(e.target.checked, true));
    }

    const avatarBox = document.getElementById("avatarOptions");
    if (avatarBox) {
        avatarBox.addEventListener("click", e => {
            const btn = e.target.closest("[data-avatar-icon]");
            if (btn) applyAvatar({ icon: btn.dataset.avatarIcon }, true);
        });
    }
    const resetBtn = document.getElementById("avatarResetBtn");
    if (resetBtn) {
        resetBtn.addEventListener("click", () => applyAvatar({ icon: ZV_DEFAULTS.avatar.icon }, true));
    }

    renderSettingsUI();

    if (zvMotionQuery) {
        const onMotionChange = () => applyAnimations(zvSettings.animations, false);
        if (zvMotionQuery.addEventListener) zvMotionQuery.addEventListener("change", onMotionChange);
        else if (zvMotionQuery.addListener) zvMotionQuery.addListener(onMotionChange);
    }
}
function openUserSettings() {
    openSettingsTab("avatar");
    if (typeof openRobotSettings === "function") openRobotSettings();
}

// ---------- apply saved settings on load ----------
applyLanguage();
applyAnimations(zvSettings.animations, false);
document.addEventListener("DOMContentLoaded", () => {
    initSettingsUI();
    applyAccent(zvSettings.accent, false);
});
// the script is at the end of body, so elements already exist
if (document.readyState === "interactive" || document.readyState === "complete") {
    initSettingsUI();
    applyAccent(zvSettings.accent, false);
}




// ================================
// PROFILE MODAL
// ================================

const profileModal = document.getElementById("profileModal");

const logo = document.querySelector(".logo-fixed");
const closeBtn = document.querySelector(".close-btn");


if(logo){

logo.onclick = () => {

    profileModal.style.display = "flex";

};

}


if(closeBtn){

closeBtn.onclick = () => {

    profileModal.style.display = "none";

};

}


window.addEventListener("click",e=>{

    if(e.target === profileModal){

        profileModal.style.display="none";

    }

});


// ================================
// IMAGE GALLERY ZOOM
// ================================


const gallery = document.getElementById("GG");


if(gallery){

gallery.addEventListener("click",function(e){


if(e.target.tagName !== "IMG") return;



let overlay=document.createElement("div");


overlay.style.cssText=`

position:fixed;
inset:0;
background:rgba(0,0,0,.95);
display:flex;
justify-content:center;
align-items:center;
z-index:999999;

`;



let img=document.createElement("img");


img.src=e.target.src;


img.style.cssText=`

max-width:95%;
max-height:95%;
object-fit:contain;

`;



let close=document.createElement("button");


close.innerHTML="✕";


close.style.cssText=`

position:absolute;
top:15px;
right:15px;
width:45px;
height:45px;
border:none;
border-radius:50%;
font-size:24px;
cursor:pointer;
background:white;
color:black;

`;



close.onclick=()=>{

document.body.removeChild(overlay);

};



overlay.onclick=(event)=>{


if(event.target===overlay){

document.body.removeChild(overlay);

}


};



overlay.append(img,close);

document.body.appendChild(overlay);

if(localStorage.getItem("mission_teacher")!=="done"){


checkMission("teacher");

showAchievement(t("achievement.missionDone"), t("achievement.teacher"), 20);


}

});


}



// ================================
// THEME SYSTEM
// ================================


const themeBtn=document.getElementById("themeBtn");



function updateThemeIcon(){


if(!themeBtn) return;



if(document.body.getAttribute("data-theme")==="dark"){

document.body.classList.add("night");
themeBtn.innerHTML="☀️";


}else{


themeBtn.innerHTML="🌓";


}


}



function toggleTheme(){


if(document.body.getAttribute("data-theme")==="dark"){


document.body.removeAttribute("data-theme");

document.body.classList.remove("night");

localStorage.setItem("theme","light");


}else{


document.body.setAttribute("data-theme","dark");

document.body.classList.add("night");

localStorage.setItem("theme","dark");


}


updateThemeIcon();

updateRobotTheme();

applyAccent(zvSettings.accent, false);

renderSettingsUI();

}

if(themeBtn){

themeBtn.onclick=toggleTheme;

}




const savedTheme=localStorage.getItem("theme");



if(savedTheme==="dark"){


document.body.setAttribute("data-theme","dark");


}



updateThemeIcon();
// ================================
// SEARCH SYSTEM
// ================================

let currentCategory = "all";
function setCategory(category,btn){

    currentCategory=category;

    document.querySelectorAll(".category-btn")
    .forEach(b=>b.classList.remove("active"));

    btn.classList.add("active");

    filterCards();

}
function filterCards(){


const input=document
.getElementById("searchInput")
.value
.trim()
.toLowerCase();



const cards=document.querySelectorAll(".card");


cards.forEach(card=>{

let categoryMatch =
currentCategory === "all" ||
card.dataset.category === currentCategory;

const title=card.querySelector("h3")?.innerText.toLowerCase() || "";

const desc=card.querySelector("p")?.innerText.toLowerCase() || "";


const keywords=(card.dataset.keywords || "")
.toLowerCase();



const allText =
title + " " +
desc + " " +
keywords;



if(allText.includes(input) && categoryMatch){

card.classList.remove("hidden");


}else{


card.classList.add("hidden");


}



});



}




// اتصال جستجو

const searchInput=document.getElementById("searchInput");


if(searchInput){


searchInput.addEventListener("keyup",filterCards);


}





// ================================
// FOCUS SEARCH
// ================================


function focusSearch(){


const input=document.getElementById("searchInput");



if(!input) return;



input.focus();



input.scrollIntoView({

behavior: zvScrollBehavior(),

block:"center"

});


}





// ================================
// POPUP MODALS
// ================================


function openAbout(){


const modal=document.getElementById("profileModal");


if(modal){

modal.style.display="flex";

}


}

function openHelp(){


const modal=document.getElementById("helpModal");


if(modal){

modal.style.display="flex";


robotSpeak(t("robot.help"), "راهنما");


}


checkMission("help");

}



function openNews(){


const modal=document.getElementById("newsModal");


if(modal){

modal.style.display="flex";

}

robotSpeak(t("robot.news"), "مشتاق");


checkMission("news");
}



function openSupport(){


const modal=document.getElementById("supportModal");


if(modal){

modal.style.display="flex";

}

robotSpeak(t("robot.support"), "دوستانه");
}





// ================================
// CLOSE MODAL
// ================================


function closeModal(id){


const modal=document.getElementById(id);



if(modal){


modal.style.display="none";


}


}





// ================================
// CLOSE POPUP BY CLICK OUTSIDE
// ================================


window.addEventListener("click",e=>{


document.querySelectorAll(".popup-modal")
.forEach(modal=>{


if(e.target===modal){


modal.style.display="none";


}


});



});






// ================================
// ESC KEY CLOSE
// ================================


document.addEventListener("keydown",e=>{


if(e.key==="Escape"){



document.querySelectorAll(".popup-modal")
.forEach(modal=>{


modal.style.display="none";


});



if(profileModal){


profileModal.style.display="none";


}



}



});





// ================================
// RANDOM SIMULATOR
// ================================


function randomSimulator(){



const cards=[
...document.querySelectorAll(".card")
];



if(cards.length===0) return;



const card=
cards[
Math.floor(Math.random()*cards.length)
];



card.scrollIntoView({


behavior: zvScrollBehavior(),

block:"center"


});



card.style.transform="scale(1.05)";


card.style.boxShadow=
"0 0 35px rgba(10,132,255,.45)";



setTimeout(()=>{


card.style.transform="";

card.style.boxShadow="";



},1500);



}
 // ================================
// SITE STATISTICS
// ================================


const cardCount =
document.querySelectorAll(".card").length;


const statsText =
document.getElementById("statsText");


function zvUpdateStats(){

    const statsEl = document.getElementById("statsText");

    if(!statsEl) return;

    const count = document.querySelectorAll(".card").length;

    statsEl.innerHTML = `${t("stats.prefix")}<span class="highlight">${zvEscapeHTML(t("stats.cards", null, {count: count}))}</span>${t("stats.and")}<span class="highlight">${zvEscapeHTML(t("stats.lines"))}</span>${t("stats.suffix")}`;

}
zvUpdateStats();


// ================================
// PAGE LOAD SETTINGS
// ================================


window.addEventListener("load",()=>{


// بروزرسانی آیکون تم

updateThemeIcon();



// حذف حالت اضافه هنگام لود

document.body.style.opacity="1";



});






// ================================
// NAVBAR SUPPORT
// ================================


// رفتن به بخش اصلی

function goHome(){


window.scrollTo({

top:0,

behavior: zvScrollBehavior()

});


}





// رفتن به جستجو

function goSearch(){


const search =
document.getElementById("searchInput");



if(search){


search.focus();



search.scrollIntoView({

behavior: zvScrollBehavior(),

block:"center"

});


}



}







// ================================
// PREVENT ERRORS
// ================================


// اگر بعضی مودال ها وجود نداشتند
// سایت خطا ندهد


const safeElements=[

"profileModal",

"helpModal",

"newsModal",

"supportModal",

"themeBtn",

"searchInput",

"statsText"

];



safeElements.forEach(id=>{


const element=document.getElementById(id);



if(!element){


console.log(
"Element not found:",
id
);


}



});






// ================================
// CARD HOVER EFFECT
// ================================


document.querySelectorAll(".card")
.forEach(card=>{



card.addEventListener("mouseenter",()=>{


card.style.zIndex="5";


});




card.addEventListener("mouseleave",()=>{


card.style.zIndex="";


});



});






// ================================
// INITIALIZE
// ================================



document.addEventListener("DOMContentLoaded",()=>{


updateThemeIcon();


});




// =============================
// علاقه مندی ها
// =============================
let originalOrder = [...document.querySelectorAll(".card")];
let favorites = JSON.parse(localStorage.getItem("favorites")) || [];


// ساخت ستاره برای کارت ها

document.querySelectorAll(".card").forEach(card => {


    let star = document.createElement("span");

    star.className = "favorite-star";

    star.innerHTML = "☆";


    let link = card.getAttribute("href");


    // بررسی ذخیره قبلی

    if(favorites.includes(link)){

        star.innerHTML = "★";

        star.classList.add("active");

    }



    star.onclick = function(e){

        e.preventDefault();
        e.stopPropagation();

        toggleFavorite(card, star);

    };


    card.appendChild(star);


});





function toggleFavorite(card, star){

    let link = card.getAttribute("href");


    if(favorites.includes(link)){

        favorites = favorites.filter(item => item !== link);

        star.innerHTML = "☆";
        star.classList.remove("active");

        sessionStorage.setItem("scrollY", window.scrollY);
        location.reload();
    }
    else{

        favorites.push(link);

        star.innerHTML = "★";
        star.classList.add("active");

    }
    checkMission("favorite");

    localStorage.setItem(
        "favorites",
        JSON.stringify(favorites)
    );


// فقط وقتی ستاره اضافه شد کارت را بالا بیاور
if(favorites.includes(link)){
    setTimeout(()=>{
        moveFavoritesTop();
    },10);
}

}




// آوردن علاقه مندی ها به اول
function moveFavoritesTop(){

    let grid = document.getElementById("mainGrid");

    let cards = [...grid.querySelectorAll(".card")];


    cards.sort((a,b)=>{

        let aFav = favorites.includes(a.getAttribute("href"));
        let bFav = favorites.includes(b.getAttribute("href"));


        return Number(bFav) - Number(aFav);

    });


    cards.forEach(card=>{
        grid.appendChild(card);
    });

}
moveFavoritesTop();
window.addEventListener("load", () => {

    const y = sessionStorage.getItem("scrollY");

    if (y !== null) {
        window.scrollTo(0, Number(y));
        sessionStorage.removeItem("scrollY");
    }

});


// =============================
// SKY ON / OFF
// =============================


function toggleSky(mode){


if(mode==="simple"){

document.body.classList.add("simple-sky");

localStorage.setItem(
"skyMode",
"simple"
);


}
else{


document.body.classList.remove("simple-sky");


localStorage.setItem(
"skyMode",
"dynamic"
);


}


}








            // =============================
            //           ZALBOT
            // =============================

let currentRobotSkin = localStorage.getItem("robotSkin") || "skin_classic";
let robotCurrentState = "آرام";
/* نقشه‌ی حالت‌های فارسی به انگلیسی */
const MOOD_FA_TO_EN = {
    "آرام": "calm",
    "جدی": "serious",
    "خوش آمد گو": "welcome",
    "خوش‌آمدگو": "welcome",
    "دوستانه": "friendly",
    "راهنما": "guide",
    "متفکر": "thinker",
    "مشتاق": "eager",
    "پیشنهاد دهنده": "offer",
    "پیشنهاددهنده": "offer",
    "کنجکاو": "curious"
};

function moodToEn(state) {
    return MOOD_FA_TO_EN[state] || "calm";
}

function getRobotTimeEn() {
    return document.body.getAttribute("data-theme") === "dark" ? "night" : "day";
}
const robotSettings = {

    talkDelay: Number(
        JSON.parse(localStorage.getItem("zalbotSettings"))?.talkDelay
    ) || 90000,


    messageDuration: Number(
        JSON.parse(localStorage.getItem("zalbotSettings"))?.messageDuration
    ) || 8000,


    autoTalk:
    JSON.parse(localStorage.getItem("zalbotSettings"))?.autoTalk
    ?? true

};



// عناصر ربات
let robotTheme =
localStorage.getItem("robotTheme") || "auto";
const zalbotImage = document.getElementById("zalbot-image");
const zalbotMessage = document.getElementById("zalbot-message");



// تشخیص تم

function getRobotTime(){

    if(document.body.getAttribute("data-theme") === "dark"){

        return "شب";

    }
    else{

        return "روز";

    }

}



function changeRobot(state) {
    if (!zalbotImage) return;

    const stateEn = moodToEn(state);
    const timeEn = getRobotTimeEn();
    const skin = currentRobotSkin || "skin_classic";
    const newSrc = `Web-files/Robot-img/${skin}/${stateEn}-${timeEn}.png`;

    /* جلوگیری از reload تکراری (setInterval هر ثانیه اجرا می‌شه) */
    if (zalbotImage.getAttribute("data-current-src") === newSrc) return;
    zalbotImage.setAttribute("data-current-src", newSrc);
    zalbotImage.src = newSrc;
}
setInterval(()=>{

    changeRobot(robotCurrentState);

},1000);

// نمایش پیام
let robotMessageTimer = null;


document.getElementById("robotSkin").onchange = function () {
    currentRobotSkin = this.value;
    localStorage.setItem("robotSkin", currentRobotSkin);
    changeRobot(robotCurrentState || "آرام");
};


function robotSpeak(text,state="دوستانه"){

    robotCurrentState = state;


    changeRobot(state);


    if(zalbotMessage){

        zalbotMessage.innerHTML = text;

        zalbotMessage.style.display="block";

    }



    // حذف تایمر قبلی
    clearTimeout(robotMessageTimer);



    robotMessageTimer = setTimeout(()=>{


        if(zalbotMessage){

            zalbotMessage.style.display="none";

        }


        // فقط اگر هنوز همین حالت فعال است آرام شود
        if(robotCurrentState === state){

            robotCurrentState="آرام";

            changeRobot("آرام");

        }


    },robotSettings.messageDuration);



}


// کلیک روی خود ربات

document
.getElementById("zalbot-container")
.onclick=function(){

    checkMission("robot");

    openUserProfile();

};
// =============================
// خوش آمدگویی روزانه زال‌بات
// =============================


function dailyWelcome(){


    let today = new Date().toLocaleDateString("fa-IR");


    let lastWelcome =
    localStorage.getItem("zalbotWelcome");



    if(lastWelcome !== today){


        setTimeout(()=>{


            robotSpeak(t("robot.welcome"), "خوش آمد گو");


            localStorage.setItem(
            "zalbotWelcome",
            today
            );


        },1500);


    }


}



// اجرای خوش آمدگویی

dailyWelcome();





// =============================
// پیام های خودکار
// =============================
const robotMessages = [


/* =====================
   دانستنی های علمی
===================== */

{
type:"fact",
text:"آیا می‌دانستی قلب انسان در هر روز حدود ۱۰۰ هزار بار می‌تپد؟ ❤️",
state:"کنجکاو"
},

{
type:"fact",
text:"بدن انسان از میلیاردها سلول ساخته شده است 🧬",
state:"کنجکاو"
},

{
type:"fact",
text:"DNA اطلاعات ساخت و عملکرد موجودات زنده را ذخیره می‌کند 🧬",
state:"متفکر"
},

{
type:"fact",
text:"نور خورشید حدود ۸ دقیقه و ۲۰ ثانیه طول می‌کشد تا به زمین برسد ☀️",
state:"کنجکاو"
},

{
type:"fact",
text:"بیشتر سطح زمین را آب پوشانده، اما بیشتر این آب شور است 🌊",
state:"کنجکاو"
},

{
type:"fact",
text:"مغز انسان میلیاردها سلول عصبی دارد و یکی از پیچیده‌ترین بخش‌های بدن است 🧠",
state:"متفکر"
},

{
type:"fact",
text:"کوچک‌ترین واحد زنده بدن، سلول است و هر سلول وظیفه خاصی دارد 🔬",
state:"آرام"
},

{
type:"fact",
text:"گیاهان با کمک نور خورشید غذا تولید می‌کنند؛ این فرایند فتوسنتز نام دارد 🌱",
state:"کنجکاو"
},

{
type:"fact",
text:"برخی فلزها وقتی با هم ترکیب شوند، آلیاژهایی با ویژگی‌های جدید می‌سازند ⚙️",
state:"مشتاق"
},

{
type:"fact",
text:"آتشفشان‌ها می‌توانند مواد درون زمین را به سطح آن بیاورند 🌋",
state:"کنجکاو"
},



/* =====================
   معرفی سایت
===================== */

{
type:"site",
text:"در زال‌ورس می‌توانی شبیه‌سازهای مختلف را امتحان کنی و فقط با خواندن یاد نگیری، بلکه آزمایش هم انجام بدهی 🔬",
state:"راهنما"
},

{
type:"site",
text:"می‌توانی کارت‌های مورد علاقه‌ات را با ستاره ⭐ علامت بزنی تا همیشه بالاتر نمایش داده شوند.",
state:"راهنما"
},

{
type:"site",
text:"با کلیک روی من 🤖 می‌توانی پروفایل خودت، امتیازها، سطح و ماموریت‌های روزانه را ببینی.",
state:"دوستانه"
},

{
type:"site",
text:"اگر دنبال موضوع خاصی هستی، از بخش جستجو استفاده کن تا سریع‌تر پیدایش کنی 🔎",
state:"راهنما"
},

{
type:"site",
text:"می‌توانی از دسته‌بندی‌های زیست، شیمی، فیزیک و زمین و فضا برای پیدا کردن شبیه‌سازها استفاده کنی 🌍",
state:"راهنما"
},



/* =====================
   سوال های تعاملی
===================== */

{
type:"question",
text:"تا حالا امتحان کردی ببینی یک آلیاژ جدید چه ویژگی‌هایی دارد؟ ⚙️",
state:"مشتاق"
},

{
type:"question",
text:"به نظرت اگر فشار زیر زمین زیاد شود چه اتفاقی برای آتشفشان می‌افتد؟ 🌋",
state:"کنجکاو"
},

{
type:"question",
text:"اگر جای یک دانشمند بودی، اول کدام شبیه‌ساز را آزمایش می‌کردی؟ 🔬",
state:"دوستانه"
},

{
type:"question",
text:"فکر می‌کنی قلب انسان چگونه بدون توقف سال‌ها کار می‌کند؟ ❤️",
state:"متفکر"
},



/* =====================
   پیشنهاد ها
===================== */

{
type:"suggest",
text:"اگر دنبال یک آزمایش جالب هستی، یکی از شبیه‌سازهای علمی را امتحان کن 🔬",
state:"پیشنهاد دهنده"
},

{
type:"suggest",
text:"فکر کنم امروز شبیه‌ساز قلب را دوست داشته باشی ❤️",
state:"پیشنهاد دهنده"
},

{
type:"suggest",
text:"شاید ساخت یک مدار الکتریکی و روشن کردن لامپ برایت جالب باشد ⚡",
state:"پیشنهاد دهنده"
},

{
type:"suggest",
text:"اگر به کشف بدن انسان علاقه داری، شبیه‌ساز شُش و گوارش را امتحان کن 🫁",
state:"پیشنهاد دهنده"
},



/* =====================
   انگیزشی
===================== */

{
type:"motivation",
text:"یک کشف علمی جدید همیشه با یک سؤال کوچک شروع می‌شود 🤔",
state:"متفکر"
},

{
type:"motivation",
text:"عالی پیش می‌روی! هر آزمایش یک قدم به دانشمند شدن نزدیک‌ترت می‌کند 🚀",
state:"مشتاق"
},

{
type:"motivation",
text:"یادگیری علوم وقتی جذاب‌تر می‌شود که خودت تجربه‌اش کنی ✨",
state:"دوستانه"
},



/* =====================
   نکته های آموزشی
===================== */

{
type:"tip",
text:"برای یادگیری بهتر، فقط توضیحات را نخوان؛ با شبیه‌سازها آزمایش هم انجام بده 🧪",
state:"راهنما"
},

{
type:"tip",
text:"هر کارت سایت یک موضوع علمی متفاوت دارد؛ شاید موضوع مورد علاقه‌ات را پیدا کنی 🌟",
state:"دوستانه"
},

{
type:"tip",
text:"اشتباه کردن در آزمایش‌ها بخشی از یادگیری و کشف کردن است 🧪",
state:"مشتاق"
}

];


function getFavoriteCategory(){

    let interests =
    JSON.parse(localStorage.getItem("robotInterests")) || {};


    let categories =
    Object.keys(interests);


    if(categories.length===0)
    return null;



    return categories.sort(
        (a,b)=>interests[b]-interests[a]
    )[0];


}

function robotRandomTalk(){


    if(!robotSettings.autoTalk)
    return;


    let favorite =
    getFavoriteCategory();



    if(favorite && Math.random()<0.3){


    let suggestions = {


    bio:
    "فکر کنم امروز از یکی از شبیه‌سازهای زیست خوشت بیاد 🧬",


    chem:
    "امروز دوست داری یک آزمایش شیمی انجام بدی؟ ⚗️",


    physics:
    "یک آزمایش فیزیک جالب منتظر توست ⚡",


    earth:
    "شاید امروز سفر به زمین و فضا برات جذاب باشد 🌍",


    other:
    "فکر کنم یک سر به بخش فایل‌ها و مطالب آموزشی بزنی 📚"


    };



    robotSpeak(t("robot.suggest." + favorite, suggestions[favorite]), "پیشنهاد دهنده");



    setTimeout(
    robotRandomTalk,
    robotSettings.talkDelay
    );


    return;


    }

    let randomIndex = Math.floor(Math.random() * robotMessages.length);
    let random = robotMessages[randomIndex];


    robotSpeak(
    t("robot.msg." + (randomIndex + 1), random.text),
    random.state
    );



    setTimeout(
    robotRandomTalk,
    robotSettings.talkDelay
    );


}





// شروع پیام های خودکار

let robotTalkTimer;


function startRobotTalkTimer(){

    clearTimeout(robotTalkTimer);


    robotTalkTimer = setTimeout(()=>{

        robotRandomTalk();

    }, robotSettings.talkDelay);

}


startRobotTalkTimer();

// =============================
// واکنش زال‌بات به کارت‌ها (نسخه اصلاح شده)
// =============================

document.querySelectorAll(".card").forEach(card => {


    let timer = null;


    card.addEventListener("mouseenter", ()=>{


        // اگر تایمر قبلی وجود دارد حذف شود
        clearTimeout(timer);


        timer = setTimeout(()=>{


            // اگر هنوز موس روی کارت است ادامه بده
            if(!card.matches(":hover"))
            return;



            let messages =
            JSON.parse(card.dataset.robot || "[]");



            if(messages.length === 0)
            return;



            let text =
            messages[
                Math.floor(
                    Math.random()*messages.length
                )
            ];



            let randomState =
            robotStates[
                Math.floor(
                    Math.random()*robotStates.length
                )
            ];



            robotSpeak(
                text,
                randomState
            );


        },1000);



    });



    card.addEventListener("mouseleave", ()=>{


        clearTimeout(timer);

        timer = null;


    });


});
// =============================
// حالت های رندوم زال بات
// =============================

const robotStates = [

    "آرام",
    "دوستانه",
    "کنجکاو",
    "متفکر",
    "مشتاق",
    "پیشنهاد دهنده",
    "راهنما",
    "جدی"

];
// =============================
// هماهنگ کردن ربات با تم
// =============================

function updateRobotTheme() {
    if (!zalbotImage) return;
    changeRobot(robotCurrentState || "آرام");
}

// =============================
// تنظیمات زال‌بات
// =============================


function openRobotSettings(){
    renderSettingsUI();
    document.getElementById("robotSettings").style.display="flex";
}



function closeRobotSettings(){


document.getElementById(
"robotSettings"
).style.display="none";


}


// روشن خاموش ربات

document.getElementById("robotEnable").onchange=function(){


    if(this.checked){

        document.getElementById(
        "zalbot-container"
        ).style.display="block";

    }

    else{

        document.getElementById(
        "zalbot-container"
        ).style.display="none";

    }


    saveRobotSettings();

};




// روشن خاموش پیام های خودکار

document.getElementById("robotAutoTalk").onchange=function(){


    robotSettings.autoTalk =
    this.checked;


    saveRobotSettings();


};




// زمان پیام های خودکار

document.getElementById("robotTalkTime").onchange=function(){


    robotSettings.talkDelay =
    Number(this.value);


    saveRobotSettings();


    startRobotTalkTimer();


};




// مدت نمایش پیام

document.getElementById("robotMessageTime").onchange=function(){


    robotSettings.messageDuration =
    Number(this.value);


    saveRobotSettings();


};




// اندازه ربات

document.getElementById("robotSize").onchange=function(){


    let img =
    document.getElementById(
    "zalbot-image"
    );


    if(this.value==="small"){

        img.style.width="120px";

    }


    if(this.value==="medium"){

        img.style.width="170px";

    }


    if(this.value==="large"){

        img.style.width="230px";

    }


    saveRobotSettings();


};




// پس زمینه ربات

document.getElementById("robotBackground").onchange=function(){


    if(this.value==="dynamic"){

        document.body.classList.remove(
        "simple-sky"
        );


        localStorage.setItem(
        "skyMode",
        "dynamic"
        );

    }



    if(this.value==="simple"){

        document.body.classList.add(
        "simple-sky"
        );


        localStorage.setItem(
        "skyMode",
        "simple"
        );

    }


    saveRobotSettings();


};



// زمان ارسال پیام رندوم

document.getElementById("robotTalkTime")
.onchange=function(){

    robotSettings.talkDelay = Number(this.value);

    localStorage.setItem(
        "zalbotSettings",
        JSON.stringify({
            ...JSON.parse(localStorage.getItem("zalbotSettings") || "{}"),
            talkDelay: robotSettings.talkDelay
        })
    );

    startRobotTalkTimer();

};


// مدت نمایش پیام

document.getElementById("robotMessageTime")
.onchange=function(){

    robotSettings.messageDuration =
    Number(this.value);


    saveRobotSettings();

};



// اندازه ربات

document.getElementById("robotSize")
.onchange=function(){


let img =
document.getElementById(
"zalbot-image"
);



if(this.value==="small"){

img.style.width="120px";

}


if(this.value==="medium"){

img.style.width="170px";

}


if(this.value==="large"){

img.style.width="230px";

}
saveRobotSettings();


};
document.getElementById("robotBackground").onchange=function(){

    if(this.value==="dynamic"){

        document.body.classList.remove("simple-sky");

        localStorage.setItem(
            "skyMode",
            "dynamic"
        );

    }


    if(this.value==="simple"){

        document.body.classList.add("simple-sky");

        localStorage.setItem(
            "skyMode",
            "simple"
        );

    }


    saveRobotSettings();

};

// =============================
// ذخیره تنظیمات زال بات
// =============================


function saveRobotSettings(){

    let settings = {

        enabled:
        document.getElementById("robotEnable").checked,


        size:
        document.getElementById("robotSize").value,


        background:
        document.getElementById("robotBackground").value,


        autoTalk:
        document.getElementById("robotAutoTalk").checked,


        talkDelay:
        Number(document.getElementById("robotTalkTime").value),


        messageDuration:
        Number(document.getElementById("robotMessageTime").value)

    };


    localStorage.setItem(
        "zalbotSettings",
        JSON.stringify(settings)
    );

}
function loadRobotSettings(){

    let saved = JSON.parse(
        localStorage.getItem("zalbotSettings")
    );


    if(!saved) return;



    // روشن / خاموش بودن ربات
    let enable =
    document.getElementById("robotEnable");

    enable.checked = saved.enabled;


    if(saved.enabled){

        document.getElementById(
        "zalbot-container"
        ).style.display="block";

    }
    else{

        document.getElementById(
        "zalbot-container"
        ).style.display="none";

    }


    let skinSelect = document.getElementById("robotSkin");
    if (skinSelect && localStorage.getItem("robotSkin")) {
        skinSelect.value = localStorage.getItem("robotSkin");
        currentRobotSkin = localStorage.getItem("robotSkin");
    }

    // اندازه ربات
    let size =
    document.getElementById("robotSize");

    size.value = saved.size;

    let img =
    document.getElementById("zalbot-image");


    if(saved.size==="small"){

        img.style.width="120px";

    }


    if(saved.size==="medium"){

        img.style.width="170px";

    }


    if(saved.size==="large"){

        img.style.width="230px";

    }

    // پس زمینه
    let background =
    document.getElementById("robotBackground");

    background.value = saved.background;


    if(saved.background==="simple"){

        document.body.classList.add("simple-sky");

    }
    else{

        document.body.classList.remove("simple-sky");

    }


    // پیام های خودکار

    let autoTalk =
    document.getElementById("robotAutoTalk");

    if(saved.autoTalk !== undefined){

        autoTalk.checked = saved.autoTalk;

        robotSettings.autoTalk = saved.autoTalk;

    }



    // زمان پیام ها

    let talkTime =
    document.getElementById("robotTalkTime");



    // مدت نمایش پیام

    let messageTime =
    document.getElementById("robotMessageTime");

if(saved.talkDelay !== undefined){

    talkTime.value = saved.talkDelay;

    robotSettings.talkDelay = saved.talkDelay;

}



if(saved.messageDuration !== undefined){

    messageTime.value = saved.messageDuration;

    robotSettings.messageDuration = saved.messageDuration;

}
}


window.addEventListener("load",()=>{

    loadRobotSettings();

    const background =
        document.getElementById("robotBackground");

    const savedSky =
        localStorage.getItem("skyMode");

    const robotSettingsSaved =
        JSON.parse(localStorage.getItem("zalbotSettings") || "{}");

    // اولویت با تنظیم ذخیره‌شده پس‌زمینه است
    const mode =
        savedSky ||
        robotSettingsSaved.background ||
        "dynamic";

    if(mode === "simple"){

        document.body.classList.add("simple-sky");

    }
    else{

        document.body.classList.remove("simple-sky");

    }

    if(background){

        background.value = mode;

    }

    localStorage.setItem("skyMode", mode);

});

document.querySelectorAll(".card")
.forEach(card=>{


card.addEventListener("click",()=>{


checkMission("card");


let category =
card.dataset.category;



if(category==="bio")
checkMission("bio");


if(category==="chem")
checkMission("chem");


if(category==="physics")
checkMission("physics");


if(category==="earth")
checkMission("earth");



// ذخیره علاقه کاربر
let interests =
JSON.parse(localStorage.getItem("robotInterests")) || {};


interests[category] =
(interests[category] || 0) + 1;


localStorage.setItem(
"robotInterests",
JSON.stringify(interests)
);



let name =
card.querySelector("h3").innerText;


visitCard(name);


});

});
// =============================
// USER PROFILE PANEL
// =============================


function openUserProfile(){


    let panel =
    document.getElementById(
        "userProfilePanel"
    );


    if(panel){

        panel.style.display="flex";

    }


    showUserProfile();

}



function closeUserProfile(){


    let panel =
    document.getElementById(
        "userProfilePanel"
    );


    if(panel){

        panel.style.display="none";

    }


}




function showUserProfile(){
    const box = document.getElementById("userProfileContent");
    if(!box) return;

    const user = (typeof zalUser !== "undefined" && zalUser) ? zalUser : {};
    let level = { name: t("profile.defaultLevel") };
    if (typeof getLevelData === "function") {
        try { const l = getLevelData(); if (l && l.name) level = l; } catch (e) {}
    }
    let percent = 0;
    if (typeof getLevelPercent === "function") {
        try { percent = Number(getLevelPercent()) || 0; } catch (e) {}
    }
    percent = Math.max(0, Math.min(100, percent));

    let missions = zvSafeJSON("todayMissions", []);
    if (!Array.isArray(missions)) missions = [];

    const score = Number(user.score) || 0;
    const totalCards = document.querySelectorAll(".card").length;
    const discovered = typeof openedCardsCount === "function" ? (openedCardsCount() || 0) : 0;
    const mostVisited = typeof mostVisitedCard === "function" ? (mostVisitedCard() || t("profile.none")) : t("profile.none");
    const mostCount = typeof mostVisitedCount === "function" ? (mostVisitedCount() || 0) : 0;
    const name = user.name || t("profile.defaultName");

    const missionsHTML = missions.length ? missions.map((m, index) => {
        const done = zvSafeGet("mission_" + m.id) === "done";
        const title = t("missions." + m.id + ".title", m.title || "");
        const text = t("missions." + m.id + ".text", m.text || "");
        return `
        <div class="mission-card${done ? " done" : ""}">
            <div class="mission-head">
                <span class="mission-title">🎯 ${zvEscapeHTML(t("profile.mission", null, { n: index + 1 }))}</span>
                <span class="mission-status">${done ? t("profile.missionDone") : t("profile.missionTodo")}</span>
            </div>
            <h4>${zvEscapeHTML(title)}</h4>
            <p>${zvEscapeHTML(text)}</p>
            <div class="mission-progress"><div class="mission-progress-bar" style="width:${done ? "100" : "0"}%"></div></div>
        </div>`;
    }).join("") : `<p class="profile-empty">${t("profile.noMissions")}</p>`;

    box.innerHTML = `
    <div class="profile-hero">
        ${zvAvatarMarkup("profile-avatar")}
        <div class="profile-hero-info">
            <span class="profile-name">${zvEscapeHTML(name)}</span>
            <span class="profile-level-badge">🎖 ${zvEscapeHTML(level.name || t("profile.levelLabel"))}</span>
        </div>
        <div class="profile-score">
            <span>${t("profile.score")}</span>
            <strong>${score} <small>${t("profile.xp")}</small></strong>
        </div>
    </div>

    <div class="profile-progress-card">
        <div class="profile-progress-head">
            <span>${t("profile.levelLabel")}: <b>${zvEscapeHTML(level.name || "")}</b></span>
            <span>${zvEscapeHTML(t("profile.toNextLevel", null, { percent: percent }))}</span>
        </div>
        <div class="level-bar"><div class="level-progress" style="width:${percent}%"></div></div>
    </div>

    <div class="profile-section">
        <h3 class="profile-section-title">🎯 ${t("profile.missionsTitle")}</h3>
        ${missionsHTML}
    </div>

    <div class="profile-section">
        <h3 class="profile-section-title">📊 ${t("profile.statsTitle")}</h3>
        <div class="profile-stats-grid">
            <div class="profile-stat profile-stat-card">
                <span class="profile-stat-label">📅 ${t("profile.firstJoin")}</span>
                <b>${zvEscapeHTML(user.firstJoin || "—")}</b>
            </div>
            <div class="profile-stat profile-stat-card">
                <span class="profile-stat-label">⏰ ${t("profile.firstJoinTime")}</span>
                <b>${zvEscapeHTML(user.firstJoinTime || "—")}</b>
            </div>
            <div class="profile-stat profile-stat-card">
                <span class="profile-stat-label">🚀 ${t("profile.firstCard")}</span>
                <b>${zvEscapeHTML(user.firstCard || t("profile.noneOpened"))}</b>
            </div>
            <div class="profile-stat profile-stat-card">
                <span class="profile-stat-label">🔭 ${t("profile.lastCard")}</span>
                <b>${zvEscapeHTML(user.lastCard || t("profile.none"))}</b>
            </div>
            <div class="profile-stat profile-stat-card">
                <span class="profile-stat-label">⭐ ${t("profile.mostVisited")}</span>
                <b>${zvEscapeHTML(mostVisited)}</b>
                <small>${t("profile.visits")}: ${zvEscapeHTML(mostCount)}</small>
            </div>
            <div class="profile-stat profile-stat-card">
                <span class="profile-stat-label">🧪 ${t("profile.discovered")}</span>
                <b>${zvEscapeHTML(discovered)} ${t("profile.of")} ${zvEscapeHTML(totalCards)}</b>
            </div>
        </div>
    </div>`;
}
function showAchievement(title,text,score){

    let box=document.createElement("div");

    box.className="achievement-popup";


    box.innerHTML=`

    <h3>
    🏆 ${title}
    </h3>

    <p>
    ${text}
    </p>

    ${
    score ?
    `<strong>
    +${score} ⭐
    </strong>`
    :
    ""
    }

    `;


    document.body.appendChild(box);


    setTimeout(()=>{

        box.classList.add("show");

    },50);



    setTimeout(()=>{

        box.classList.remove("show");


        setTimeout(()=>{

            box.remove();

        },500);


    },4000);


}
// =============================
// DAILY MISSIONS SYSTEM
// =============================

const dailyMissions = [

{
title:"🖼 مشاهده تصاویر استاد",
text:"یکی از تصاویر استاد را مشاهده کن",
id:"teacher",
target:1,
reward:20
},

{
title:"🚀 دیدن تازه‌ها",
text:"بخش تازه‌های سایت را باز کن",
id:"news",
target:1,
reward:10
},

{
title:"❓ مطالعه راهنما",
text:"راهنمای سایت را باز کن",
id:"help",
target:1,
reward:10
},

{
title:"🤖 ملاقات با زال‌بات",
text:"روی ربات کلیک کن",
id:"robot",
target:1,
reward:10
},

{
title:"⭐ ساخت علاقه‌مندی",
text:"یک کارت را به علاقه‌مندی‌ها اضافه کن",
id:"favorite",
target:1,
reward:15
},

{
title:"🔬 آزمایش علمی",
text:"یک شبیه‌ساز را باز کن",
id:"card",
target:1,
reward:10
},

{
title:"🧬 زیست‌شناس",
text:"یک کارت زیست را باز کن",
id:"bio",
target:1,
reward:15
},

{
title:"⚗️ شیمیدان",
text:"یک کارت شیمی را باز کن",
id:"chem",
target:1,
reward:15
},

{
title:"⚡ فیزیک‌دان",
text:"یک کارت فیزیک را باز کن",
id:"physics",
target:1,
reward:15
},

{
title:"🌍 کاوشگر زمین",
text:"یک کارت زمین و فضا را باز کن",
id:"earth",
target:1,
reward:15
}

];
function generateDailyMissions(){


let today =
new Date().toLocaleDateString("fa-IR");


let oldDate =
localStorage.getItem("missionDate");



if(oldDate !== today){



// پاک کردن وضعیت ماموریت‌های قبلی
dailyMissions.forEach(m=>{

    localStorage.removeItem(
        "mission_"+m.id
    );

});



let missions =
[...dailyMissions]
.sort(()=>Math.random()-0.5)
.slice(0,2);



localStorage.setItem(
"todayMissions",
JSON.stringify(missions)
);



localStorage.setItem(
"missionDate",
today
);



}


}
generateDailyMissions();

function completeMission(id){

    let missions =
    JSON.parse(localStorage.getItem("todayMissions")) || [];


    let mission =
    missions.find(m => m.id === id);


    if(!mission) return;


    if(localStorage.getItem("mission_"+id)==="done")
    return;



    localStorage.setItem(
        "mission_"+id,
        "done"
    );


    zalUser.score += mission.reward;


    localStorage.setItem(
        "zalUser",
        JSON.stringify(zalUser)
    );


    showAchievement(t("achievement.missionDone"), t("missions." + mission.id + ".title", mission.title), mission.reward);


    showUserProfile();

}
function checkMission(id){

    let oldLevel =
    getLevelData().name;


    let missions =
    JSON.parse(localStorage.getItem("todayMissions")) || [];


    let mission =
    missions.find(m=>m.id===id);


    if(!mission) return;


    if(localStorage.getItem("mission_"+id)==="done")
    return;



    localStorage.setItem(
        "mission_"+id,
        "done"
    );



    zalUser.score += mission.reward;



    localStorage.setItem(
        "zalUser",
        JSON.stringify(zalUser)
    );



    let newLevel =
    getLevelData().name;



    showAchievement(t("achievement.missionDone"), t("missions." + mission.id + ".title", mission.title), mission.reward);



    if(oldLevel !== newLevel){


        setTimeout(()=>{


            showAchievement(t("achievement.newLevel"), t("achievement.levelUp", null, {level:newLevel}), 0);


        },500);


    }


}


// =============================
// چالش روزانه
// =============================

function getTodayChallengeCard() {
    const cards = [...document.querySelectorAll(".card")];
    if (!cards.length) return null;
    const today = new Date().toLocaleDateString("fa-IR");
    // هش ثابت برای هر روز - کارت یکسان در طول روز
    let hash = 0;
    for (let i = 0; i < today.length; i++) {
        hash = ((hash << 5) - hash) + today.charCodeAt(i);
        hash = hash & hash;
    }
    return cards[Math.abs(hash) % cards.length];
}

function openDailyChallenge() {
    const modal = document.getElementById("dailyChallengeModal");
    const content = document.getElementById("challengeContent");
    const card = getTodayChallengeCard();
    if (!modal || !content) return;
    if (!card) {
        content.innerHTML = `<p>${t("challenge.noCard")}</p>`;
        modal.style.display = "flex";
        return;
    }

    const today = new Date().toLocaleDateString("fa-IR");
    const doneKey = "dailyChallenge_" + today;
    const isDone = zvSafeGet(doneKey) === "done";

    const h3 = card.querySelector("h3");
    const p = card.querySelector("p");
    const titleKey = h3 ? h3.getAttribute("data-i18n") : null;
    const descKey = p ? p.getAttribute("data-i18n") : null;
    const title = titleKey ? t(titleKey, h3.innerText) : (h3 ? h3.innerText : "");
    const desc = descKey ? t(descKey, p.innerText) : (p ? p.innerText : "");
    const href = card.getAttribute("href");
    const iconImg = card.querySelector(".icon img");
    const iconSrc = iconImg ? iconImg.getAttribute("src") : "";

    content.innerHTML = `
        <div class="challenge-card-preview">
            ${iconSrc ? `<img src="${iconSrc}" alt="">` : ""}
            <h3>${zvEscapeHTML(title)}</h3>
            <p>${zvEscapeHTML(desc)}</p>
        </div>
        ${
            isDone
                ? `
                <div class="challenge-done-badge">
                    ${t("challenge.doneTitle")}
                    <small>${t("challenge.doneSub")}</small>
                </div>
                <a href="${href}" class="challenge-start-btn" style="background: linear-gradient(135deg, #34c759, #00b050);">
                    ${t("challenge.goAgain")}
                </a>
                `
                : `
                <div class="challenge-reward-badge">
                    ${t("challenge.reward")}
                </div>
                <a href="${href}" class="challenge-start-btn" onclick="claimDailyChallenge('${doneKey}','${zvEscapeHTML(title).replace(/'/g, "\'")}')">
                    ${t("challenge.start")}
                </a>
                `
        }
    `;
    modal.style.display = "flex";
}

function claimDailyChallenge(doneKey, cardTitle) {
    if (localStorage.getItem(doneKey) === "done") return;
    localStorage.setItem(doneKey, "done");

    // امتیاز جایزه
    if (typeof zalUser !== "undefined" && zalUser) {
        zalUser.score += 100; // 50 معمول + 100 جایزه = 150
        localStorage.setItem("zalUser", JSON.stringify(zalUser));
    }

    // نمایش پیام موفقیت
    if (typeof showAchievement === "function") {
        showAchievement(t("achievement.challengeDone"), "🎯 " + cardTitle, 100);
    } else if (typeof showUserProfile === "function") {
        setTimeout(showUserProfile, 500);
    }
}

document.addEventListener("DOMContentLoaded", async () => {
    const maxIcons = 100;
    let availableIcons = [];

    // بررسی وجود عکس‌ها از 1 تا 1000
    async function findAvailableIcons() {
        const checks = [];

        for (let i = 1; i <= maxIcons; i++) {
            const path = `Web-files/Icons/Icon${i}.png`;

            checks.push(
                new Promise(resolve => {
                    const img = new Image();

                    img.onload = () => resolve(path);
                    img.onerror = () => resolve(null);

                    img.src = path;
                })
            );
        }

        const results = await Promise.all(checks);

        // فقط عکس‌های موجود
        availableIcons = results.filter(path => path !== null);
    }

    // انتخاب تصادفی بدون تکرار
    function getRandomIcons(count) {
        const shuffled = [...availableIcons];

        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }

        return shuffled.slice(0, count);
    }

    // پیدا کردن عکس‌های موجود
    await findAvailableIcons();

    // انتخاب 4 عکس تصادفی
    const selectedIcons = getRandomIcons(4);

    // قرار دادن عکس‌ها داخل مدارها
    const orbitIcons = document.querySelectorAll('.orbit-icon');

    orbitIcons.forEach((el, index) => {
        if (selectedIcons[index]) {
            const img = document.createElement('img');

            img.src = selectedIcons[index];
            img.alt = 'Science Icon';

            el.appendChild(img);
        }
    });

    console.log(`تعداد عکس‌های موجود: ${availableIcons.length}`);
});



// =============================
// SKY EFFECTS (CINEMATIC)
// =============================

// 1. ساخت ابرهای حجمی و لایه‌ای
const skyCloudsBox = document.getElementById("clouds");
if (skyCloudsBox) {
    // ۸ ابر با سایز و سرعت کاملاً متفاوت
    for (let i = 0; i < 8; i++) {
        let cloud = document.createElement("div");
        cloud.className = "cloud";
        
        // سایز ابر (بین 100 تا 250 پیکسل)
        let width = Math.random() * 150 + 100;
        cloud.style.width = width + "px";
        cloud.style.height = (width * 0.4) + "px";
        
        // پراکندگی ابرها در آسمان
        cloud.style.top = Math.random() * 60 + 5 + "%";
        cloud.style.left = "-20%"; 
        
        // سرعت‌های بین ۴۰ تا ۹۰ ثانیه (هیچ ابری همزمان با ابر دیگر نیست)
        cloud.style.animation = `floatCloud ${Math.random() * 50 + 40}s linear infinite`;
        cloud.style.animationDelay = `-${Math.random() * 50}s`; // شروع از نقاط مختلف
        
        // شفافیت لایه‌ای (ابرهای دورتر شفاف‌ترند)
        cloud.style.opacity = Math.random() * 0.3 + 0.3;
        
        // اندازه Blur بر اساس فاصله
        cloud.style.filter = `blur(${Math.random() * 15 + 5}px)`;
        
        skyCloudsBox.appendChild(cloud);
    }
}

// 2. ساخت ستاره‌ها با عمق سه‌بعدی (3 لایه)
const skyStarsBox = document.getElementById("stars");
if (skyStarsBox) {
    for (let i = 0; i < 300; i++) {
        let star = document.createElement("span");
        star.className = "star";
        
        let rand = Math.random();
        let size;
        
        // لایه‌بندی ستاره‌ها
        if (rand > 0.95) {
            // ستاره‌های بزرگ و بسیار درخشان (5%) - پیش‌زمینه
            size = Math.random() * 2.5 + 2.5;
            star.classList.add("big");
            star.style.zIndex = "3";
        } else if (rand > 0.70) {
            // ستاره‌های متوسط (25%) - میان‌زمینه
            size = Math.random() * 1.5 + 1.5;
            star.style.zIndex = "2";
        } else {
            // ستاره‌های ریز و زیاد (70%) - پس‌زمینه
            size = Math.random() * 1 + 0.5;
            star.style.opacity = "0.6"; // کم‌رنگ‌تر برای حس فاصله
            star.style.zIndex = "1";
        }
        
        star.style.width = size + "px";
        star.style.height = size + "px";
        
        // موقعیت تصادفی
        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 100 + "%";
        
        // سرعت پلک زدن متفاوت (بین ۱.۵ تا ۵ ثانیه)
        star.style.setProperty('--twinkle-speed', (Math.random() * 3.5 + 1.5) + "s");
        
        // تاخیر اولیه برای اینکه با هم چشمک نزنند
        star.style.animationDelay = Math.random() * 5 + "s";
        
        skyStarsBox.appendChild(star);
    }
}

// 3. سیستم شهاب سنگ تصادفی و پویا
const skyMeteor = document.getElementById("meteor");
if (skyMeteor) {
    function triggerMeteor() {
        if (!zvMotionEnabled()) {
            skyMeteor.style.animation = "none";
            setTimeout(triggerMeteor, 5000);
            return;
        }
        // شهاب فقط در شب ظاهر می‌شود
        if (!document.body.classList.contains("night")) {
            setTimeout(triggerMeteor, 3000);
            return;
        }

        // نقطه شروع تصادفی در ربع بالای آسمان
        skyMeteor.style.left = (Math.random() * 50 + 50) + "%"; // نیمه راست
        skyMeteor.style.top = (Math.random() * 40) + "%";       // بالای صفحه
        
        // ریست کردن انیمیشن
        skyMeteor.style.animation = "none";
        void skyMeteor.offsetWidth; 
        
        // مدت زمان حرکت شهاب (بین 0.6 تا 1.2 ثانیه)
        let duration = Math.random() * 0.6 + 0.6; 
        skyMeteor.style.animation = `shootingStar ${duration}s linear forwards`;

        // زمان‌بندی بعدی: گاهی ۳ ثانیه، گاهی ۱۵ ثانیه! (کاملاً طبیعی)
        let nextMeteorDelay = Math.random() * 12000 + 3000;
        setTimeout(triggerMeteor, nextMeteorDelay);
    }

    // شروع اولین شهاب بعد از ۳ ثانیه
    setTimeout(triggerMeteor, 3000);
}
// =============================
// SAVE & RESTORE SCROLL POSITION
// =============================
(function () {
    // کلید یکتا برای هر صفحه (بر اساس مسیر)
    const scrollKey = "scrollPos_" + location.pathname;

    function saveScroll() {
        try {
            sessionStorage.setItem(scrollKey, window.scrollY);
        } catch (e) {}
    }

    // ذخیره هنگام ترک صفحه
    window.addEventListener("pagehide", saveScroll);
    window.addEventListener("beforeunload", saveScroll);
    document.addEventListener("visibilitychange", function () {
        if (document.visibilityState === "hidden") saveScroll();
    });

    // ذخیره‌ی پشتیبان هنگام اسکرول (برای موبایل که pagehide همیشه مطمئن نیست)
    let scrollTimer = null;
    window.addEventListener("scroll", function () {
        if (scrollTimer) return;
        scrollTimer = setTimeout(function () {
            saveScroll();
            scrollTimer = null;
        }, 300);
    }, { passive: true });

    // بازیابی هنگام بارگذاری
    window.addEventListener("load", function () {
        const y = sessionStorage.getItem(scrollKey);
        if (y !== null && Number(y) > 0) {
            window.scrollTo(0, Number(y));
            requestAnimationFrame(function () {
                window.scrollTo(0, Number(y));
            });
            // یک بار دیگر برای اطمینان (صفحات با محتوای دیرلود)
            setTimeout(function () {
                window.scrollTo(0, Number(y));
            }, 200);
        }
    });
})();