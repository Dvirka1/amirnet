window.DATA = (function () {
// word|hebrew   (connectors first, marked with category)
const CONN = `however|אולם, עם זאת|ניגוד
nevertheless|למרות זאת|ניגוד
nonetheless|אף על פי כן|ניגוד
yet|אך, ובכל זאת|ניגוד
although / though|למרות ש- (+משפט)|ניגוד
even though|אף על פי ש-|ניגוד
despite / in spite of|למרות (+שם עצם / ing)|ניגוד
whereas / while|בעוד ש-|ניגוד
on the other hand|מצד שני|ניגוד
rather than|במקום, ולא|ניגוד
instead of|במקום|ניגוד
unlike|בניגוד ל-|ניגוד
regardless of|ללא קשר ל-, בלי להתחשב ב-|ניגוד
contrary to|בניגוד ל-|ניגוד
because|כי, מפני ש- (+משפט)|סיבה
because of / due to / owing to|בגלל (+שם עצם)|סיבה
since / as|מכיוון ש-|סיבה
therefore / thus / hence|לכן|תוצאה
consequently / as a result|כתוצאה מכך|תוצאה
so that|כדי ש-|מטרה
in order to|כדי ל-|מטרה
moreover / furthermore|יתרה מזאת|הוספה
in addition / besides|בנוסף|הוספה
as well as|וגם, כמו גם|הוספה
not only... but also|לא רק... אלא גם|הוספה
unless|אלא אם כן (= אם לא)|תנאי
provided that|בתנאי ש-|תנאי
otherwise|אחרת, אם לא כן|תנאי
whether|האם; בין אם|תנאי
similarly / likewise|באופן דומה|דמיון
for instance / for example|לדוגמה|דוגמה
such as|כגון|דוגמה
in fact / indeed|למעשה; אכן|חיזוק
hardly / barely / scarcely|בקושי, כמעט לא|שלילה
neither... nor|לא... וגם לא|שלילה
rarely / seldom|לעתים רחוקות|שלילה
no longer|כבר לא|זמן
yet to (have yet to)|עדיין לא (עשה)|זמן
until / not until|עד ש- / רק כאשר|זמן
once|ברגע ש-|זמן
by the time|עד שכבר, עד ש-|זמן
no sooner... than|מיד לאחר ש-|זמן`;
const WORDS = `abandon|לנטוש
abundant|שופע, רב
accurate|מדויק
achieve|להשיג
acquire|לרכוש
adapt|להסתגל
adequate|מספק, הולם
adjacent|סמוך, צמוד
admire|להעריץ
adopt|לאמץ
advantage|יתרון
adverse|שלילי, מזיק
advocate|לתמוך, לצדד; תומך
affect|להשפיע על
aggressive|תוקפני
alter|לשנות
ambiguous|דו-משמעי
ample|רב, די והותר
ancient|עתיק
anticipate|לצפות מראש
apparent|נראה לעין, ברור
approach|גישה; להתקרב
appropriate|מתאים, הולם
approximately|בערך
assume|להניח
attempt|ניסיון; לנסות
attribute|לייחס; תכונה
authentic|אמיתי, מקורי
available|זמין
avoid|להימנע
aware|מודע
benefit|תועלת; להועיל
bias|הטיה, דעה קדומה
brief|קצר
burden|נטל
capable|מסוגל
cease|לחדול
challenge|אתגר
circumstances|נסיבות
claim|טענה; לטעון
coincide|לחול בו-זמנית
collapse|קריסה; לקרוס
commence|להתחיל
comprehensive|מקיף
conceal|להסתיר
concept|מושג
conclude|להסיק; לסיים
conduct|לערוך, לנהל; התנהגות
confirm|לאשר
conflict|סכסוך, עימות
consequence|תוצאה, השלכה
considerable|ניכר
consist of|להיות מורכב מ-
constant|קבוע
constraint|מגבלה
contemporary|עכשווי, בן אותה תקופה
contradict|לסתור
contribute|לתרום
controversial|שנוי במחלוקת
convince|לשכנע
crucial|מכריע, חיוני
cultivate|לטפח; לעבד אדמה
curious|סקרן
current|נוכחי
decline|ירידה; לרדת; לסרב
decrease|ירידה; להפחית
deliberately|בכוונה
demand|דרישה; לדרוש
deny|להכחיש
depict|לתאר, לצייר
deprive|לשלול, למנוע מ-
derive|לגזור, לנבוע
detect|לגלות, לזהות
deteriorate|להידרדר
determine|לקבוע
devote|להקדיש
diminish|להצטמצם, להפחית
disclose|לחשוף, לגלות
display|להציג; תצוגה
dispute|מחלוקת, ויכוח
distinct|נבדל, ברור
distinguish|להבחין
distribute|לחלק, להפיץ
diverse|מגוון
dominant|דומיננטי, שולט
doubt|ספק; לפקפק
drastic|קיצוני
durable|עמיד
eager|להוט
efficient|יעיל
elaborate|מפורט; להרחיב
eliminate|לבטל, לחסל
emerge|לצוץ, להופיע
emphasize|להדגיש
enable|לאפשר
encounter|להיתקל ב-; מפגש
endanger|לסכן
enhance|לשפר, להגביר
enormous|עצום
ensure|להבטיח
entire|שלם, כל ה-
essential|חיוני
establish|לייסד; לבסס
estimate|הערכה; להעריך
evaluate|להעריך, לשפוט
eventually|בסופו של דבר
evidence|ראיה, הוכחה
evident|ברור, גלוי
evolve|להתפתח
exaggerate|להגזים
exceed|לעלות על, לחרוג
exclude|להוציא מן הכלל
expand|להתרחב
expose|לחשוף
extensive|נרחב
extinct|נכחד
facilitate|להקל, לאפשר
feasible|ישים, אפשרי
fierce|עז, פראי
flexible|גמיש
flourish|לשגשג, לפרוח
fragile|שביר
frequent|תכוף
fundamental|יסודי, בסיסי
generate|לייצר, ליצור
genuine|אמיתי, כן
gradual|הדרגתי
grant|להעניק; מענק
hazardous|מסוכן
hesitate|להסס
hostile|עוין
identical|זהה
ignore|להתעלם
illustrate|להמחיש
immense|עצום
impact|השפעה
implement|ליישם
imply|לרמוז
impose|לכפות, להטיל
incentive|תמריץ
inconclusive|לא חד-משמעי
indicate|להצביע על
inevitable|בלתי נמנע
inherit|לרשת
initial|ראשוני
innovative|חדשני
insist|להתעקש
inspire|לעורר השראה
intend|להתכוון
intense|עז, אינטנסיבי
interpret|לפרש
investigate|לחקור
isolated|מבודד
justify|להצדיק
lack|חוסר; לחסור
legitimate|לגיטימי, חוקי
likely|סביר
maintain|לשמור, לתחזק; לטעון
major|עיקרי, גדול
merely|רק, בסך הכול
migrate|לנדוד
modest|צנוע
monitor|לפקח, לעקוב
mutual|הדדי
neglect|להזניח
negotiate|לנהל משא ומתן
notion|רעיון, מושג
numerous|רבים
objective|מטרה; אובייקטיבי
obscure|לא ידוע; מעורפל
obstacle|מכשול
obtain|להשיג
obvious|ברור מאליו
occur|להתרחש
oppose|להתנגד
ordinary|רגיל
origin|מקור
outcome|תוצאה
overcome|להתגבר
participate|להשתתף
perceive|לתפוס, להבחין
permanent|קבוע, תמידי
persuade|לשכנע
phenomenon|תופעה
plausible|סביר, מתקבל על הדעת
possess|להחזיק, להיות בעל
precise|מדויק
predict|לחזות
preserve|לשמר
prevent|למנוע
previous|קודם
primary|ראשי, עיקרי
principle|עיקרון
prohibit|לאסור
prominent|בולט, ידוע
promote|לקדם
propose|להציע
prosper|לשגשג
provide|לספק
pursue|לשאוף ל-, לרדוף אחרי
rare|נדיר
reduce|להפחית
reject|לדחות
release|לשחרר
reluctant|מסויג, לא ששׂ
rely on|לסמוך על
remarkable|יוצא דופן
remote|מרוחק
replace|להחליף
require|לדרוש, להצריך
resemble|להיות דומה ל-
reserved|מאופק, שתקן; שמור
resist|להתנגד, לעמוד בפני
resolve|לפתור; להחליט
restore|לשחזר, להשיב
restrict|להגביל
retain|לשמר, להחזיק
reveal|לגלות, לחשוף
reverse|להפוך
rigid|נוקשה
sacrifice|להקריב; קורבן
scarce|מועט, נדיר
scatter|לפזר
secure|בטוח; להבטיח
seek|לחפש, לבקש
severe|חמור
significant|משמעותי
sincere|כן
solitary|בודד, של יחיד
sophisticated|מתוחכם
spontaneous|ספונטני
stable|יציב
strict|קפדני
subsequent|שלאחר מכן
substantial|ניכר, משמעותי
subtle|עדין, דק
sufficient|מספיק
superficial|שטחי
suppress|לדכא
survive|לשרוד
suspect|לחשוד; חשוד
sustain|לקיים, לשמר
tedious|מייגע
temporary|זמני
tend to|לנטות ל-
thorough|יסודי
threat|איום
tolerate|לסבול, להשלים עם
trait|תכונה
transform|לשנות צורה, להפוך
trivial|שולי, פעוט
ultimately|בסופו של דבר
undergo|לעבור (תהליך)
unique|ייחודי
urge|לדחוק, להפציר; דחף
vague|מעורפל
valid|תקף
vast|עצום, נרחב
verify|לאמת
vital|חיוני
vulnerable|פגיע
widespread|נפוץ
withdraw|לסגת; למשוך
yield|להניב; להיכנע`;
const vocab = [];
CONN.split("\n").forEach(l => { const p = l.split("|"); vocab.push({ w: p[0], h: p[1], c: "קישור: " + p[2] }); });
WORDS.split("\n").forEach(l => { const p = l.split("|"); vocab.push({ w: p[0], h: p[1], c: "" }); });

// a = correct option, 1-based
const sc = [
["Although the restaurant was small, it was always ____ with customers.",["empty","crowded","quiet","closed"],2,"although מסמן ניגוד: המסעדה קטנה – ובכל זאת תמיד מלאה (crowded)."],
["The scientist could not ____ her theory because she did not have enough evidence.",["prove","ignore","forget","refuse"],1,"בלי מספיק ראיות (evidence) אי אפשר להוכיח (prove) תיאוריה."],
["____ the heavy rain, the football game continued as planned.",["Because of","Despite","Unless","Therefore"],2,"ניגוד: גשם כבד, ובכל זאת המשחק נמשך. אחרי החסר בא שם עצם (the heavy rain) ולכן despite."],
["The old bridge was considered ____, so the city closed it to traffic.",["dangerous","beautiful","modern","popular"],1,"so = לכן. סגרו את הגשר כי הוא נחשב מסוכן."],
["Many animals ____ the winter by sleeping for long periods.",["survive","disappear","attack","celebrate"],1,"בעלי חיים שורדים (survive) את החורף בעזרת שינה ארוכה."],
["The new medicine was very ____; most patients recovered within a week.",["expensive","effective","rare","bitter"],2,"החלק השני מסביר: רוב החולים החלימו ← התרופה יעילה (effective)."],
["He was so ____ that he never shared his thoughts with anyone.",["talkative","generous","reserved","famous"],3,"מי שלא משתף אף אחד במחשבותיו הוא מאופק/שתקן (reserved). talkative = פטפטן – ההפך."],
["The museum's collection ____ of more than 2,000 paintings.",["consists","includes","contains","holds"],1,"רק consists מתחבר למילית of (consist of = מורכב מ-). שאר האפשרויות לא באות עם of."],
["The company had to ____ its prices because fewer people were buying its products.",["raise","reduce","repeat","reveal"],2,"פחות קונים ← החברה הורידה מחירים (reduce)."],
["Unlike his brother, who loves crowds, Tom prefers ____ activities such as reading.",["social","solitary","noisy","public"],2,"unlike = בניגוד ל-. האח אוהב המונים, טום מעדיף פעילויות של יחיד (solitary)."],
["The results of the study were ____, so the researchers decided to repeat it.",["obvious","inconclusive","impressive","permanent"],2,"חוזרים על ניסוי כשהתוצאות לא חד-משמעיות (inconclusive)."],
["Water is ____ for all living things; without it, they cannot survive.",["essential","harmful","optional","temporary"],1,"בלי מים אי אפשר לשרוד ← המים חיוניים (essential)."],
["The teacher ____ the importance of reading every day.",["emphasized","ignored","denied","hid"],1,"emphasize the importance = להדגיש את החשיבות. צירוף נפוץ מאוד."],
["The village is so ____ that it takes three hours to reach the nearest town.",["crowded","remote","modern","wealthy"],2,"שלוש שעות לעיר הקרובה ← הכפר מרוחק (remote)."],
["She was ____ to accept the job offer, since it meant moving far from her family.",["eager","reluctant","proud","delighted"],2,"היא תצטרך לעבור רחוק מהמשפחה ← היא לא ששה (reluctant). eager = להוטה – ההפך."],
["The ancient city was ____ by archaeologists in 1920 after being hidden for centuries.",["destroyed","discovered","built","abandoned"],2,"משהו שהיה מוסתר מאות שנים והארכאולוגים... גילו (discovered)."],
["The professor's explanation was so ____ that even beginners understood it.",["confusing","vague","clear","brief"],3,"אפילו מתחילים הבינו ← ההסבר ברור (clear). vague = מעורפל – ההפך."],
["____ he studied hard, he failed the exam.",["Because","Since","Although","Unless"],3,"למד קשה ונכשל – ניגוד. אחרי החסר בא משפט שלם ולכן although (ולא despite)."],
["The government introduced new laws ____ protect endangered species.",["so that","in order to","because","despite"],2,"אחרי החסר בא פועל בסיס (protect) ← in order to. so that דורש נושא ופועל (so that they protect)."],
["The price of oil has ____ sharply this year, from $60 to $90 a barrel.",["declined","risen","remained","stopped"],2,"מ-60 ל-90 – עלייה (risen). declined = ירד."],
["Some birds ____ thousands of kilometers each year to warmer regions.",["migrate","hibernate","imitate","hesitate"],1,"ציפורים שעוברות לאזורים חמים נודדות (migrate). hibernate = לישון שנת חורף."],
["The witness's story ____ the evidence found at the scene, so the police doubted him.",["supported","confirmed","contradicted","matched"],3,"המשטרה פקפקה בו ← הסיפור סתר (contradicted) את הראיות."],
["The storm caused ____ damage; hundreds of homes were destroyed.",["minor","extensive","invisible","temporary"],2,"מאות בתים נהרסו ← נזק נרחב (extensive)."],
["You will not be allowed to enter the building ____ you show your ID card.",["unless","because","although","so"],1,"unless = אלא אם כן. לא תיכנס אלא אם תציג תעודה."],
["The artist's early works were ignored, but ____ they became extremely valuable.",["previously","eventually","never","rarely"],2,"but מסמן מפנה: בהתחלה התעלמו, ובסופו של דבר (eventually) הפכו יקרי ערך."],
["The bacteria are so small that they can only be ____ with a microscope.",["heard","seen","touched","avoided"],2,"במיקרוסקופ רואים (seen)."],
["The two paintings look almost ____, but experts can tell them apart.",["identical","different","ancient","colorful"],1,"but: נראים כמעט זהים (identical), אבל מומחים מבדילים ביניהם."],
["The negotiations failed because neither side was willing to ____.",["compromise","argue","win","complain"],1,"משא ומתן נכשל כששום צד לא מוכן להתפשר (compromise)."],
["Smoking is ____ in all public buildings in many countries.",["required","prohibited","encouraged","common"],2,"עישון במבני ציבור – אסור (prohibited)."],
["The city's population ____ rapidly after the new factory opened, as many workers moved there.",["shrank","grew","disappeared","remained"],2,"עובדים רבים עברו לגור שם ← האוכלוסייה גדלה (grew)."],
["The film was based ____ a true story.",["in","at","on","of"],3,"based on = מבוסס על. צירוף קבוע."],
["____ being the youngest player on the team, she scored the most goals.",["Despite","Although","Because","However"],1,"ניגוד, ואחרי החסר בא being (צורת ing) ← Despite. Although צריך משפט מלא (although she was)."],
["The scientist's ____ discovery changed the way doctors treat the disease.",["trivial","significant","ordinary","false"],2,"גילוי ששינה את דרך הטיפול הוא משמעותי (significant)."],
["Plants need sunlight; ____, they cannot produce food.",["therefore","otherwise","moreover","similarly"],2,"otherwise = אחרת (אם לא כן). צמחים צריכים אור, אחרת לא יוכלו לייצר מזון."],
["The ____ of the experiment was to test whether the new drug reduces pain.",["objective","obstacle","outcome","origin"],1,"to test = לבדוק – זו המטרה (objective). outcome = תוצאה, מלכודת נפוצה."],
["The king was ____ by the people, who admired his wisdom and fairness.",["feared","hated","respected","ignored"],3,"העם העריץ את חוכמתו ← הוא היה מכובד (respected)."],
["The hikers were ____ to continue after the long climb, so they stopped to rest.",["too tired","tired enough","so tired","very tired"],1,"too + תואר + to = יותר מדי... בשביל. too tired to continue = עייפים מכדי להמשיך."],
["Because the instructions were so ____, many people assembled the furniture incorrectly.",["precise","vague","simple","detailed"],2,"הרכיבו לא נכון ← ההוראות היו מעורפלות (vague)."],
["The tiny island has ____ natural resources, so most goods must be imported.",["abundant","scarce","valuable","many"],2,"צריך לייבא כמעט הכול ← המשאבים מועטים (scarce). abundant = שופע – ההפך."],
["Researchers ____ that the number of tourists will double within ten years.",["predict","remember","regret","deny"],1,"will double = יוכפל בעתיד ← חוזים (predict)."]
];

const rs = [
["Few people knew about the plan before it was announced.",["Many people heard about the plan before it was announced.","The plan was announced because few people supported it.","Before the announcement, only a small number of people were aware of the plan.","After the plan was announced, few people knew about it."],3,"few = מעט. רק מעט אנשים ידעו לפני ההכרזה. מלכודות: אפשרות שהופכת את הכמות (many) ואפשרות שמעבירה את הזמן לאחרי ההכרזה."],
["Despite his lack of experience, Daniel was hired for the job.",["Daniel was hired because he had a lot of experience.","Although Daniel did not have much experience, he got the job.","Daniel did not get the job because he lacked experience.","Daniel gained experience before he was hired."],2,"despite = although: חסר ניסיון, ובכל זאת התקבל."],
["The museum will remain closed until the repairs are completed.",["The museum will reopen only after the repairs are finished.","The repairs will begin after the museum closes.","The museum closed because the repairs were finished.","The museum will stay open during the repairs."],1,"until = עד ש-. המוזיאון סגור עד סוף התיקונים ← ייפתח רק אחריהם."],
["Not only is the new phone cheaper, but it is also faster than the old one.",["The new phone is cheaper but slower than the old one.","The old phone is both cheaper and faster than the new one.","The new phone costs less and works faster than the old one.","The new phone is faster only because it is more expensive."],3,"not only... but also = שני יתרונות: זול יותר וגם מהיר יותר."],
["Had the driver been more careful, the accident would not have happened.",["The accident happened even though the driver was careful.","The accident happened because the driver was not careful enough.","The driver was careful, so there was no accident.","The driver became more careful after the accident."],2,"Had ... been = If ... had been (תנאי על העבר שלא קרה). בפועל הנהג לא נזהר והתאונה קרתה."],
["The book was hardly mentioned by critics when it first appeared.",["Critics wrote a great deal about the book when it was published.","When the book was first published, critics almost ignored it.","Critics strongly disliked the book when it first appeared.","The book was hard for critics to understand."],2,"hardly = כמעט לא (ולא קשה!). המבקרים כמעט לא הזכירו את הספר."],
["It is unlikely that the project will be finished on time.",["The project will probably not be completed by the deadline.","The project was finished earlier than expected.","Nobody knows when the project started.","The project will certainly be finished on time."],1,"unlikely = לא סביר ← כנראה לא יסתיים בזמן."],
["Tom's success was due more to hard work than to talent.",["Tom succeeded because he was talented, not because he worked hard.","Tom's hard work was more responsible for his success than his talent was.","Tom had neither talent nor the ability to work hard.","Tom's talent made hard work unnecessary."],2,"more to X than to Y: X (עבודה קשה) תרם יותר מ-Y (כישרון)."],
["The city's population has doubled over the past twenty years.",["Twenty years ago, the city had twice as many people as it has today.","The city has twice as many people today as it did twenty years ago.","The city's population has remained the same for twenty years.","The city lost half of its population in the last twenty years."],2,"doubled = הוכפל. היום יש פי שניים. המלכודת הקלאסית: אפשרות שהופכת את הכיוון (לפני 20 שנה היו פי שניים)."],
["No sooner had we arrived than it started to rain.",["It started to rain long after we arrived.","It had stopped raining when we arrived.","It started to rain immediately after we arrived.","We arrived because it started to rain."],3,"no sooner... than = מיד לאחר ש-. הגענו ומיד התחיל גשם."],
["Unless the company changes its policy, many employees will leave.",["Many employees will leave if the company does not change its policy.","The company changed its policy because many employees left.","Employees will leave even if the company changes its policy.","The policy will change only if employees leave."],1,"unless = if not. אם החברה לא תשנה – עובדים יעזבו."],
["The researchers were surprised to find that the plant could survive without water for months.",["The researchers expected the plant to die quickly without water, and it did.","The researchers did not expect the plant to live so long without water.","The researchers gave the plant water every day for months.","The plant surprised the researchers by needing a lot of water."],2,"הופתעו = לא ציפו. לא ציפו שהצמח ישרוד כל כך הרבה זמן בלי מים."],
["The more you practice, the better you will become.",["Practice is useless if you are already good.","Increased practice leads to greater improvement.","You must be good before you start practicing.","Practicing too much will make you worse."],2,"the more... the better = ככל ש... כך. יותר תרגול ← יותר שיפור."],
["Contrary to popular belief, bats are not blind.",["Most people correctly believe that bats cannot see.","Although many people think bats are blind, they can actually see.","Bats are blind, as most people believe.","Only a few people know that bats are blind."],2,"contrary to = בניגוד ל-. רבים חושבים שהם עיוורים, אבל זה לא נכון."],
["She rarely, if ever, misses a day of work.",["She often misses work.","She almost never misses a day of work.","She has missed many days of work this year.","She never goes to work."],2,"rarely, if ever = לעתים רחוקות מאוד, אם בכלל ← כמעט אף פעם."],
["The decision to close the factory was made reluctantly.",["Those who decided to close the factory did so unwillingly.","The factory was closed quickly and happily.","Nobody decided to close the factory.","The factory closed because nobody wanted to work there."],1,"reluctantly = שלא מרצון, בחוסר רצון."],
["Scientists have yet to find a cure for the disease.",["Scientists found a cure for the disease a long time ago.","Scientists have not found a cure for the disease so far.","Scientists have stopped looking for a cure.","The disease cannot be cured."],2,"have yet to = עדיין לא. עד עכשיו לא נמצאה תרופה. היזהרו מאפשרות שמוסיפה טענה שלא נאמרה (שאי אפשר לרפא)."],
["Although the plan seemed simple, it proved difficult to carry out.",["The plan was both simple and easy to carry out.","The plan appeared easy but turned out to be hard to implement.","The plan was complicated, so nobody tried it.","The plan was difficult to understand but easy to carry out."],2,"seemed = נראה; proved = התברר. נראה פשוט, התברר כקשה לביצוע."],
["The bridge was built in order to reduce traffic in the city center.",["The bridge caused more traffic in the city center.","The purpose of building the bridge was to lessen traffic in the city center.","Traffic in the city center made it impossible to build the bridge.","The bridge was built in the city center."],2,"in order to = מטרה. reduce = lessen = להפחית."],
["It was not until the 19th century that scientists understood how diseases spread.",["Scientists understood how diseases spread before the 19th century.","Scientists only understood how diseases spread in the 19th century.","In the 19th century, scientists stopped studying diseases.","Diseases did not spread until the 19th century."],2,"It was not until X that = רק ב-X. ההבנה הגיעה רק במאה ה-19."]
];

const rc = [
{ id:"p1", title:"Honeybees", text:[
"Honeybees play a vital role in agriculture. As they move from flower to flower collecting nectar, they carry pollen, which allows plants to produce fruit and seeds. It is estimated that about one third of the food humans eat depends, at least in part, on pollination by bees.",
"Since the early 2000s, however, beekeepers in many countries have reported unusually large losses of their colonies. In some cases, the worker bees simply disappeared, leaving the queen and the young bees behind. This phenomenon became known as “colony collapse disorder.”",
"Researchers have not identified a single cause. Instead, most believe that several factors work together. Certain pesticides appear to weaken the bees' ability to find their way back to the hive. Parasites, such as the varroa mite, spread viruses among the colonies. In addition, large farms that grow only one type of crop provide bees with a limited diet, which may make them less able to resist disease.",
"Some governments have responded by restricting the use of the pesticides believed to be most harmful. Meanwhile, farmers and ordinary citizens are being encouraged to plant a variety of flowers, which provide bees with food throughout the year."],
 qs:[
["The main purpose of the first paragraph is to -",["describe how honey is produced","explain why bees are important","compare bees with other insects","describe the life of the queen bee"],2,"הפסקה הראשונה מסבירה את תפקיד הדבורים בחקלאות – למה הן חשובות."],
["According to the passage, in cases of colony collapse disorder -",["the queen bee died first","the worker bees disappeared from the hive","the young bees left the hive","the entire hive was destroyed"],2,"פסקה 2: the worker bees simply disappeared, והמלכה והצעירות נשארו."],
["Which of the following is NOT mentioned as a possible cause of the problem?",["pesticides","parasites","a limited diet","cold winters"],4,"פסקה 3 מזכירה חומרי הדברה, טפילים ותזונה מוגבלת. חורף קר לא מוזכר. בשאלות NOT – בדקו כל אפשרות מול הטקסט."],
["According to the last paragraph, planting a variety of flowers -",["helps bees find food in all seasons","is more effective than restricting pesticides","is required by law","kills the varroa mite"],1,"provide bees with food throughout the year = מזון לאורך כל השנה."],
["The author's tone in the passage is best described as -",["humorous","informative","angry","indifferent"],2,"הכותב מציג עובדות והסברים בלי רגש מיוחד – טון אינפורמטיבי."]]},
{ id:"p2", title:"Sleep and memory", text:[
"For a long time, sleep was thought to be a passive state in which the brain simply rested. Today, scientists know that the brain is remarkably active during sleep, and that one of its most important jobs at night is to strengthen memories.",
"In a typical experiment, participants learn a list of words or a new skill, such as a short sequence of finger movements. Half of them are then allowed to sleep, while the other half stay awake for the same amount of time. When both groups are tested again, those who slept usually remember more and perform better.",
"Scientists believe this happens because, during deep sleep, the brain “replays” the activity that took place while learning. This replay seems to move information from short-term storage to long-term storage, where it is more stable.",
"These findings have practical implications for students. Staying up all night before an exam may give a student more hours to study, but it also deprives the brain of the time it needs to store what was learned. Many researchers therefore recommend studying regularly over several days and getting a full night's sleep before a test."],
 qs:[
["According to the first paragraph, sleep used to be considered -",["a very active state for the brain","harmful to memory","a time when the brain simply rests","the best time to learn new skills"],3,"was thought to be a passive state in which the brain simply rested."],
["In the experiment described in paragraph 2, the participants who slept -",["learned a different list of words","generally did better on the second test","were tested only once","forgot most of what they had learned"],2,"those who slept usually remember more and perform better."],
["The word “replays” appears in quotation marks because -",["it is used in a special, non-literal sense","it is quoted from a famous scientist","it is a technical term meaning “forgets”","the author disagrees with the idea"],1,"המוח לא ממש ״מריץ שוב״ כמו סרט – זה שימוש מושאל, ולכן המרכאות."],
["The main point of the last paragraph is that -",["students should study only at night","sleep is less important than studying","a good night's sleep can help students do better on exams","exams should always be held in the morning"],3,"הפסקה ממליצה ללמוד לאורך כמה ימים ולישון טוב לפני מבחן."],
["The passage would most likely appear in -",["a cookbook","a popular science magazine","a novel","a travel guide"],2,"טקסט שמסביר מחקר מדעי לקהל רחב – מגזין מדע פופולרי."]]},
{ id:"p3", title:"The history of the bicycle", text:[
"The bicycle we know today took almost a century to develop. The earliest version, built in Germany in 1817, had no pedals at all. Riders sat on a wooden frame between two wheels and pushed themselves forward with their feet. The machine was fun but impractical, and it soon went out of fashion.",
"In the 1860s, French inventors attached pedals directly to the front wheel. Because each turn of the pedals produced only one turn of the wheel, designers made the front wheel larger and larger in order to increase speed. The result was the “high-wheeler,” whose front wheel could be more than a meter and a half high. These bicycles were fast, but they were also dangerous: a rider who hit a stone could easily be thrown over the handlebars.",
"The solution came in the 1880s with the “safety bicycle.” It had two wheels of equal size and a chain that connected the pedals to the rear wheel. Soon afterward, air-filled rubber tires made riding far more comfortable. The safety bicycle was cheap, easy to ride and suitable for both men and women, and within a few years millions had been sold."],
 qs:[
["The earliest bicycle -",["had pedals on the front wheel","was moved by the rider's feet pushing against the ground","was built in France","remained popular for many decades"],2,"pushed themselves forward with their feet – בלי דוושות."],
["Why did designers make the front wheel of the high-wheeler so large?",["to make it safer","to make it faster","to make it easier to climb on","to make it cheaper"],2,"in order to increase speed."],
["According to the passage, a problem with the high-wheeler was that -",["it was too slow","riders could easily fall off it","it had no pedals","it was too expensive for most people"],2,"could easily be thrown over the handlebars = עלול להיזרק קדימה וליפול."],
["Which of the following was a feature of the safety bicycle?",["a very large front wheel","pedals attached to the front wheel","a chain connected to the rear wheel","a wooden frame without pedals"],3,"a chain that connected the pedals to the rear wheel. rear = אחורי."],
["The passage is mainly about -",["the dangers of riding bicycles","how the bicycle developed over time","famous bicycle races","the invention of rubber tires"],2,"הקטע עובר שלב אחר שלב בהתפתחות האופניים. הסכנות וצמיגי הגומי הם רק פרטים בתוך הקטע."]]},
{ id:"p4", title:"Urban gardens", text:[
"In many cities around the world, empty lots and rooftops are being turned into gardens. These urban gardens are usually run by local residents, who grow vegetables, herbs and flowers for themselves and their neighbors.",
"Supporters argue that urban gardens offer benefits that go far beyond fresh food. They provide green spaces in crowded neighborhoods, help cool the surrounding area on hot days, and give residents a place to meet. Several studies have found that neighborhoods with community gardens report lower levels of crime, although it is not clear whether the gardens themselves are the reason.",
"Critics, on the other hand, point out that city soil is often polluted with chemicals from old factories or heavy traffic. Vegetables grown in such soil may not be safe to eat unless the soil is tested and, if necessary, replaced. Others note that urban gardens can produce only a small fraction of the food a city needs, and that they should not be seen as a solution to hunger.",
"Despite these concerns, the number of urban gardens continues to grow, and many city governments now offer land and water to groups who wish to start one."],
 qs:[
["Urban gardens are usually run by -",["city governments","large companies","people who live in the area","professional farmers"],3,"run by local residents = תושבי המקום."],
["Regarding gardens and crime, the passage suggests that -",["gardens definitely reduce crime","gardens increase crime","there is a link, but its cause is unclear","there is no link at all"],3,"although it is not clear whether the gardens themselves are the reason – יש קשר, הסיבה לא ברורה."],
["According to the critics, vegetables from urban gardens -",["are always unsafe","may be unsafe if the soil is polluted","are more nutritious than other vegetables","are too expensive"],2,"may not be safe... unless the soil is tested. always – מוחלט מדי, הטקסט אומר רק may."],
["The word “fraction” in paragraph 3 is closest in meaning to -",["small part","large amount","type","price"],1,"only a small fraction of the food = רק חלק קטן מהמזון."],
["The last paragraph suggests that -",["urban gardens are becoming less popular","the concerns have not stopped urban gardens from spreading","city governments oppose urban gardens","critics have closed most urban gardens"],2,"Despite these concerns, the number... continues to grow."]]}
];

// listening: k = "talk" (lecture/conversation question) or "cont" (audio completion)
const ls = [
{k:"talk",lines:[["A","Hi, I'd like to return these shoes. I bought them last week, but they're too small."],["B","I'm sorry, we can't give refunds after five days. But I can exchange them for a larger size."]],q:"What does the store worker offer?",o:["a full refund","a larger size of the same shoes","a discount on new shoes","nothing at all"],a:2,e:"exchange them for a larger size = להחליף למידה גדולה יותר. החזר כספי (refund) לא אפשרי."},
{k:"talk",lines:[["A","Many people think that deserts are always hot. In fact, some of the largest deserts in the world are cold. Antarctica, for example, is considered a desert because it receives very little rain or snow each year. What makes a place a desert is not its temperature, but how little water falls there."]],q:"According to the speaker, what makes a place a desert?",o:["high temperatures","a lot of sand","very little rain or snow","a lack of animals"],a:3,e:"not its temperature, but how little water falls there – כמות המשקעים הקטנה."},
{k:"talk",lines:[["A","Are you coming to the meeting at three?"],["B","I was planning to, but my train was delayed. I probably won't be there before half past three."],["A","No problem. I'll ask them to start with the second topic."]],q:"What will probably happen?",o:["The meeting will be canceled.","The second speaker will arrive late, and the meeting will begin with a different topic.","The meeting will start at half past three.","The second speaker will not come at all."],a:2,e:"הרכבת התעכבה, הוא יגיע אחרי 15:30, ולכן יתחילו בנושא השני."},
{k:"talk",lines:[["A","The Great Wall of China is often described as a single wall. Actually, it is a series of walls built by different dynasties over about two thousand years. Some parts are made of stone and brick, while older sections were built from packed earth. Many of these older sections have disappeared over time."]],q:"What is the speaker's main point?",o:["The wall was built in a single period.","The wall is really many walls built over a long time.","The wall is made only of stone.","The wall can be seen from space."],a:2,e:"a series of walls built... over about two thousand years."},
{k:"talk",lines:[["A","Good morning, passengers. Due to strong winds, flight two-one-four to Rome will depart at eleven forty instead of ten fifteen. Passengers are asked to remain near gate six. Free drinks are available at the café next to the gate."]],q:"Why is the flight delayed?",o:["a technical problem","the weather","a missing passenger","a change of gate"],a:2,e:"Due to strong winds – רוחות חזקות = מזג האוויר."},
{k:"cont",lines:[["A","Scientists studying dolphins have discovered that each dolphin develops its own unique whistle early in life. Other dolphins in the group learn this whistle and use it to call that particular dolphin. In other words..."]],q:"Choose the best ending:",o:["dolphins cannot recognize each other.","dolphins seem to use something similar to names.","dolphins whistle only when they are in danger.","young dolphins never whistle."],a:2,e:"שריקה ייחודית שאחרים משתמשים בה כדי לקרוא לדולפין מסוים – כמו שם. In other words מסכם את מה שנאמר."},
{k:"cont",lines:[["A","Many cities are replacing ordinary streetlights with LED lights. LEDs use much less electricity and last for many years. However, some researchers warn that the bright blue-white light they produce can disturb birds and insects at night. For this reason..."]],q:"Choose the best ending:",o:["some cities are choosing LEDs with a warmer, softer light.","LEDs cost more to operate than ordinary lights.","birds prefer LED lights.","all cities have stopped using LEDs."],a:1,e:"For this reason = תוצאה של הבעיה (אור כחול-לבן מפריע) ← בוחרים אור חם ורך. 'כל הערים הפסיקו' – קיצוני מדי."},
{k:"cont",lines:[["A","When people learn a new language as adults, they often find pronunciation the hardest part. Children, on the other hand, usually pick up the sounds of a new language easily. Researchers believe this is because..."]],q:"Choose the best ending:",o:["the brain is more flexible at a young age.","adults have larger vocabularies.","children study harder than adults.","adults never learn new languages."],a:1,e:"ההסבר צריך להסביר למה לילדים קל יותר – גמישות המוח בגיל צעיר."}
];

// word formation: [sentence with ____, root, [accepted answers], hebrew note]
const wf = [
["The ____ to move abroad was not easy for the family.","decide",["decision"],"אחרי the צריך שם עצם: decide ← decision."],
["Money does not always bring ____.","happy",["happiness"],"שם עצם: happy ← happiness (y הופך ל-i)."],
["She is a very ____ businesswoman; her company earns millions.","success",["successful"],"תואר לפני שם עצם: success ← successful."],
["Please drive ____; the roads are wet.","care",["carefully"],"תואר הפועל (איך נוהגים?): care ← careful ← carefully."],
["It is ____ to finish the work in one hour; it needs at least a day.","possible",["impossible"],"המשמעות שלילית ← im + possible."],
["The ____ of new technology has changed our lives.","develop",["development"],"אחרי the צריך שם עצם: develop ← development."],
["Swimming in that river is ____ because of the strong current.","danger",["dangerous"],"תואר: danger ← dangerous."],
["We ____ about almost everything, so we argue a lot.","agree",["disagree"],"מתווכחים הרבה ← לא מסכימים: dis + agree."],
["Her ____ to speak five languages impressed everyone.","able",["ability"],"שם עצם: able ← ability."],
["The teacher gave a clear ____ of the rules.","explain",["explanation"],"שם עצם: explain ← explanation."],
["____ rose sharply during the crisis, and many people lost their jobs.","employ",["unemployment"],"אנשים איבדו עבודה ← אבטלה: un + employ + ment."],
["The planet is ____ to the naked eye; you need a telescope to see it.","visible",["invisible"],"צריך טלסקופ ← לא נראה: in + visible."],
["This chair is very ____; I could sit in it for hours.","comfort",["comfortable"],"תואר: comfort ← comfortable."],
["He spent his ____ in a small village near the sea.","child",["childhood"],"שם עצם מופשט: child ← childhood (ילדות)."],
["Good ____ is the key to a better future.","educate",["education"],"שם עצם: educate ← education."],
["The singer became ____ all over the world after her first album.","fame",["famous"],"תואר: fame ← famous."],
["Reading is a great way to gain ____.","know",["knowledge"],"שם עצם: know ← knowledge."],
["After waiting for two hours, the passengers became ____.","patient",["impatient"],"אחרי המתנה ארוכה ← חסרי סבלנות: im + patient."],
["The cat ____ one night and was never seen again.","appear",["disappeared"],"לא נראה שוב ← נעלם, ובזמן עבר: disappeared."],
["Everyone was waiting for the ____ of the guests.","arrive",["arrival"],"שם עצם: arrive ← arrival."]
];

const gr = [
["If I ____ more time, I would learn to play the piano.",["had","have","will have","having"],1,"תנאי מסוג שני: If + עבר פשוט, would + פועל."],
["She has lived in Haifa ____ 2015.",["since","for","from","at"],1,"since + נקודת זמן (2015). for + משך זמן (for ten years)."],
["The letter ____ yesterday.",["was sent","sent","has sent","is sending"],1,"סביל בעבר: המכתב נשלח (was sent). yesterday ← עבר."],
["By the time we arrived, the movie ____.",["had already started","already starts","has already started","will start"],1,"By the time + עבר ← past perfect (had started) – קרה לפני."],
["He is used to ____ up early.",["waking","wake","woke","be woken"],1,"be used to + ing = רגיל ל-."],
["This is the man ____ car was stolen.",["whose","who","which","whom"],1,"whose = ש...שלו (שייכות)."],
["Neither the teacher nor the students ____ happy with the results.",["were","was","is","be"],1,"ב-neither... nor הפועל מתאים לנושא הקרוב (the students – רבים)."],
["I look forward to ____ from you.",["hearing","hear","heard","be heard"],1,"look forward to + ing. ה-to כאן היא מילת יחס."],
["There were ____ people at the party than we expected.",["fewer","less","little","few"],1,"people נספרים ← fewer. less לדברים שלא נספרים."],
["She asked me where ____.",["I lived","did I live","do I live","I do live"],1,"שאלה עקיפה: סדר רגיל (נושא ואז פועל), בלי do."],
["The book was so interesting that I couldn't stop ____ it.",["reading","read","to read","reads"],1,"stop + ing = להפסיק לעשות. (stop to read = לעצור כדי לקרוא)."],
["This is the ____ test I have ever taken.",["easiest","most easy","easier","more easy"],1,"ever ← דרגה עליונה. easy ← easiest."]
];
// shuffle grammar options deterministically so the answer isn't always first
const rot = [0,2,1,3,2,0,3,1,2,3,1,0];
gr.forEach((g,i)=>{ const r=rot[i]; if(!r) return; const o=g[1].slice(); const ans=o[0]; o.splice(0,1); o.splice(r,0,ans); g[1]=o; g[2]=r+1; });

return { vocab, sc, rs, rc, ls, wf, gr };
})();
