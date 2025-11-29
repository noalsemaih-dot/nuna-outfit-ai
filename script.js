const chatBox = document.getElementById("chat-log");
const textInput = document.getElementById("text-input");
const sendBtn = document.getElementById("send-btn");
const voiceBtn = document.getElementById("voice-btn");

// إضافة رسالة في صندوق المحادثة
function addMessage(text, isUser = false) {
const message = document.createElement("div");
message.className = `message ${isUser ? "user" : "bot"}`;
message.innerHTML = `<span>${text}</span>`;
chatBox.appendChild(message);
chatBox.scrollTop = chatBox.scrollHeight;
}

// ------------ التعرف على المدخلات (مناسبة / ستايل / لون) ------------

function detectOccasion(text) {
const t = text.toLowerCase();

if (t.includes("جامعة") || t.includes("جامعه")) return "university";
if (t.includes("مدرسة") || t.includes("مدرسه")) return "school";
if (t.includes("عرس") || t.includes("زواج")) return "wedding";

if (
t.includes("طلعة") ||
t.includes("طلعه") ||
t.includes("صديقات") ||
t.includes("صديقاتي") ||
t.includes("صحبات") ||
t.includes("صحباتي")
) {
return "friends";
}

return null;
}

function detectStyle(text) {
const t = text.toLowerCase();

if (t.includes("فخم") || t.includes("فخمة") || t.includes("فخمه"))
return "fancy";
if (t.includes("رسمي") || t.includes("رسمية") || t.includes("رسميه"))
return "formal";
if (t.includes("كيوت")) return "cute";

return null;
}

function detectColor(text) {
const t = text.toLowerCase();

if (t.includes("ابيض") || t.includes("أبيض") || t.includes("بيضاء"))
return "white";
if (t.includes("اسود") || t.includes("أسود") || t.includes("سوداء"))
return "black";
if (t.includes("كحلي")) return "navy";
if (t.includes("احمر غامق") || t.includes("أحمر غامق")) return "darkred";

return null;
}

function colorPhrase(color) {
if (!color) return "";
switch (color) {
case "white":
return "باللون الأبيض";
case "black":
return "باللون الأسود";
case "navy":
return "باللون الكحلي";
case "darkred":
return "باللون الأحمر الغامق";
default:
return "";
}
}

// ------------ توليد التنسيق مع أكثر من خيار ------------

function generateOutfit(occasion, style, color) {
const colorText = colorPhrase(color);
const options = [];

if (!occasion) {
options.push(
"عشان أقدر أنسق لك كويس، اذكري لي أول شيء: هل هي جامعة، مدرسة، عرس، أو طلعة مع صديقاتك؟ وقدرين تضيفين الستايل (فخم، رسمي، كيوت) واللون اللي تبين 🤍✨"
);
return options[0];
}

// مدرسة = دايم تنورة بيج طويلة
if (occasion === "school") {
if (!style) style = "formal";

if (style === "formal") {
options.push(
`بلوزة بسيطة ${color ? colorText : "بلون هادي"} مع تنورة طويلة بيج مثل تنورة المدرسة، وحذاء مريح مغلق، وشنطة كتب مرتبة 🤍✨`,
`قميص ناعم ${color ? colorText : ""} مع تنورة المدرسة البيج الطويلة، وحذاء فلات مريح، وإكسسوارات خفيفة جداً عشان تظل الإطلالة رسمية ومرتبة.`
);
} else if (style === "fancy") {
options.push(
`بلوزة أنيقة ${color ? colorText : "بلون غامق"} مع تنورة المدرسة البيج الطويلة، وحذاء رسمي بسيط، ولمسة إكسسوار صغيرة مثل ساعة أو إسورة هادية 🌟`,
`توب بقصة بسيطة ${color ? colorText : ""} مع تنورة طويلة بيج مدرسية، وحذاء مريح وكروس باق صغيرة تعطي لمسة مرتبة بدون مبالغة.`
);
} else if (style === "cute") {
options.push(
`توب كيوت ${color ? colorText : "بلون ناعم"} مع تنورة المدرسة البيج الطويلة، وحذاء رياضي مريح، وإكسسوارات لطيفة وخفيفة تعطي لوك كيوت بس محافظ 🎀🤍`,
`بلوزة ناعمة ${color ? colorText : ""} مع تنورة بيج طويلة للمدرسة، وحذاء سنيكرز بسيط، وربطة شعر أو أساور بسيطة تكمل اللوك.`
);
}
} else if (occasion === "university") {
if (!style) style = "formal";

if (style === "formal") {
options.push(
`بلوزة بسيطة ${color ? colorText : "بلون محايد"} مع بنطلون قماش مريح أو جينز مستقيم، وحذاء مغلق مريح، وشنطة جامعة مرتبة 🤍✨`,
`قميص ناعم ${color ? colorText : ""} مع بنطلون قماش أو جينز غامق، وحذاء مريح، وكروس باق بسيطة تعطي لوك مرتب للجامعة.`
);
} else if (style === "fancy") {
options.push(
`بلوزة أنيقة ${color ? colorText : "بلون غامق"} مع بنطلون قماش واسع أو تنورة مستقيمة، وحذاء رسمي بسيط، وإكسسوارات خفيفة تعطي لمسة فخمة بدون مبالغة 🌟`,
`توب بقماش ناعم ${color ? colorText : ""} مع بنطلون قماش أو تنورة ميدي، وحذاء مغلق أنيق، وشنطة كتف صغيرة تكمل اللوك.`
);
} else if (style === "cute") {
options.push(
`توب كيوت ${color ? colorText : "بلون ناعم"} مع جينز أو تنورة بسيطة، وحذاء رياضي مريح، وإكسسوارات لطيفة تعطي جو بنات الجامعة 🎀🤍`,
`بلوزة كيوت ${color ? colorText : ""} مع جينز عالي الخصر، وسنيكرز مريح، وحقيبة ظهر صغيرة تكمل الستايل اللطيف.`
);
}
} else if (occasion === "wedding") {
if (!style) style = "fancy";

if (style === "fancy") {
options.push(
`فستان طويل ${color ? colorText : "بلون يناسب بشرتك"} مع كعب أنيق، وإكسسوارات لامعة وتسريحة شعر مرتبة عشان تطلع الإطلالة فخمة ✨🤍`,
`فستان سهرة طويل ${color ? colorText : ""} بقصة ناعمة، مع كعب متوسط أو عالي، وشنطة كلتش صغيرة وإكسسوارات واضحة لكن مو مبالغ فيها.`
);
} else if (style === "formal") {
options.push(
`فستان بسيط وأنيق ${color ? colorText : "بلون هادي"} مع كعب متوسط الارتفاع، وإكسسوارات ناعمة تعطي حضور مرتب بدون مبالغة 🌟`,
`فستان ميدي أو طويل بقصة مستقيمة ${color ? colorText : ""} مع كعب مريح، وقرط بسيط وسلسال خفيف يعطي لمسة رسمية وجميلة.`
);
} else if (style === "cute") {
options.push(
`فستان كيوت بطبعة بسيطة ${color ? colorText : ""} مع كعب صغير أو حذاء مغلق مريح، وشنطة صغيرة لطيفة تكمل اللوك 🎀🩷`,
`فستان ناعم بحركة خفيفة ${color ? colorText : ""} مع حذاء بكعب خفيف، وتسريحة شعر بسيطة وميك أب هادي.`
);
}
} else if (occasion === "friends") {
if (!style) style = "cute";

if (style === "cute") {
options.push(
`توب كيوت ${color ? colorText : "بلون ناعم"} مع جينز أو تنورة مريحة، وحذاء رياضي أو سنيكرز مريح، وإكسسوارات خفيفة تعطي جو طلعة بنات 💕✨`,
`بلوزة لطيفة ${color ? colorText : ""} مع بنطلون جينز واسع أو تنورة قصيرة محترمة، وسنيكرز وشنطة كروس خفيفة.`
);
} else if (style === "fancy") {
options.push(
`بلوزة ناعمة ${color ? colorText : "بلون غامق"} مع بنطلون قماش واسع أو تنورة ميدي، وحذاء أنيق لكن مريح للمشي، وشنطة كتف تعطي لمسة فخامة 🤍⭐️`,
`قميص بسيط بقماش ناعم ${color ? colorText : ""} مع بنطلون قماش مستقيم، وحذاء شبه رسمي، وإكسسوارات بسيطة ترفع اللوك.`
);
} else if (style === "formal") {
options.push(
`قميص بسيط ${color ? colorText : "بلون محايد"} مع بنطلون قماش مستقيم، وحذاء مغلق مريح، وإكسسوارات بسيطة تناسب طلعة هادية 🩵✨`,
`توب بقصة رسمية خفيفة ${color ? colorText : ""} مع بنطلون قماش، وحذاء فلات أو لوفرز مريح.`
);
}
}

if (options.length === 0) {
options.push(
`بلوزة مريحة ${color ? colorText : "بلون يناسب ذوقك"} مع بنطلون أو تنورة حسب المكان اللي رايحة له، وحذاء مريح يمشي مع اللوك كامل. لو كتبتي لي إذا هي جامعة، عرس، أو طلعة مع صديقاتك أقدر أضبط اللوك أكثر 🤍✨`
);
}

const index = Math.floor(Math.random() * options.length);
return options[index];
}

// ------------ الرد الأساسي من نونا ------------

function nunasReply(input) {
const occasion = detectOccasion(input);
const style = detectStyle(input);
const color = detectColor(input);

const lower = input.toLowerCase();
const diffRequested =
lower.includes("مختلف") ||
lower.includes("غير") ||
lower.includes("ثاني") ||
lower.includes("ثانية") ||
lower.includes("ثانيه");

if (!occasion && !style && !color) {
return (
"فهمت عليك، بس عشان أنسق لك بدقة اذكري لي: المناسبة (جامعة، مدرسة، عرس، طلعة مع صديقاتك)، " +
"وإذا حابة ستايل معيّن مثل فخم أو رسمي أو كيوت، واللون اللي تفضلينه مثل أبيض، أسود، كحلي أو أحمر غامق 🤍✨"
);
}

const outfit = generateOutfit(occasion, style, color);

if (diffRequested) {
return `طيب هذا اقتراح مختلف عن اللي قبله: ${outfit}`;
}

return `شوفي هذا التنسيق اللي أشوفه مناسب لك: ${outfit}`;
}

// ------------ إرسال عن طريق الكتابة ------------

sendBtn.addEventListener("click", () => {
const inputValue = textInput.value.trim();
if (!inputValue) return;

addMessage(inputValue, true);
const reply = nunasReply(inputValue);
setTimeout(() => addMessage(reply, false), 300);
speak(reply);
textInput.value = "";
});

// إرسال بالضغط على Enter
textInput.addEventListener("keydown", (event) => {
if (event.key === "Enter") {
sendBtn.click();
}
});

// ------------ تحويل النص لصوت (الصوت العادي للمتصفح) ------------

function speak(text) {
const utterance = new SpeechSynthesisUtterance(text);
utterance.lang = "ar-SA";
utterance.pitch = 1.2;
utterance.rate = 1;
window.speechSynthesis.speak(utterance);
}

// ------------ التعرف على الصوت (لو المتصفح يدعم) ------------

const SpeechRecognition =
window.SpeechRecognition || window.webkitSpeechRecognition;

let recognition = null;

if (SpeechRecognition) {
recognition = new SpeechRecognition();
recognition.lang = "ar-SA";
recognition.continuous = false;
recognition.interimResults = false;

voiceBtn.addEventListener("click", () => {
recognition.start();
voiceBtn.classList.add("listening");
});

recognition.onresult = (event) => {
const text = event.results[0][0].transcript;
addMessage(text, true);

const reply = nunasReply(text);
setTimeout(() => addMessage(reply, false), 300);
speak(reply);

voiceBtn.classList.remove("listening");
};

recognition.onend = () => {
voiceBtn.classList.remove("listening");
};
} else {
voiceBtn.disabled = true;
voiceBtn.textContent = "الصوت غير مدعوم 🤍";
}

// رسالة ترحيب أول ما تفتح الصفحة
window.addEventListener("load", () => {
const welcome =
"أهلاً 🤍✨ اكتبي لي أو تكلمي عن المناسبة والستايل واللون، وأنا أساعدك أختار تنسيق مرتب يليق عليك.";
addMessage(welcome, false);
});
