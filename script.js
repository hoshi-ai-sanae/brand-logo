// 質問を編集したいときは、主にこの配列の文言や選択肢を変更してください。
const questions = [
  {
    id: "activity",
    type: "radio",
    title: "あなたのお仕事や活動内容は何ですか",
    options: ["セラピスト", "講師", "カウンセラー", "占い師", "ハンドメイド", "作家", "サロン運営", "そのほか"],
    customPlaceholder: "選択肢にない場合は自由に入力できます"
  },
  {
    id: "audience",
    type: "radio",
    title: "どんな人に届けたいですか",
    options: ["40代女性", "50代女性", "起業初心者", "自分らしく生きたい人", "忙しい女性", "やさしく整えたい人"],
    customPlaceholder: "例：親子、経営者、地域の方、専門職の方"
  },
  {
    id: "impression",
    type: "checkbox",
    title: "どんな印象を持たれたいですか",
    options: ["やさしい", "信頼感", "上品", "かわいい", "親しみやすい", "洗練", "あたたかい", "神秘的", "軽やか"],
    customPlaceholder: "ほかに入れたい印象があれば入力できます"
  },
  {
    id: "words",
    type: "radio",
    title: "あなたはどんな言葉で伝えたいですか",
    options: ["やさしく寄り添う", "はっきり伝える", "わかりやすく伝える", "明るく軽やかに伝える", "癒しを込めて伝える"],
    customPlaceholder: "自分らしい伝え方があれば入力できます"
  },
  {
    id: "world",
    type: "checkbox",
    title: "好きな世界観を選んでください",
    options: ["ナチュラル", "フェミニン", "エレガント", "シンプル", "神秘的", "透明感", "あたたかみ", "ふんわり"],
    customPlaceholder: "例：和風、北欧風、凛とした、知的"
  },
  {
    id: "avoid",
    type: "checkbox",
    title: "避けたい雰囲気を選んでください",
    options: ["冷たい", "かたい", "派手すぎる", "子どもっぽすぎる", "ビジネス感が強すぎる", "にぎやかすぎる"],
    customPlaceholder: "ほかに避けたい雰囲気があれば入力できます"
  },
  {
    id: "colors",
    type: "checkbox",
    title: "好きな色を選んでください",
    options: ["ベージュ", "ピンク", "ブラウン", "ゴールド", "ホワイト", "ラベンダー", "グリーン", "ブルー"],
    customPlaceholder: "色名を自由に入力できます"
  },
  {
    id: "brandName",
    type: "text",
    title: "ロゴに入れたい文字を入力してください",
    placeholder: "例：屋号・名前・ブランド名"
  },
  {
    id: "motifs",
    type: "checkbox",
    title: "入れたいモチーフがあれば選んでください",
    options: ["植物", "葉", "花", "光", "線", "円", "本", "羽", "ハート", "リボン", "月", "星", "入れない"],
    customPlaceholder: "例：道具、イニシャル、家、手、波、動物、なし"
  },
  {
    id: "referenceImage",
    type: "file",
    title: "参考にしたいモチーフ写真やイラストがあれば添付してください",
    note: "画像はこの画面で確認するだけで、外部には送信されません。著作権や利用規約を確認し、自分で撮影・作成した画像、使用許可のある画像、商用利用可能な素材だけを使ってください。"
  },
  {
    id: "font",
    type: "radio",
    title: "ロゴの文字スタイルの好みを選んでください",
    options: ["丸みのあるやさしい文字", "上品な明朝体", "シンプルで読みやすい", "おしゃれな手書き風"],
    customPlaceholder: "ほかに好きな文字の雰囲気があれば入力できます"
  },
  {
    id: "feeling",
    type: "checkbox",
    title: "全体としてどんな気持ちを届けたいですか",
    options: ["安心", "希望", "癒し", "自信", "ときめき", "ぬくもり", "信頼", "つながり"],
    customPlaceholder: "ほかに届けたい気持ちがあれば入力できます"
  },
  {
    id: "values",
    type: "checkbox",
    title: "発信するときに大切にしたいことは何ですか",
    options: ["自分らしさ", "親しみやすさ", "わかりやすさ", "信頼感", "やさしさ", "センス", "世界観"],
    customPlaceholder: "ほかに大切にしたいことがあれば入力できます"
  }
];

// タイプ判定の重みづけです。選択肢を増やしたときは、必要に応じてここへ足してください。
const typeProfiles = {
  healing: {
    name: "ことばで寄り添う癒しブランド",
    keywords: ["セラピスト", "カウンセラー", "やさしい", "あたたかい", "やさしく寄り添う", "癒しを込めて伝える", "ナチュラル", "ふんわり", "安心", "癒し", "ぬくもり", "やさしさ"]
  },
  light: {
    name: "軽やかに魅せる発信ブランド",
    keywords: ["講師", "作家", "起業初心者", "軽やか", "明るく軽やかに伝える", "わかりやすく伝える", "透明感", "希望", "自信", "つながり", "自分らしさ", "わかりやすさ"]
  },
  elegant: {
    name: "上品で信頼感のあるブランド",
    keywords: ["サロン運営", "50代女性", "信頼感", "上品", "洗練", "はっきり伝える", "エレガント", "シンプル", "信頼", "センス"]
  },
  cute: {
    name: "かわいく親しみやすいブランド",
    keywords: ["ハンドメイド", "40代女性", "かわいい", "親しみやすい", "フェミニン", "あたたかみ", "ときめき", "親しみやすさ"]
  },
  mystical: {
    name: "神秘的でやさしい世界観ブランド",
    keywords: ["占い師", "自分らしく生きたい人", "神秘的", "透明感", "月", "星", "光", "ラベンダー", "ブルー", "世界観"]
  }
};

const colorData = {
  "ベージュ": { name: "やさしいベージュ", hex: "#EAD4BC" },
  "ピンク": { name: "ピンクベージュ", hex: "#E8AAA0" },
  "ブラウン": { name: "ミルクブラウン", hex: "#8B6651" },
  "ゴールド": { name: "ほんのりゴールド", hex: "#C99A45" },
  "ホワイト": { name: "クリームホワイト", hex: "#FFF9EF" },
  "ラベンダー": { name: "淡いラベンダー", hex: "#D8C7E8" },
  "グリーン": { name: "セージグリーン", hex: "#B9C8A8" },
  "ブルー": { name: "ペールブルー", hex: "#BFD5E6" }
};

const moonMessages = [
  "あなたの言葉は魅力になる",
  "軽やかに伝えることでご縁が広がる",
  "自分らしい発信が未来につながる",
  "やさしい表現があなたの世界観を育てる"
];

const startButton = document.querySelector("#startButton");
const restartButton = document.querySelector("#restartButton");
const copyButton = document.querySelector("#copyButton");
const form = document.querySelector("#diagnosisForm");
const questionList = document.querySelector("#questionList");
let referenceImageAttached = false;

renderQuestions();

startButton.addEventListener("click", () => showScreen("questionScreen"));
restartButton.addEventListener("click", restartDiagnosis);
copyButton.addEventListener("click", copyPrompt);

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const answers = collectAnswers();
  const result = buildResult(answers);
  renderResult(result);
  showScreen("resultScreen");
});

function renderQuestions() {
  questionList.innerHTML = questions.map((question, index) => {
    if (question.type === "text") {
      return `
        <article class="question-card" style="animation-delay:${index * 0.03}s">
          <label class="question-title" for="${question.id}">
            <span class="question-number">${index + 1}</span>
            <span>${question.title}</span>
          </label>
          <input class="text-input" id="${question.id}" name="${question.id}" type="text" placeholder="${question.placeholder || ""}">
        </article>
      `;
    }

    if (question.type === "file") {
      return `
        <article class="question-card" style="animation-delay:${index * 0.03}s">
          <label class="question-title" for="${question.id}">
            <span class="question-number">${index + 1}</span>
            <span>${question.title}</span>
          </label>
          <input class="file-input" id="${question.id}" name="${question.id}" type="file" accept="image/*">
          <div id="referencePreview" class="reference-preview is-empty">
            <span>画像を選ぶとここにプレビューが表示されます</span>
          </div>
          <p class="copyright-note">${question.note}</p>
        </article>
      `;
    }

    const choices = question.options.map((option, optionIndex) => {
      const inputId = `${question.id}-${optionIndex}`;
      return `
        <div>
          <input class="choice-input" id="${inputId}" name="${question.id}" value="${option}" type="${question.type}" ${optionIndex === 0 && question.type === "radio" ? "checked" : ""}>
          <label class="choice-label" for="${inputId}">${option}</label>
        </div>
      `;
    }).join("");
    const customField = question.customPlaceholder ? `
      <label class="custom-answer">
        <span>選択肢にない答え</span>
        <input class="text-input custom-input" name="${question.id}Custom" type="text" placeholder="${question.customPlaceholder}">
      </label>
    ` : "";

    return `
      <article class="question-card" style="animation-delay:${index * 0.03}s">
        <div class="question-title">
          <span class="question-number">${index + 1}</span>
          <span>${question.title}</span>
        </div>
        <div class="field-grid">${choices}</div>
        ${customField}
      </article>
    `;
  }).join("");

  const referenceInput = form.querySelector("#referenceImage");
  if (referenceInput) {
    referenceInput.addEventListener("change", handleReferenceImage);
  }
}

function collectAnswers() {
  const data = {};

  questions.forEach((question) => {
    if (question.type === "file") {
      const fileField = form.querySelector(`[name="${question.id}"]`);
      const file = fileField && fileField.files ? fileField.files[0] : null;
      data[question.id] = file ? file.name : "";
      data.referenceImageAttached = !!file;
      return;
    }

    const customField = form.querySelector(`[name="${question.id}Custom"]`);
    const customValue = customField ? customField.value.trim() : "";

    if (question.type === "checkbox") {
      const checkedValues = [...form.querySelectorAll(`[name="${question.id}"]:checked`)].map((input) => input.value);
      data[question.id] = customValue ? [...checkedValues, customValue] : checkedValues;
      return;
    }

    const field = form.querySelector(`[name="${question.id}"]`);
    data[question.id] = customValue || (field ? field.value.trim() : "");
  });

  return data;
}

function buildResult(answers) {
  const selectedWords = flattenAnswers(answers);
  const typeKey = chooseType(selectedWords);
  const type = typeProfiles[typeKey];
  const palette = choosePalette(answers.colors, typeKey);
  const motifs = chooseMotifs(answers.motifs, typeKey);
  const motifPhrase = buildMotifPhrase(motifs);
  const brandName = answers.brandName || "あなたのブランド名";
  const impression = joinJapanese(answers.impression, "やさしく上品");
  const world = joinJapanese(answers.world, "やわらかく親しみやすい");
  const feeling = joinJapanese(answers.feeling, "安心");
  const values = joinJapanese(answers.values, "自分らしさ");
  const font = answers.font || "丸みのあるやさしい文字";
  const message = moonMessages[Math.abs(typeKey.length + selectedWords.length) % moonMessages.length];

  return {
    typeName: type.name,
    brandImage: `あなたのブランドは、${impression}印象を大切にしながら、${world}世界観で届けていくタイプです。見る人がほっと安心し、あなたの言葉に自然と近づきたくなる雰囲気があります。`,
    communicationStyle: `${answers.words || "やさしく伝える"}姿勢を軸にすると、あなたの魅力が伝わりやすくなります。双子座新月の今は、完璧に整えてからではなく、軽やかに言葉にして発信していくことが追い風になります。`,
    moonMessage: message,
    palette,
    fontImage: `${font}をベースに、読みやすさとやわらかさを両立させるのがおすすめです。細すぎず、SNSの小さな表示でもブランド名がきれいに読める文字を選びましょう。`,
    motifs,
    logoDirection: `ロゴは「${brandName}」の文字を主役に、${motifPhrase}方向性がおすすめです。${feeling}を届けるために、余白を広めに取り、双子座新月らしい「軽やかに伝わる感じ」や「人とつながる感じ」をデザイン全体の空気感で表現しましょう。`,
    prompt: buildPrompt({ brandName, impression, palette, font, motifs, world, feeling, values, referenceImageAttached: answers.referenceImageAttached })
  };
}

function chooseType(words) {
  let bestType = "healing";
  let bestScore = -1;

  Object.entries(typeProfiles).forEach(([key, profile]) => {
    const score = profile.keywords.reduce((total, keyword) => {
      return total + (words.includes(keyword) ? 1 : 0);
    }, 0);

    if (score > bestScore) {
      bestScore = score;
      bestType = key;
    }
  });

  return bestType;
}

function choosePalette(selectedColors = [], typeKey) {
  const defaults = {
    healing: ["ベージュ", "ピンク", "ホワイト", "ゴールド"],
    light: ["ホワイト", "ピンク", "ゴールド", "ブルー"],
    elegant: ["ベージュ", "ブラウン", "ゴールド", "ホワイト"],
    cute: ["ピンク", "ベージュ", "ホワイト", "ゴールド"],
    mystical: ["ラベンダー", "ホワイト", "ゴールド", "ブルー"]
  };
  const knownColors = [...new Set([...(selectedColors || []), ...defaults[typeKey]])].filter((color) => colorData[color]);
  const customColors = (selectedColors || []).filter((color) => !colorData[color]).map((color) => ({
    name: color,
    hex: "#F4E5D4"
  }));
  return [...knownColors.map((color) => colorData[color]), ...customColors].slice(0, 5);
}

function chooseMotifs(selectedMotifs = [], typeKey) {
  const defaults = {
    healing: ["植物", "花", "やわらかな光"],
    light: ["細い線", "小さな光", "本"],
    elegant: ["円", "花", "細いリボン"],
    cute: ["花", "ハート", "丸いライン"],
    mystical: ["月", "星", "光"]
  };
  const selected = (selectedMotifs || []).filter((motif) => !["なし", "入れない"].includes(motif));

  if ((selectedMotifs || []).some((motif) => ["なし", "入れない"].includes(motif)) && selected.length === 0) {
    return ["モチーフは入れず、文字と余白を主役にする"];
  }

  return [...new Set([...selected, ...defaults[typeKey]])].slice(0, 5);
}

function buildPrompt({ brandName, impression, palette, font, motifs, world, feeling, values, referenceImageAttached }) {
  const colorNames = palette.map((color) => color.name).join("、");
  const motifText = buildMotifPromptText(motifs);
  const referenceText = referenceImageAttached
    ? "添付した参考画像がある場合は、そのモチーフの雰囲気だけを参考にし、完全な模写や既存作品・既存ロゴに似せることは避けてください。著作権や商標権に配慮し、オリジナルのロゴとして作成してください。"
    : "特定の既存ロゴや著作物に似せず、オリジナルのロゴとして作成してください。";

  return `やさしく上品で親しみやすい女性向けブランドロゴを作成してください。
ブランド名は「${brandName}」。
${colorNames}を基調にしてください。
フォントは${font}の雰囲気で、読みやすくやわらかい印象にしてください。
${motifText}
${referenceText}
全体は${world}、${impression}印象で、${feeling}が伝わるテイストにしてください。
双子座新月らしい、軽やかな発信、自分の言葉で魅力を伝えること、人とつながるイメージを、月や星の絵柄に限定せず全体の空気感としてほんのり反映してください。
${values}を大切にした、自分らしさが伝わるロゴにしてください。
シンプルで見やすく、SNSプロフィールやバナーにも使いやすいデザインにしてください。
背景は白、または透過イメージでお願いします。`;
}

function handleReferenceImage(event) {
  const file = event.target.files && event.target.files[0];
  const preview = document.querySelector("#referencePreview");
  referenceImageAttached = !!file;

  if (!preview) {
    return;
  }

  if (!file) {
    preview.classList.add("is-empty");
    preview.innerHTML = "<span>画像を選ぶとここにプレビューが表示されます</span>";
    return;
  }

  const reader = new FileReader();
  reader.addEventListener("load", () => {
    preview.classList.remove("is-empty");
    preview.innerHTML = `
      <img src="${reader.result}" alt="添付した参考モチーフ画像のプレビュー">
      <span>${file.name}</span>
    `;
  });
  reader.readAsDataURL(file);
}

function buildMotifPhrase(motifs) {
  if (motifs.length === 1 && motifs[0].includes("入れず")) {
    return "モチーフを足しすぎず、文字・余白・線の美しさで見せる";
  }
  return `${joinJapanese(motifs, "植物や光")}をさりげなく添える`;
}

function buildMotifPromptText(motifs) {
  if (motifs.length === 1 && motifs[0].includes("入れず")) {
    return "モチーフは無理に入れず、文字の形、余白、細いラインで印象を整えてください。";
  }
  return `${joinJapanese(motifs, "植物や光")}のモチーフをさりげなく入れてください。`;
}

function renderResult(result) {
  document.querySelector("#typeName").textContent = result.typeName;
  document.querySelector("#brandImage").textContent = result.brandImage;
  document.querySelector("#communicationStyle").textContent = result.communicationStyle;
  document.querySelector("#moonMessage").textContent = result.moonMessage;
  document.querySelector("#fontImage").textContent = result.fontImage;
  document.querySelector("#logoDirection").textContent = result.logoDirection;
  document.querySelector("#logoPrompt").value = result.prompt;
  document.querySelector("#copyStatus").textContent = "";

  document.querySelector("#colorPalette").innerHTML = result.palette.map((color) => `
    <div class="color-chip">
      <span class="swatch" style="background:${color.hex}"></span>
      <span>${color.name}</span>
    </div>
  `).join("");

  document.querySelector("#motifList").innerHTML = result.motifs.map((motif) => `
    <span class="tag">${motif}</span>
  `).join("");
}

async function copyPrompt() {
  const prompt = document.querySelector("#logoPrompt").value;
  const status = document.querySelector("#copyStatus");

  try {
    await navigator.clipboard.writeText(prompt);
    status.textContent = "コピーしました。画像生成AIにそのまま貼り付けできます。";
  } catch (error) {
    // 古いブラウザやfile表示でコピーAPIが使えない場合の予備動作です。
    const textarea = document.querySelector("#logoPrompt");
    textarea.select();
    document.execCommand("copy");
    status.textContent = "コピーしました。";
  }
}

function restartDiagnosis() {
  form.reset();
  referenceImageAttached = false;
  renderQuestions();
  showScreen("startScreen");
}

function showScreen(screenId) {
  document.querySelectorAll(".screen").forEach((screen) => {
    screen.classList.toggle("is-active", screen.id === screenId);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function flattenAnswers(answers) {
  return Object.values(answers).flatMap((value) => Array.isArray(value) ? value : [value]).filter(Boolean);
}

function joinJapanese(list, fallback) {
  if (!list || list.length === 0) {
    return fallback;
  }
  return Array.isArray(list) ? list.join("・") : list;
}
