// Formulalar maǵlıwmatlar bazası
const mathData = [
    {
        title: "Eki sannıń qosındısınıń kvadratı",
        keywords: ["kvadrat", "qosindi", "algebra"],
        formula: "(a + b)² = a² + 2ab + b²",
        desc: "Eki sannıń qosındısınıń kvadratı: birinshi sannıń kvadratı, plus eki eselengen birinshi hám ekinshi sannıń kóbeymesi, plus ekinshi sannıń kvadratına teń."
    },
    {
        title: "Eki sannıń ayırmasınıń kvadratı",
        keywords: ["kvadrat", "ayirma", "minus"],
        formula: "(a - b)² = a² - 2ab + b²",
        desc: "Eki sannıń ayırmasınıń kvadratı: birinshi sannıń kvadratı, minus eki eselengen birinshi hám ekinshi sannıń kóbeymesi, plus ekinshi sannıń kvadratına teń."
    },
    {
        title: "Kvadratlar ayırması",
        keywords: ["kvadrat", "ayirma", "kopetiw"],
        formula: "a² - b² = (a - b)(a + b)",
        desc: "Eki sannıń kvadratlarınıń ayırması bul sanlardıń ayırması menen qosındısınıń kóbeymesine teń."
    },
    {
        title: "Pifagor teoreması",
        keywords: ["pifagor", "uchmubeshlik", "geometriya", "gipotenuza"],
        formula: "a² + b² = c²",
        desc: "Tuwrı múyeshli úshmúyeshlikte katetler kvadratlarınıń qosındısı gipotenuzanıń kvadratına teń."
    },
    {
        title: "Kvadrat teńleme (Diskriminant)",
        keywords: ["diskriminant", "tenleme", "kvadrat tenleme"],
        formula: "D = b² - 4ac",
        desc: "ax² + bx + c = 0 kórinisindegi teńlemelerdi sheshiw ushın dáslep diskriminant esaplanadı. Eger D > 0 bolsa, eki korenge iye."
    },
    {
        title: "Úshmúyeshliktiń maydanı",
        keywords: ["maydan", "uchmubeshlik", "s"],
        formula: "S = (1/2) * a * h",
        desc: "Úshmúyeshliktiń maydanı onıń tabaını hám sol tabanına túsirilgen biyikliginiń kóbeymesiniń yarımına teń."
    },
    {
        title: "Sheńberdiń uzınlıǵı",
        keywords: ["shenber", "uzinliq", "pi"],
        formula: "L = 2 * π * r",
        desc: "Sheńber uzınlıǵı eki kóbeytilgen Pi sanı hám radiusqa teń. Pi shamamen 3.14 ke teń."
    }
];

function searchFormula() {
    const input = document.getElementById('searchInput').value.toLowerCase();
    const resultArea = document.getElementById('resultArea');
    
    if (input === "") {
        resultArea.innerHTML = '<div class="empty-state">Izlew ushın nárse jazıń...</div>';
        return;
    }

    const filtered = mathData.filter(item => 
        item.title.toLowerCase().includes(input) || 
        item.keywords.some(k => k.includes(input))
    );

    if (filtered.length > 0) {
        resultArea.innerHTML = filtered.map(item => `
            <div class="formula-card">
                <h2>${item.title}</h2>
                <div class="formula-display">${item.formula}</div>
                <p class="explanation"><b>Túsindirme:</b> ${item.desc}</p>
            </div>
        `).join('');
    } else {
        resultArea.innerHTML = '<div class="empty-state">Hesh nárse tabılmadı...</div>';
    }
}