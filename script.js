const mainResultLine = document.getElementById("mainResultLine");
const historyLine = document.getElementById("historyLine");
const keypad = document.getElementById("keypad");
const stringInputsArea = document.getElementById("stringInputsArea");
const strMain = document.getElementById("strMain");
const strSec = document.getElementById("strSec");
const strIndex = document.getElementById("strIndex");
const radDegBtn = document.getElementById("radDegBtn");

let currentInput = "";
let isStringMode = false;
let isRadians = false;

// --- CONFIGURATIONS ---

const mathButtons = [
  { text: "AC", type: "clear", action: "clear" },
  { text: "DEL", type: "sci", action: "delete" },
  { text: "(", type: "sci", action: "append", val: "(" },
  { text: ")", type: "sci", action: "append", val: ")" },
  { text: "%", type: "sci", action: "append", val: "/100" },
  { text: "sin", type: "sci", action: "math", func: "sin" },
  { text: "cos", type: "sci", action: "math", func: "cos" },
  { text: "tan", type: "sci", action: "math", func: "tan" },
  { text: "log", type: "sci", action: "math", func: "log" },
  { text: "ln", type: "sci", action: "math", func: "ln" },
  { text: "x²", type: "sci", action: "math", func: "sq" },
  { text: "√", type: "sci", action: "math", func: "sqrt" },
  { text: "xʸ", type: "sci", action: "append", val: "**" },
  { text: "x!", type: "sci", action: "math", func: "fact" },
  { text: "π", type: "sci", action: "append", val: Math.PI.toString() },
  { text: "7", type: "num", action: "append", val: "7" },
  { text: "8", type: "num", action: "append", val: "8" },
  { text: "9", type: "num", action: "append", val: "9" },
  { text: "÷", type: "operator", action: "append", val: "/" },
  { text: "e", type: "sci", action: "append", val: Math.E.toString() },
  { text: "4", type: "num", action: "append", val: "4" },
  { text: "5", type: "num", action: "append", val: "5" },
  { text: "6", type: "num", action: "append", val: "6" },
  { text: "x", type: "operator", action: "append", val: "*" },
  { text: "±", type: "sci", action: "math", func: "neg" },
  { text: "1", type: "num", action: "append", val: "1" },
  { text: "2", type: "num", action: "append", val: "2" },
  { text: "3", type: "num", action: "append", val: "3" },
  { text: "−", type: "operator", action: "append", val: "-" },
  { text: ".", type: "num", action: "append", val: "." },
  { text: "0", type: "num", action: "append", val: "0" },
  { text: "=", type: "equals", action: "calculate", colspan: 3 },
  { text: "+", type: "operator", action: "append", val: "+" },
];

const strButtons = [
  { text: "Clear All", type: "clear", action: "strClear" },
  { text: "Concat", type: "str-btn", action: "strConcat" },
  { text: "Insert", type: "str-btn", action: "strInsert" },
  { text: "Delete", type: "str-btn", action: "strDelIdx" },
  { text: "Replace", type: "str-btn", action: "strReplace" },
  { text: "Repeat", type: "str-btn", action: "strRepeat" },
  { text: "Reverse", type: "str-btn", action: "strReverse" },
  { text: "Is Palin", type: "str-btn", action: "strPalindrome" },
  { text: "CamelCase", type: "str-btn", action: "strCamel" },
  { text: "UPPER", type: "str-btn", action: "strUpper" },
  { text: "lower", type: "str-btn", action: "strLower" },
  { text: "Title Case", type: "str-btn", action: "strTitle" },
  { text: "No Space", type: "str-btn", action: "strNoSpace" },
  { text: "Swap Input", type: "sci", action: "strSwap" },
  { text: "Words", type: "str-btn", action: "strWordCount" },
  { text: "Chars", type: "str-btn", action: "strCharCount" },
  { text: "Vowels", type: "str-btn", action: "strVowelCount" },
  { text: "Consonants", type: "str-btn", action: "strConsCount" },
  { text: "Split", type: "str-btn", action: "strSplit" },
];

// --- CORE LOGIC ---

function renderKeypad(buttons) {
  keypad.innerHTML = "";
  buttons.forEach(btn => {
    const button = document.createElement("button");
    button.innerText = btn.text;
    button.className = btn.type;
    if (btn.colspan) button.style.gridColumn = `span ${btn.colspan}`;
    button.onclick = () => isStringMode ? handleString(btn) : handleMath(btn);
    keypad.appendChild(button);
  });
}

function factorial(n) {
  if (n < 0) return NaN;
  if (n === 0 || n === 1) return 1;
  let res = 1;
  for (let i = 2; i <= n; i++) res *= i;
  return res;
}

function handleMath(btn) {
  if (btn.action === "append") {
    currentInput += btn.val;
    mainResultLine.innerText = currentInput.replace(/\*/g, "x").replace(/\//g, "÷");
  } else if (btn.action === "clear") {
    currentInput = "";
    mainResultLine.innerText = "0";
    historyLine.innerText = "";
  } else if (btn.action === "delete") {
    currentInput = currentInput.toString().slice(0, -1);
    mainResultLine.innerText = currentInput || "0";
  } else if (btn.action === "calculate") {
    try {
      historyLine.innerText = currentInput.replace(/\*/g, "x").replace(/\//g, "÷") + " =";
      let result = Function('"use strict";return (' + currentInput + ')')();
      mainResultLine.innerText = Number.isInteger(result) ? result : parseFloat(result.toFixed(8));
      currentInput = result.toString();
    } catch { mainResultLine.innerText = "Error"; }
  } else if (btn.action === "math") {
    try {
      let val = Function('"use strict";return (' + (currentInput || "0") + ')')();
      let res = 0;
      let funcLabel = btn.text;

      if(btn.func === "sin") res = isRadians ? Math.sin(val) : Math.sin(val * Math.PI / 180);
      if(btn.func === "cos") res = isRadians ? Math.cos(val) : Math.cos(val * Math.PI / 180);
      if(btn.func === "tan") res = isRadians ? Math.tan(val) : Math.tan(val * Math.PI / 180);
      if(btn.func === "log") res = Math.log10(val);
      if(btn.func === "ln") res = Math.log(val);
      if(btn.func === "sqrt") { res = Math.sqrt(val); funcLabel = "√"; }
      if(btn.func === "sq") { res = Math.pow(val, 2); funcLabel = "x²"; }
      if(btn.func === "neg") res = val * -1;
      if(btn.func === "fact") { res = factorial(val); funcLabel = "x!"; }

      historyLine.innerText = `${funcLabel}(${val}) =`;
      mainResultLine.innerText = Number.isInteger(res) ? res : parseFloat(res.toFixed(8));
      currentInput = res.toString();
    } catch { mainResultLine.innerText = "Error"; }
  }
}

function handleString(btn) {
  let s1 = strMain.value;
  let s2 = strSec.value;
  let indexRaw = strIndex.value; 
  let idxNum = parseInt(indexRaw) || 0; 
  let result = "";

  switch (btn.action) {
    case "strClear": 
      strMain.value = ""; strSec.value = ""; strIndex.value = ""; 
      result = "String mode"; break;
    case "strConcat": result = s1 + s2; break;
    case "strUpper": result = s1.toUpperCase(); break;
    case "strLower": result = s1.toLowerCase(); break;
    case "strReverse": result = s1.split("").reverse().join(""); break;
    case "strRepeat": result = s1.repeat(idxNum >= 0 ? idxNum : 0); break;
    case "strPalindrome": 
      let clean = s1.replace(/[^a-z0-9]/gi, "").toLowerCase();
      result = (clean === clean.split("").reverse().join("") && clean !== "") ? "True" : "False";
      break;
    case "strCharCount": result = s1.length; break;
    case "strWordCount": result = s1.trim() ? s1.trim().split(/\s+/).length : 0; break;
    case "strVowelCount": result = (s1.match(/[aeiou]/gi) || []).length; break;
    case "strConsCount": result = (s1.match(/[bcdfghjklmnpqrstvwxyz]/gi) || []).length; break;
    case "strInsert": result = s1.slice(0, idxNum) + s2 + s1.slice(idxNum); break;
    case "strReplace": result = s1.split(s2).join(indexRaw); break; 
    case "strDelIdx": result = s1.slice(0, idxNum) + s1.slice(idxNum + 1); break;
    case "strCamel": result = s1.toLowerCase().replace(/[^a-zA-Z0-9]+(.)/g, (m, chr) => chr.toUpperCase()); break;
    case "strTitle": result = s1.toLowerCase().replace(/\b\w/g, l => l.toUpperCase()); break;
    case "strSwap": [strMain.value, strSec.value] = [s2, s1]; result = "Inputs Swapped"; break;
    case "strSplit": result = JSON.stringify(s1.split(s2)); break;
  }
  mainResultLine.innerText = result;
}

// --- INITIALIZATION ---

mathBtn.onclick = () => {
  isStringMode = false;
  mathBtn.classList.add("active-math");
  stringBtn.classList.remove("active-str");
  stringInputsArea.style.display = "none";
  radDegBtn.style.display = "block";
  mainResultLine.innerText = "0";
  historyLine.innerText = "";
  renderKeypad(mathButtons);
};

stringBtn.onclick = () => {
  isStringMode = true;
  stringBtn.classList.add("active-str");
  mathBtn.classList.remove("active-math");
  stringInputsArea.style.display = "block";
  radDegBtn.style.display = "none";
  mainResultLine.innerText = "String mode";
  historyLine.innerText = "";
  renderKeypad(strButtons);
};

radDegBtn.onclick = () => {
  isRadians = !isRadians;
  radDegBtn.innerText = isRadians ? "RAD" : "DEG";
  radDegBtn.classList.toggle("active");
};

// Start in Math Mode
renderKeypad(mathButtons);