// Advanced level ("רמה מתקדמת") for a target of ~115+. Appended to DATA / EXPLAIN.
(function () {
const D = window.DATA, X = window.EXPLAIN;
D.base = {vocab:D.vocab.length, sc:D.sc.length, rs:D.rs.length, rc:D.rc.length, gr:D.gr.length, wf:D.wf.length};

const CONN2 = `albeit|אם כי, אף כי (+תואר / ביטוי)|ניגוד
notwithstanding|למרות, על אף|ניגוד
on the contrary|להפך|ניגוד
by contrast|לעומת זאת|ניגוד
much as|ככל ש... (= although)|ניגוד
thereby|ובכך|תוצאה
accordingly|בהתאם לכך, לכן|תוצאה
in light of|לאור|סיבה
inasmuch as|מאחר ש-, במידה ש-|סיבה
lest|פן, שמא, כדי שלא|מטרה
let alone|שלא לדבר על, ובוודאי שלא|הוספה
subsequently|לאחר מכן|זמן
hitherto|עד כה|זמן
whereby|שבאמצעותו, שלפיו|הוספה
insofar as|במידה ש-|תנאי`;
const WORDS2 = `abolish|לבטל (חוק, מנהג)
absurd|מגוחך, אבסורדי
abstract|מופשט
accelerate|להאיץ
accommodate|לאכלס; להתאים
accumulate|לצבור, להצטבר
acknowledge|להכיר ב-, להודות ב-
adhere to|לדבוק ב-, לציית ל-
alleviate|להקל (על כאב, בעיה)
allocate|להקצות
ambitious|שאפתני
amend|לתקן (חוק, מסמך)
analogy|אנלוגיה, היקש
anonymous|אנונימי, עלום שם
arbitrary|שרירותי
articulate|רהוט; לבטא בבהירות
assert|לטעון בתוקף
assess|להעריך, לאמוד
assign|להקצות, להטיל משימה
astonish|להדהים
attain|להשיג
augment|להגדיל, להגביר
autonomous|עצמאי, אוטונומי
benevolent|נדיב, מיטיב
blunt|בוטה; קהה
boast|להתרברב
breakthrough|פריצת דרך
brittle|פריך, שביר
candid|גלוי לב
cautious|זהיר
chronic|כרוני, ממושך
clarify|להבהיר
clumsy|מגושם
coerce|לכפות, להכריח
coherent|עקבי, הגיוני, קוהרנטי
collaborate|לשתף פעולה
commodity|סחורה, מצרך
compatible|תואם
compel|לאלץ
compensate|לפצות
competent|מוכשר, כשיר
complacent|שאנן
complement|להשלים (משהו אחר)
comply|לציית, להיענות
comprise|לכלול, להיות מורכב מ-
concede|להודות (בעל כורחו); לוותר
concise|תמציתי
condemn|לגנות
confine|להגביל, לכלוא
conform|להתאים (לנורמה), לציית
consecutive|רצוף, ברציפות
consensus|הסכמה כללית
conspicuous|בולט לעין
contaminate|לזהם
contempt|בוז
convey|להעביר (מסר)
conviction|שכנוע עמוק; הרשעה
cumbersome|מסורבל
curb|לרסן, להגביל
deceive|להונות, לרמות
deduce|להסיק
defer|לדחות (למועד מאוחר)
defy|להתריס, להתנגד בגלוי
dense|צפוף, דחוס
deplete|לדלדל, לרוקן
designate|לייעד, למנות
deter|להרתיע
devastate|להחריב
diligent|חרוץ, שקדן
discard|להשליך, לזרוק
discern|להבחין
discrepancy|פער, אי-התאמה
disperse|לפזר, להתפזר
disrupt|לשבש
dissolve|להמס; לפרק
divert|להסיט
dormant|רדום
dubious|מפוקפק
elusive|חמקמק
embrace|לאמץ; לחבק
eminent|דגול, נודע
empirical|אמפירי, מבוסס ניסוי
endorse|לתמוך ב-, לאשר
endure|לסבול; להחזיק מעמד
enforce|לאכוף
entail|להיות כרוך ב-
erode|לשחוק, לכרסם
erratic|הפכפך, לא סדיר
excessive|מופרז
explicit|מפורש
exploit|לנצל
extract|להוציא, לחלץ
fabricate|לפברק, לבדות
fallacy|כשל, טעות
fatigue|עייפות
fertile|פורה
fluctuate|לתנודד, להשתנות
foster|לטפח, לעודד
frugal|חסכן
futile|חסר תועלת
hamper|להפריע, לעכב
harsh|קשה, נוקשה
heritage|מורשת
hinder|לעכב, להפריע
hypothesis|השערה
imminent|קרוב, עומד להתרחש
impartial|לא משוחד, הוגן
impede|לעכב, לחסום
imperative|הכרחי
implicit|משתמע, מרומז
incidence|שכיחות
indifferent|אדיש
indispensable|הכרחי, שאין לוותר עליו
induce|לגרום, להביא ל-
inept|לא מוכשר
infer|להסיק
infinite|אינסופי
inhabit|לאכלס, לגור ב-
inhibit|לעכב, לבלום
inquiry|חקירה, בירור
integrate|לשלב
integrity|יושרה; שלמות
intervene|להתערב
intricate|מורכב, מסובך
intrinsic|מהותי, פנימי
irrelevant|לא רלוונטי
jeopardize|לסכן
keen|להוט; חד
lenient|מקל, סלחן
linger|להתמהמה, להישאר
lucrative|רווחי
mandatory|חובה
manifest|לבוא לידי ביטוי; גלוי
marginal|שולי
meager|דל, זעום
meticulous|קפדני מאוד
mitigate|למתן, להקל
mobilize|לגייס
moderate|מתון
mundane|שגרתי, אפור
naive|תמים
negligible|זניח
notable|ראוי לציון
novel|חדשני; רומן
nurture|לטפח
obsolete|מיושן, שאבד עליו הכלח
offset|לקזז, לאזן
ominous|מבשר רעות
omit|להשמיט
optimal|מיטבי
outweigh|לעלות על (בחשיבות)
overlook|להתעלם, לא לשים לב
overwhelm|להציף, להכריע
paradox|פרדוקס
paramount|עליון, החשוב ביותר
partial|חלקי; משוחד
perpetual|תמידי, נצחי
persist|להתמיד, להימשך
pertinent|רלוונטי, נוגע לעניין
pervasive|נפוץ, חודר לכל מקום
pessimistic|פסימי
pioneer|חלוץ
pragmatic|מעשי, פרגמטי
precede|לקדום ל-
predominant|עיקרי, שולט
premise|הנחת יסוד
prevalent|נפוץ, רווח
profound|עמוק
proliferate|להתרבות במהירות
prolong|להאריך
prone to|נוטה ל- (משהו שלילי)
proponent|תומך, מצדד
prudent|נבון, זהיר
punctual|דייקן
radical|קיצוני, יסודי
rational|הגיוני, רציונלי
reconcile|ליישב; לפייס
redundant|מיותר
refrain from|להימנע מ-
refute|להפריך
reinforce|לחזק
relevant|רלוונטי
relinquish|לוותר על
remedy|תרופה, פתרון; לתקן
renowned|נודע, מפורסם
repel|להדוף
replicate|לשכפל, לחזור על (ניסוי)
resign|להתפטר
resilient|עמיד, בעל חוסן
retrieve|לאחזר, להשיב
rigorous|קפדני, מחמיר
robust|חזק, איתן
scrutinize|לבחון בקפידה
sequence|רצף, סדר
skeptical|ספקן
sparse|דליל
speculate|לשער, לנחש
stimulate|לעורר, לגרות
stringent|מחמיר, נוקשה
subordinate|כפוף; משני
substitute|תחליף; להחליף
succinct|תמציתי
supplement|תוסף; להשלים
surpass|לעלות על, לעקוף
susceptible|רגיש, חשוף ל-
tangible|מוחשי
tentative|זמני, לא סופי
thrive|לשגשג
trigger|לעורר, להצית
undermine|לערער, לחתור תחת
unprecedented|חסר תקדים
uphold|לקיים, לשמור על
utilize|לנצל, להשתמש ב-
vacant|פנוי, ריק
viable|בר-קיימא, ישים
vigorous|נמרץ
volatile|הפכפך, לא יציב
voluntary|מרצון, התנדבותי
warrant|להצדיק; צו
wary|זהיר, חשדן
zeal|להט`;
const have = new Set(D.vocab.map(v=>v.w));
CONN2.split("\n").forEach(l=>{ const p=l.split("|"); if(!have.has(p[0])) D.vocab.push({w:p[0], h:p[1], c:"קישור: "+p[2], lv:2}); });
WORDS2.split("\n").forEach(l=>{ const p=l.split("|"); if(!have.has(p[0])) D.vocab.push({w:p[0], h:p[1], c:"", lv:2}); });

// [sentence, options, correct (1-based), why, translation, option meanings]
const SC2 = [
["The committee's decision seemed ____: no reasons were given, and similar cases had been treated differently.",["arbitrary","unanimous","transparent","consistent"],1,"שני רמזים: לא ניתנו נימוקים, ומקרים דומים טופלו אחרת – זו החלטה שרירותית.","החלטת הוועדה נראתה שרירותית: לא ניתנו נימוקים, ומקרים דומים טופלו אחרת.",["שרירותית","פה אחד – לא קשור לנימוקים","שקופה – ההפך","עקבית – ההפך"]],
["Although the evidence was largely ____, the jury found it convincing enough to reach a verdict.",["conclusive","indirect","abundant","irrefutable"],2,"although = ניגוד: הראיות היו חלשות במשהו (עקיפות), ובכל זאת שכנעו. שאר האפשרויות חיוביות – אין ניגוד.","למרות שהראיות היו ברובן עקיפות, חבר המושבעים מצא אותן משכנעות מספיק כדי להגיע להכרעה.",["חותכות – אין ניגוד","עקיפות","רבות – אין ניגוד","שאי אפשר להפריך – אין ניגוד"]],
["The new policy is intended to ____ the effects of rising prices on low-income families.",["mitigate","aggravate","overlook","predict"],1,"מדיניות שמיועדת לעזור למשפחות – מקלה (mitigate) על ההשפעה.","המדיניות החדשה נועדה למתן את השפעת עליית המחירים על משפחות מעוטות הכנסה.",["למתן, להקל","להחמיר – ההפך","להתעלם","לחזות"]],
["Far from being ____, the old theory has recently gained new support from experiments.",["obsolete","popular","accepted","tested"],1,"Far from being X = רחוק מלהיות X. התאוריה קיבלה תמיכה חדשה – ולכן היא רחוקה מלהיות מיושנת.","רחוקה מלהיות מיושנת, התאוריה הישנה קיבלה לאחרונה תמיכה חדשה מניסויים.",["מיושנת","פופולרית – אין ניגוד","מקובלת – אין ניגוד","נבדקה"]],
["Her report was admirably ____: in just two pages, it covered every important point.",["concise","lengthy","vague","repetitive"],1,"שני עמודים בלבד שמכסים הכול = תמציתי.","הדו״ח שלה היה תמציתי להפליא: בשני עמודים בלבד הוא כיסה כל נקודה חשובה.",["תמציתי","ארוך – ההפך","מעורפל – ההפך (כיסה כל נקודה)","חוזר על עצמו"]],
["Because the disease remains ____ for years before symptoms appear, many patients are diagnosed late.",["dormant","contagious","curable","visible"],1,"המחלה לא מראה סימנים במשך שנים = רדומה, ולכן מאבחנים מאוחר.","מכיוון שהמחלה נשארת רדומה שנים לפני שמופיעים תסמינים, חולים רבים מאובחנים באיחור.",["רדומה","מדבקת – לא מסביר אבחון מאוחר","ניתנת לריפוי","נראית לעין – ההפך"]],
["The study's findings are ____ at best; the sample was small and the results have not been replicated.",["tentative","definitive","universally accepted","irrelevant"],1,"מדגם קטן ותוצאות שלא שוחזרו – הממצאים ראשוניים ולא סופיים. at best = במקרה הטוב.","ממצאי המחקר הם לכל היותר ראשוניים; המדגם היה קטן והתוצאות לא שוחזרו.",["ראשוניים, לא סופיים","סופיים – ההפך","מקובלים על כולם – ההפך","לא רלוונטיים"]],
["____ its small size, the country has had a remarkable influence on world affairs.",["Notwithstanding","Owing to","Albeit","Whereas"],1,"ניגוד: קטנה אבל משפיעה. אחרי החסר בא שם עצם (its small size) ← notwithstanding = despite. albeit ו-whereas לא באים לפני שם עצם כזה.","למרות גודלה הקטן, למדינה הייתה השפעה ניכרת על ענייני העולם.",["למרות (+ שם עצם)","בגלל – סיבה, לא ניגוד","אם כי – בא לפני תואר או ביטוי, לא בפתיחת משפט כך","בעוד ש- – צריך משפט שלם"]],
["The museum's collection is impressive, ____ somewhat smaller than visitors expect.",["albeit","despite","unless","whereby"],1,"albeit + תואר = אם כי. מרשים, אם כי קטן מהצפוי.","אוסף המוזיאון מרשים, אם כי קטן במקצת ממה שהמבקרים מצפים.",["אם כי","למרות – צריך שם עצם אחריו","אלא אם כן – תנאי","שבאמצעותו"]],
["The minister was forced to ____ after the scandal became public.",["resign","reside","resist","resume"],1,"אחרי שערורייה, שר נאלץ להתפטר. שימו לב למילים דומות בצורתן.","השר נאלץ להתפטר אחרי שהשערורייה התפרסמה.",["להתפטר","להתגורר","להתנגד","לחדש, לחזור ל-"]],
["The company's profits were steadily ____ by a series of costly legal battles.",["eroded","enhanced","boosted","doubled"],1,"מאבקים משפטיים יקרים פוגעים ברווחים – שוחקים אותם.","הרווחים של החברה נשחקו בהדרגה בגלל שורה של מאבקים משפטיים יקרים.",["נשחקו","שופרו – ההפך","הוגברו – ההפך","הוכפלו – ההפך"]],
["Scientists remain ____ about the claim, since no independent researcher has been able to reproduce the results.",["skeptical","convinced","enthusiastic","indifferent"],1,"אף אחד לא הצליח לשחזר ← המדענים ספקנים.","המדענים נשארים ספקנים לגבי הטענה, כי אף חוקר בלתי תלוי לא הצליח לשחזר את התוצאות.",["ספקנים","משוכנעים – ההפך","נלהבים – ההפך","אדישים – לא מוסבר על ידי since"]],
["After months of talks, the negotiators finally reached a ____, and the agreement was signed by all parties.",["consensus","deadlock","dispute","rejection"],1,"כל הצדדים חתמו ← הגיעו להסכמה.","אחרי חודשים של שיחות, המשא ומתן הגיע סוף סוף להסכמה, וכל הצדדים חתמו על ההסכם.",["הסכמה כללית","מבוי סתום – ההפך","מחלוקת – ההפך","דחייה"]],
["He never ____ his mistake, insisting until the end that he had acted correctly.",["acknowledged","denied","defended","forgot"],1,"התעקש שפעל נכון ← מעולם לא הודה בטעות. denied סותר: הוא דווקא הכחיש.","הוא מעולם לא הודה בטעותו, והתעקש עד הסוף שפעל נכון.",["הודה ב-, הכיר ב-","הכחיש – הוא דווקא כן הכחיש","הגן על","שכח – לא קשור להתעקשות"]],
["The rules are so ____ that even a minor delay can lead to disqualification.",["stringent","lenient","flexible","vague"],1,"אפילו איחור קטן גורם לפסילה ← כללים מחמירים.","הכללים כל כך מחמירים, שאפילו איחור קטן עלול להוביל לפסילה.",["מחמירים","מקלים – ההפך","גמישים – ההפך","מעורפלים"]],
["Without adequate funding, the research project is unlikely to remain ____.",["viable","obsolete","redundant","futile"],1,"בלי מימון הפרויקט לא יוכל להתקיים ← לא יישאר בר-קיימא.","בלי מימון מספק, לא סביר שפרויקט המחקר יישאר בר-קיימא.",["בר-קיימא, ישים","מיושן","מיותר","חסר תועלת – unlikely to remain futile לא הגיוני"]],
["Many early inventions seemed ____ at the time, yet they later transformed everyday life.",["trivial","revolutionary","essential","popular"],1,"yet = ניגוד: אז נראו שוליות, אבל אחר כך שינו את החיים.","המצאות מוקדמות רבות נראו שוליות בזמנו, אך מאוחר יותר הן שינו את חיי היומיום.",["שוליות","מהפכניות – אין ניגוד","חיוניות – אין ניגוד","פופולריות – אין ניגוד"]],
["The witness's testimony seriously ____ the defendant's alibi, since she had seen him at the station that evening.",["undermined","confirmed","strengthened","explained"],1,"היא ראתה אותו בתחנה, כלומר לא בבית – העדות ערערה את האליבי.","העדות של העדה ערערה מאוד את האליבי של הנאשם, כי היא ראתה אותו בתחנה באותו ערב.",["ערערה","אישרה – ההפך","חיזקה – ההפך","הסבירה"]],
["The professor's lectures were notoriously ____; students often found it hard to stay awake.",["tedious","stimulating","brief","entertaining"],1,"קשה להישאר ערים ← הרצאות משעממות ומייגעות.","ההרצאות של הפרופסור היו ידועות כמייגעות; לסטודנטים היה קשה להישאר ערים.",["מייגעות","מעוררות – ההפך","קצרות","משעשעות – ההפך"]],
["Not until the 1950s ____ the dangers of smoking widely recognized.",["were","was","had","did"],1,"משפט שמתחיל ב-Not until עובר להיפוך (כמו שאלה). הנושא the dangers ברבים, והמבנה סביל ← were recognized.","רק בשנות ה-50 הוכרו סכנות העישון באופן נרחב.",["were – רבים, סביל","was – יחיד, אבל dangers ברבים","had – צריך had been","did – לא בא עם recognized בסביל"]],
["The long drought has ____ the region's water supply, and farmers now face severe shortages.",["depleted","replenished","enriched","restored"],1,"מחסור חמור ← הבצורת דלדלה את המים.","הבצורת הארוכה דלדלה את אספקת המים באזור, והחקלאים מתמודדים עכשיו עם מחסור חמור.",["דלדלה","מילאה מחדש – ההפך","העשירה – ההפך","שיקמה – ההפך"]],
["Rather than ____ the problem, the report merely describes it.",["addressing","ignoring","noting","causing"],1,"merely describes = רק מתאר. במקום לטפל בבעיה (address = לטפל ב-), הוא רק מתאר.","במקום לטפל בבעיה, הדו״ח רק מתאר אותה.",["לטפל ב-","להתעלם – הוא לא מתעלם, הוא מתאר","לציין – זה בדיוק מה שהוא עושה","לגרום"]],
["The ancient manuscript is so ____ that it could crumble if touched.",["brittle","durable","robust","valuable"],1,"עלול להתפורר במגע ← שביר, פריך.","כתב היד העתיק כל כך פריך, שהוא עלול להתפורר אם נוגעים בו.",["פריך, שביר","עמיד – ההפך","חזק – ההפך","יקר ערך – לא מסביר התפוררות"]],
["Her ____ attention to detail made her an excellent editor; she never missed a single error.",["meticulous","careless","occasional","superficial"],1,"אף פעם לא פספסה טעות ← קפדנית מאוד.","תשומת הלב הקפדנית שלה לפרטים הפכה אותה לעורכת מצוינת; היא אף פעם לא פספסה טעות.",["קפדנית מאוד","רשלנית – ההפך","מזדמנת","שטחית – ההפך"]],
["Some species are especially ____ to extinction because they reproduce slowly and live in small areas.",["vulnerable","immune","resistant","indifferent"],1,"מתרבים לאט וחיים בשטח קטן ← פגיעים להכחדה.","יש מינים שפגיעים במיוחד להכחדה, כי הם מתרבים לאט וחיים בשטחים קטנים.",["פגיעים","חסינים – ההפך","עמידים – ההפך","אדישים"]],
["The central bank tried to ____ inflation by raising interest rates.",["curb","accelerate","ignore","stimulate"],1,"העלאת ריבית נועדה לרסן אינפלציה.","הבנק המרכזי ניסה לרסן את האינפלציה באמצעות העלאת הריבית.",["לרסן","להאיץ – ההפך","להתעלם","לעורר – ההפך"]],
["The difference between the two groups was ____, so the researchers concluded that the treatment had no real effect.",["negligible","substantial","remarkable","dramatic"],1,"אין השפעה אמיתית ← ההבדל זניח.","ההבדל בין שתי הקבוצות היה זניח, ולכן החוקרים הסיקו שלטיפול אין השפעה אמיתית.",["זניח","ניכר – ההפך","יוצא דופן – ההפך","דרמטי – ההפך"]],
["So ____ was the evidence against him that his lawyer advised him to admit guilt.",["overwhelming","weak","scarce","doubtful"],1,"So + תואר + was ... that = כל כך... ש. העורך דין המליץ להודות ← הראיות מכריעות.","הראיות נגדו היו כה מכריעות, שעורך הדין שלו המליץ לו להודות.",["מכריעות","חלשות – ההפך","מעטות – ההפך","מפוקפקות – ההפך"]],
["The new manager's ____ approach, focusing on practical solutions rather than theory, won the team's support.",["pragmatic","abstract","idealistic","hesitant"],1,"practical solutions rather than theory = גישה מעשית.","הגישה המעשית של המנהל החדש, שהתמקדה בפתרונות מעשיים ולא בתאוריה, זכתה לתמיכת הצוות.",["מעשית","מופשטת – ההפך","אידאליסטית – ההפך","מהססת"]]
];
const RS2 = [
["Hardly anyone expected the small company to survive the crisis, let alone emerge from it stronger.",["Few people thought the company would survive the crisis, and even fewer expected it to become stronger.","Most people expected the company to become stronger after the crisis.","The company did not survive the crisis, as most people expected.","Everyone predicted that the crisis would make the company stronger."],1,"hardly anyone = כמעט אף אחד. let alone = ובוודאי שלא. כמעט אף אחד לא ציפה שתשרוד, ועוד פחות שתתחזק.","כמעט אף אחד לא ציפה שהחברה הקטנה תשרוד את המשבר, ובוודאי שלא שתצא ממנו חזקה יותר.",["מעטים חשבו שתשרוד, ועוד פחות ציפו שתתחזק – זהה","רוב האנשים ציפו שתתחזק – הפוך","החברה לא שרדה – לא נאמר","כולם חזו – הפוך"]],
["The book's success owes less to its plot than to its vivid characters.",["The characters contributed more to the book's success than the plot did.","The plot was the main reason for the book's success.","The book succeeded despite its weak characters.","Neither the plot nor the characters contributed to its success."],1,"owes less to X than to Y = Y תרם יותר. הדמויות תרמו יותר מהעלילה.","הצלחת הספר נובעת פחות מהעלילה ויותר מהדמויות החיות שבו.",["הדמויות תרמו יותר מהעלילה – זהה","העלילה הייתה הסיבה העיקרית – הפוך","למרות דמויות חלשות – הפוך","אף אחד מהם לא תרם – סותר"]],
["Were it not for the volunteers, the festival could not have taken place.",["The festival took place without the help of volunteers.","The festival took place thanks to the volunteers.","The volunteers did not want the festival to take place.","The festival was canceled because there were no volunteers."],2,"Were it not for = If it were not for = אלמלא. אלמלא המתנדבים – לא היה פסטיבל. כלומר הוא התקיים בזכותם.","אלמלא המתנדבים, הפסטיבל לא היה יכול להתקיים.",["התקיים בלי מתנדבים – הפוך","התקיים בזכות המתנדבים – זהה","המתנדבים לא רצו – לא נאמר","בוטל – הפוך, הוא כן התקיים"]],
["The findings, while interesting, are far from conclusive.",["The findings are interesting and prove the theory beyond doubt.","Although the findings are interesting, they do not settle the question.","The findings are neither interesting nor reliable.","The findings are conclusive but not interesting."],2,"far from conclusive = רחוק מלהיות חד-משמעי. מעניין, אבל לא מכריע.","הממצאים, אף שהם מעניינים, רחוקים מלהיות חד-משמעיים.",["מוכיחים מעבר לכל ספק – הפוך","מעניינים אבל לא מכריעים – זהה","לא מעניינים – סותר","חד-משמעיים – הפוך"]],
["Only after the bridge collapsed did the authorities admit that it had been poorly maintained.",["The authorities admitted the bridge was poorly maintained before it collapsed.","It was not until the bridge collapsed that the authorities acknowledged its poor maintenance.","The bridge collapsed even though it had been well maintained.","The authorities never admitted that the bridge was poorly maintained."],2,"Only after X did Y = רק אחרי X קרה Y. רק אחרי הקריסה הודו.","רק אחרי שהגשר קרס הודו הרשויות שהוא תוחזק בצורה גרועה.",["הודו לפני – הפוך","רק אחרי הקריסה הכירו בתחזוקה הגרועה – זהה","היה מתוחזק היטב – הפוך","אף פעם לא הודו – הפוך"]],
["The new law is unlikely to deter criminals, let alone eliminate crime.",["The law will probably not even discourage criminals, so it certainly will not end crime.","The law will end crime but will not discourage criminals.","The law is likely to discourage criminals and eliminate crime.","Criminals will support the new law."],1,"let alone = ובוודאי שלא. אם החוק לא ירתיע – בטח שלא יחסל פשיעה.","לא סביר שהחוק החדש ירתיע עבריינים, ובוודאי שלא יחסל את הפשיעה.",["אפילו לא ירתיע, ובטח לא יחסל – זהה","יחסל אבל לא ירתיע – הפוך","צפוי להרתיע ולחסל – הפוך","עבריינים יתמכו – לא נאמר"]],
["In no way does the report suggest that the policy has failed.",["The report clearly states that the policy has failed.","The report does not imply at all that the policy was unsuccessful.","The report suggests several ways the policy could fail.","The report was written after the policy failed."],2,"In no way = בשום אופן לא. הדו״ח לא רומז כלל לכישלון.","הדו״ח בשום אופן לא רומז שהמדיניות נכשלה.",["קובע שנכשלה – הפוך","לא רומז כלל לכישלון – זהה","מציע דרכים להיכשל – לא נאמר","נכתב אחרי הכישלון – לא נאמר"]],
["Much as he admired the artist, he could not bring himself to buy the painting.",["He bought the painting because he admired the artist.","Although he admired the artist greatly, he could not make himself buy the painting.","He did not admire the artist, so he did not buy the painting.","He bought the painting even though he disliked the artist."],2,"Much as = although (אף על פי ש... מאוד). could not bring himself = לא הצליח לגרום לעצמו.","אף שהעריץ מאוד את האמן, הוא לא הצליח להביא את עצמו לקנות את הציור.",["קנה – הפוך","העריץ אבל לא הצליח לקנות – זהה","לא העריץ – הפוך","קנה ולא אהב – הפוך"]],
["The project was abandoned not for lack of funds but for lack of interest.",["The project was stopped because people were not interested in it, not because there was no money.","The project was stopped because there was no money.","The project continued despite the lack of interest.","There was neither money nor interest, so the project was stopped."],1,"not for X but for Y = לא בגלל X אלא בגלל Y. הסיבה: חוסר עניין.","הפרויקט ננטש לא בגלל מחסור בכסף אלא בגלל חוסר עניין.",["חוסר עניין, לא כסף – זהה","חוסר כסף – הפוך","נמשך – הפוך","גם כסף וגם עניין – מוסיף סיבה שנשללה"]],
["Seldom has a single discovery had such a profound effect on medicine.",["Discoveries often have a profound effect on medicine.","It is rare for one discovery to influence medicine so deeply.","The discovery had little effect on medicine.","Medicine has seldom been studied in depth."],2,"Seldom = לעתים רחוקות (פותח היפוך). נדיר שתגלית אחת השפיעה כל כך עמוק.","רק לעתים רחוקות הייתה לתגלית אחת השפעה כה עמוקה על הרפואה.",["לעתים קרובות – הפוך","נדיר שתגלית אחת תשפיע כל כך – זהה","השפעה מועטה – הפוך","רפואה נחקרה מעט – משמעות אחרת"]],
["The museum is open to the public, provided that visitors book their tickets in advance.",["Visitors may enter the museum only if they have booked tickets beforehand.","Tickets can be bought only at the museum.","The museum is closed to visitors who booked in advance.","Visitors do not need to book tickets."],1,"provided that = בתנאי ש-. כניסה רק בהזמנה מראש.","המוזיאון פתוח לציבור, בתנאי שהמבקרים מזמינים כרטיסים מראש.",["רק עם הזמנה מראש – זהה","רק בקופה – סותר","סגור למי שהזמין – הפוך","לא צריך להזמין – הפוך"]],
["Had it not been for the doctor's quick response, the patient might not have survived.",["The patient died despite the doctor's quick response.","The doctor's quick response may have saved the patient's life.","The doctor responded slowly, but the patient survived.","The patient survived without any medical help."],2,"Had it not been for = אלמלא. התגובה המהירה אולי הצילה אותו.","אלמלא התגובה המהירה של הרופא, ייתכן שהחולה לא היה שורד.",["מת – הפוך","התגובה המהירה אולי הצילה את חייו – זהה","הגיב לאט – הפוך","בלי עזרה – הפוך"]],
["The company's profits rose, albeit more slowly than analysts had predicted.",["The profits rose faster than analysts had expected.","The profits increased, but at a slower rate than analysts had forecast.","The profits fell, as analysts had predicted.","Analysts predicted that profits would not rise."],2,"albeit = אם כי. עלו, אבל לאט יותר מהתחזית.","הרווחים של החברה עלו, אם כי לאט יותר ממה שחזו האנליסטים.",["מהר יותר – הפוך","עלו, אבל בקצב איטי מהתחזית – זהה","ירדו – הפוך","חזו שלא יעלו – סותר"]],
["Little did the explorers know that the island had already been mapped.",["The explorers knew that the island had been mapped.","The explorers were not aware that the island had already been mapped.","The explorers mapped the island for the first time.","The explorers knew little about maps."],2,"Little did X know = X כלל לא ידע. החוקרים לא ידעו שהאי כבר מופה.","החוקרים כלל לא ידעו שהאי כבר מופה.",["ידעו – הפוך","לא היו מודעים לכך שכבר מופה – זהה","מיפו לראשונה – סותר","ידעו מעט על מפות – מלכודת מילולית"]]
];
const RC2 = [
{ id:"p5", title:"The placebo effect", text:[
"A placebo is a treatment with no active ingredient, such as a sugar pill. Remarkably, patients who receive placebos often report real improvements in their symptoms, particularly pain, nausea and fatigue. For decades, researchers regarded this “placebo effect” merely as a nuisance – something that had to be controlled for in clinical trials so that the true effect of a drug could be measured.",
"More recently, however, scientists have begun to study the placebo effect in its own right. Brain-imaging studies have shown that when patients expect relief, their brains release natural painkillers, suggesting that the effect is not simply imaginary. Expectation appears to be crucial: in one study, an expensive-looking placebo reduced pain more than an identical pill that patients were told was cheap.",
"Perhaps most surprising are “open-label” placebos. In several small trials, patients were told explicitly that they were receiving a pill with no active ingredient, yet many still reported feeling better. Some researchers suggest that the ritual of taking a pill, combined with the attention of a caring doctor, may be enough to trigger the body's own healing responses.",
"Nevertheless, experts caution against exaggerating these findings. Placebos do not shrink tumors or cure infections, and relying on them instead of proven treatments could be dangerous. Their value, most agree, lies in complementing – not replacing – conventional medicine."],
 qs:[
["In the past, researchers mainly viewed the placebo effect as -",["a problem to be controlled for in drug trials","a promising new treatment","proof that drugs do not work","a dangerous side effect"],1,"פסקה 1: merely as a nuisance – something that had to be controlled for in clinical trials.","בעבר, חוקרים ראו באפקט הפלצבו בעיקר –",["בעיה שצריך לנטרל בניסויי תרופות","טיפול חדש ומבטיח","הוכחה שתרופות לא עובדות","תופעת לוואי מסוכנת"]],
["The brain-imaging studies in paragraph 2 suggest that -",["the placebo effect has a real physical basis","patients who expect relief feel more pain","natural painkillers work better than drugs","the placebo effect is entirely imaginary"],1,"המוח משחרר משככי כאבים טבעיים ← the effect is not simply imaginary – יש לו בסיס פיזי.","מחקרי הדמיית המוח בפסקה 2 מרמזים ש –",["לאפקט יש בסיס פיזי אמיתי","מי שמצפה להקלה כואב יותר","משככים טבעיים טובים מתרופות","האפקט כולו דמיוני"]],
["The study comparing expensive-looking and cheap pills shows that -",["cheap pills contain fewer active ingredients","patients' expectations influence the effect of a placebo","expensive drugs are always more effective","patients prefer cheap treatments"],2,"Expectation appears to be crucial – הגלולות זהות, רק הציפייה שונה.","המחקר שהשווה גלולה שנראית יקרה לגלולה זולה מראה ש –",["בגלולות זולות פחות חומר פעיל","הציפיות של המטופלים משפיעות על האפקט","תרופות יקרות תמיד יעילות יותר","מטופלים מעדיפים טיפול זול"]],
["What is surprising about “open-label” placebos?",["They contain a small amount of active ingredient.","They helped even though patients knew they were placebos.","They were tested on thousands of patients.","They cured infections."],2,"patients were told explicitly... yet many still reported feeling better.","מה מפתיע בפלצבו 'גלוי'?",["יש בהם מעט חומר פעיל","עזרו למרות שהמטופלים ידעו שזה פלצבו","נוסו על אלפי מטופלים – הניסויים היו קטנים","ריפאו זיהומים – הפסקה האחרונה אומרת ההפך"]],
["The author's attitude in the last paragraph is best described as -",["cautious","enthusiastic","hostile","indifferent"],1,"experts caution against exaggerating – גישה זהירה ומאוזנת.","הגישה של הכותב בפסקה האחרונה היא –",["זהירה","נלהבת","עוינת","אדישה"]]]},
{ id:"p6", title:"The myth of multitasking", text:[
"Many people believe they are skilled at multitasking – answering emails while listening to a lecture, for instance, or texting while watching television. Research, however, paints a different picture. Studies in cognitive psychology consistently show that the brain does not truly perform two demanding tasks at once. Instead, it switches rapidly between them, and each switch carries a small cost in time and accuracy.",
"These costs, though individually negligible, quickly add up. In one well-known experiment, participants who were frequently interrupted took significantly longer to complete a task and made more errors than those who worked without interruption. Paradoxically, people who multitask most often tend to perform worse on tests of attention than those who rarely do, perhaps because constant switching makes it harder to filter out irrelevant information.",
"This is not to say that all combinations of activities are equally problematic. Tasks that are highly automatic, such as walking, can usually be combined with conversation without much difficulty. The trouble arises when both tasks require conscious attention – which is precisely why talking on the phone while driving in heavy traffic is considered dangerous, even with a hands-free device.",
"For students, the implications are clear. In some studies, simply having a phone nearby while studying – even one that is switched off – slightly reduced performance, presumably because part of the mind remained occupied with it."],
 qs:[
["According to the passage, when people “multitask,” the brain -",["handles both tasks at exactly the same time","switches back and forth between the tasks","ignores the less important task","works faster than usual"],2,"it switches rapidly between them – עובר במהירות ביניהן.","לפי הקטע, כשאנשים 'עושים כמה דברים במקביל', המוח –",["מבצע את שתיהן בדיוק באותו זמן – הקטע שולל זאת","עובר הלוך וחזור בין המשימות","מתעלם מהמשימה הפחות חשובה","עובד מהר מהרגיל"]],
["The word “negligible” in paragraph 2 is closest in meaning to -",["very small","very important","impossible to measure","harmful"],1,"though individually negligible, quickly add up – כל אחד קטן מאוד, אבל הם מצטברים.","המילה negligible בפסקה 2 קרובה במשמעותה ל –",["קטן מאוד","חשוב מאוד","שאי אפשר למדוד","מזיק"]],
["What is “paradoxical” about frequent multitaskers?",["They enjoy multitasking less than others.","Although they multitask the most, they tend to have weaker attention.","They are better at filtering out irrelevant information.","They rarely make errors."],2,"מי שעושה זאת הכי הרבה – מצליח פחות במבחני קשב. זה הפרדוקס.","מה 'פרדוקסלי' באנשים שעושים הרבה דברים במקביל?",["נהנים מזה פחות","למרות שהם עושים זאת הכי הרבה, הקשב שלהם חלש יותר","מסננים מידע לא רלוונטי טוב יותר – הפוך","כמעט לא טועים – הפוך"]],
["According to paragraph 3, walking while talking is usually not a problem because -",["walking is a highly automatic activity","conversations are usually short","walking improves attention","people walk slowly while talking"],1,"Tasks that are highly automatic, such as walking.","לפי פסקה 3, הליכה תוך כדי שיחה בדרך כלל לא בעייתית כי –",["הליכה היא פעולה אוטומטית מאוד","שיחות קצרות","הליכה משפרת קשב","הולכים לאט כשמדברים"]],
["Which of the following can be inferred from the last paragraph?",["Students may benefit from keeping their phones out of the room while studying.","Phones that are switched off have no effect on students.","Students study better with background music.","Most students are skilled at multitasking."],1,"אפילו טלפון כבוי בקרבת מקום פוגע מעט ← כדאי להרחיק אותו. האפשרות שטלפון כבוי לא משפיע סותרת את הקטע.","מה אפשר להסיק מהפסקה האחרונה?",["כדאי להוציא את הטלפון מהחדר בזמן לימוד","טלפון כבוי לא משפיע – סותר","מוזיקה ברקע עוזרת – לא נאמר","רוב הסטודנטים טובים בזה – לא נאמר"]]]}
];
const GR2 = [
["Not until he arrived home ____ that he had lost his keys.",["did he realize","he realized","he did realize","realized he"],"Not until בתחילת משפט ← היפוך כמו בשאלה: did + נושא + פועל.","רק כשהגיע הביתה הוא הבין שאיבד את המפתחות.",{"did he realize":"היפוך נכון אחרי Not until","he realized":"סדר רגיל – לא אחרי Not until בתחילת משפט","he did realize":"סדר רגיל עם do מודגש – לא היפוך","realized he":"סדר שגוי"}],
["She would rather you ____ the truth now than later.",["told","tell","will tell","telling"],"would rather + נושא אחר + עבר פשוט (משמעות של הווה/עתיד).","היא מעדיפה שתגיד את האמת עכשיו ולא אחר כך.",{"told":"עבר פשוט – נכון אחרי would rather + נושא","tell":"צורת בסיס – רק כשאין נושא חדש (I would rather tell)","will tell":"עתיד – לא אחרי would rather","telling":"ing – לא מתאים"}],
["The report, ____ was published last week, caused a public debate.",["which","that","who","what"],"פסוקית בין פסיקים (מידע נוסף) ← which. that לא בא אחרי פסיק.","הדו״ח, שפורסם בשבוע שעבר, עורר דיון ציבורי.",{"which":"נכון – לדברים, גם אחרי פסיק","that":"לא בא אחרי פסיק","who":"לאנשים","what":"לא משמש כמילת זיקה"}],
["Hardly ____ the meeting begun when the fire alarm went off.",["had","has","did","was"],"Hardly ... when = מיד כש-. אחרי Hardly בתחילת משפט ← היפוך, ובעבר שקדם לעבר ← had begun.","הישיבה בקושי התחילה כשאזעקת האש הופעלה.",{"had":"had begun – past perfect בהיפוך","has":"הווה מושלם – לא מתאים ל-went off","did":"did begin – לא מתאים לצורה begun","was":"was begun – סביל, לא הגיוני"}],
["If she had studied medicine, she ____ a doctor now.",["would be","would have been","will be","had been"],"תנאי מעורב: עבר (had studied) ← תוצאה בהווה (now) ← would be.","אילו למדה רפואה, היא הייתה רופאה עכשיו.",{"would be":"תוצאה בהווה – now","would have been":"תוצאה בעבר – לא מתאים ל-now","will be":"עתיד – לא בתנאי לא מציאותי","had been":"לא בא בחלק התוצאה"}],
["The number of students in the program ____ increased this year.",["has","have","are","were"],"The number of = המספר (יחיד) ← has. לעומת a number of students = הרבה סטודנטים (רבים).","מספר הסטודנטים בתוכנית עלה השנה.",{"has":"יחיד – the number","have":"רבים – מתאים ל-a number of","are":"צריך פועל עם increased – has increased","were":"לא מתאים"}],
["The more carefully you read the questions, ____ mistakes you will make.",["the fewer","the less","fewer","less"],"the more..., the fewer... ומאחר ש-mistakes נספרות ← fewer.","ככל שתקרא את השאלות בזהירות רבה יותר, כך תעשה פחות טעויות.",{"the fewer":"נכון – the... the..., ונספרות","the less":"less לדברים שלא נספרים","fewer":"חסר the במבנה the more... the...","less":"חסר the ולא מתאים לנספרים"}],
["He denied ____ the documents.",["having seen","to see","to have seen","that he see"],"deny + ing (having seen = שראה קודם).","הוא הכחיש שראה את המסמכים.",{"having seen":"deny + ing – נכון","to see":"deny לא בא עם to","to have seen":"deny לא בא עם to","that he see":"צריך that he had seen"}],
["By next June, they ____ in this house for ten years.",["will have lived","will live","have lived","lived"],"By + נקודה בעתיד + for (משך) ← future perfect: will have lived.","עד יוני הבא, הם יגורו בבית הזה עשר שנים.",{"will have lived":"future perfect – נכון","will live":"עתיד פשוט – לא מבטא 'עד אז כבר'","have lived":"הווה מושלם – לא לעתיד","lived":"עבר"}],
["Each of the participants ____ given a questionnaire.",["was","were","have been","are"],"Each of = כל אחד מ- ← יחיד: was.","כל אחד מהמשתתפים קיבל שאלון.",{"was":"יחיד – each","were":"רבים","have been":"רבים","are":"רבים והווה"}],
["The museum, ____ collection includes ancient coins, is closed on Mondays.",["whose","which","that","its"],"שייכות (האוסף שלו) ← whose.","המוזיאון, שהאוסף שלו כולל מטבעות עתיקים, סגור בימי שני.",{"whose":"שייכות – נכון","which":"לא מבטא שייכות","that":"לא אחרי פסיק ולא שייכות","its":"its לא מחבר פסוקית"}],
["I wish I ____ more time to prepare for the exam last month.",["had had","have had","would have","had"],"משאלה על העבר (last month) ← wish + past perfect: had had.","הלוואי שהיה לי יותר זמן להתכונן למבחן בחודש שעבר.",{"had had":"past perfect – משאלה על העבר","have had":"הווה מושלם – לא אחרי wish","would have":"לא מתאים לעצמי עם wish","had":"עבר פשוט – משאלה על ההווה, לא על last month"}],
["She is said ____ the company in 2010.",["to have founded","to found","founding","that founded"],"is said + to have + V3 לפעולה בעבר (2010).","אומרים שהיא ייסדה את החברה ב-2010.",{"to have founded":"פעולה בעבר – נכון","to found":"פעולה בהווה – לא מתאים ל-2010","founding":"לא בא אחרי is said","that founded":"מבנה שגוי"}],
["____ the weather been better, we would have gone hiking.",["Had","If","Were","Should"],"Had + נושא + V3 = If ... had. if היה מחייב 'If the weather had been'.","אילו מזג האוויר היה טוב יותר, היינו יוצאים לטיול.",{"Had":"היפוך של If ... had – נכון","If":"צריך had: If the weather had been","Were":"Were the weather better – בלי been","Should":"לתנאי עתידי"}]
];
const WF2 = [
["The ____ of the data was questioned by several experts.","rely",["reliability"],"אחרי the צריך שם עצם: rely ← reliable ← reliability.","מהימנות הנתונים הוטלה בספק על ידי כמה מומחים.","שם עצם (אחרי the)"],
["The two theories are completely ____; they cannot both be true.","compatible",["incompatible"],"לא יכולות להיות נכונות שתיהן ← לא תואמות: in + compatible.","שתי התאוריות סותרות לחלוטין; הן לא יכולות להיות נכונות שתיהן.","תואר עם תחילית שלילה"],
["The government promised to ____ the country's borders.","strong",["strengthen"],"אחרי to צריך פועל: strong ← strength ← strengthen.","הממשלה הבטיחה לחזק את גבולות המדינה.","פועל (אחרי to)"],
["Her ____ finally paid off when she won the scholarship.","persist",["persistence"],"אחרי her צריך שם עצם: persist ← persistence.","ההתמדה שלה השתלמה סוף סוף כשזכתה במלגה.","שם עצם (אחרי her)"],
["The results were ____ different from those of the previous study.","significant",["significantly"],"מתאר את התואר different ← תואר הפועל: significantly.","התוצאות היו שונות באופן משמעותי מאלה של המחקר הקודם.","תואר הפועל (לפני תואר)"],
["He made an ____ mistake, so nobody blamed him.","intention",["unintentional"],"אף אחד לא האשים ← טעות לא מכוונת: un + intention + al.","הוא עשה טעות לא מכוונת, ולכן אף אחד לא האשים אותו.","תואר עם תחילית שלילה"],
["The ____ that prices will keep rising may be wrong.","assume",["assumption"],"אחרי the צריך שם עצם: assume ← assumption.","ההנחה שהמחירים ימשיכו לעלות עלולה להיות שגויה.","שם עצם (אחרי the)"],
["The scientists ____ the model so that students could understand it.","simple",["simplified"],"צריך פועל בעבר: simple ← simplify ← simplified.","המדענים פישטו את המודל כדי שסטודנטים יוכלו להבין אותו.","פועל בעבר"],
["It is ____ believed that sleep improves memory.","wide",["widely"],"מתאר את הפועל believed ← תואר הפועל: widely.","מקובל מאוד להאמין ששינה משפרת את הזיכרון.","תואר הפועל"],
["The ____ of the old system caused long delays.","efficient",["inefficiency"],"עיכובים ארוכים ← חוסר יעילות: in + efficient + cy.","חוסר היעילות של המערכת הישנה גרם לעיכובים ארוכים.","שם עצם עם תחילית שלילה"],
["The new law ____ people from using their cars in the city center.","courage",["discourages"],"discourage from = להניא מ-. נושא יחיד בהווה ← discourages.","החוק החדש מניא אנשים מלהשתמש במכוניות במרכז העיר.","פועל עם תחילית שלילה, גוף שלישי"],
["The ____ of children makes them ask many questions.","curious",["curiosity"],"אחרי the צריך שם עצם: curious ← curiosity.","הסקרנות של ילדים גורמת להם לשאול שאלות רבות.","שם עצם (אחרי the)"],
["The project suffered from a ____ of qualified workers.","short",["shortage"],"אחרי a צריך שם עצם: short ← shortage = מחסור.","הפרויקט סבל ממחסור בעובדים מקצועיים.","שם עצם (אחרי a)"],
["The damage was ____, so it could never be repaired.","reverse",["irreversible"],"אי אפשר לתקן ← בלתי הפיך: ir + reverse + ible.","הנזק היה בלתי הפיך, ולכן אי אפשר היה לתקן אותו לעולם.","תואר עם תחילית שלילה"],
["Many people are ____ of the risks of eating too much sugar.","aware",["unaware"],"המשמעות: לא מודעים ← un + aware.","אנשים רבים אינם מודעים לסיכונים שבאכילת יותר מדי סוכר.","תואר עם תחילית שלילה"],
["The company's ____ into Asia was very successful.","expand",["expansion"],"אחרי company's צריך שם עצם: expand ← expansion.","ההתרחבות של החברה לאסיה הצליחה מאוד.","שם עצם (אחרי 's)"]
];

const sc0 = D.sc.length, rs0 = D.rs.length, gr0 = D.gr.length, wf0 = D.wf.length;
SC2.forEach((x,i)=>{ D.sc.push([x[0],x[1],x[2],x[3]]); X['sc'+(sc0+i)] = {tr:x[4], g:x[5]}; });
RS2.forEach((x,i)=>{ D.rs.push([x[0],x[1],x[2],x[3]]); X['rs'+(rs0+i)] = {tr:x[4], g:x[5]}; });
RC2.forEach(p=>{ D.rc.push({id:p.id, title:p.title, text:p.text, qs:p.qs.map(q=>[q[0],q[1],q[2],q[3]])}); p.qs.forEach((q,i)=>{ X[p.id+'_'+i] = {tr:q[4], g:q[5]}; }); });
GR2.forEach((x,i)=>{ D.gr.push([x[0],x[1],1,x[2]]); X['gr'+(gr0+i)] = {tr:x[3], t:x[4]}; });
WF2.forEach((x,i)=>{ D.wf.push([x[0],x[1],x[2],x[3]]); X['wf'+(wf0+i)] = {tr:x[4], pos:x[5]}; });
})();
