const result = document.getElementById("result");

// اضافه کردن عدد یا نقطه
function appendNumber(num) {
  if (num === ".") {
    const parts = result.value.split(/[\*\-\+]/);
    const lastPart = parts[parts.length - 1];
    if (lastPart.includes(".")) {
      return;
    }
  }
  if (result.value == 0 && num != ".") {
    result.value = num;
  } else if (result.value.slice(-1) == "." && num == ".") {
    return;
  } else {
    result.value += num;
  }
}

// اضافه کردن عملگر
function appendOperator(op) {
  const lastChar = result.value.slice(-1);
  if (["+", "-", "*", "/"].includes(lastChar)) return; // جلوگیری از دو عملگر پشت سر هم
  result.value += op;
}

// پاک کردن کامل
function clearDisplay() {
  result.value = "";
}

// حذف یک کاراکتر
function backspace() {
  result.value = result.value.slice(0, -1);
}

// محاسبه نتیجه
function calculate() {
    try {
        // 1. مقدار فعلی رو بگیر (مثلاً "1,234+500")
        let expression = result.value;

        // 2. تمام کاماها رو از عبارت حذف کن تا eval درست کار کنه
        // مثلاً "1,234+500" → "1234+500"
        const cleanExpression = expression.replace(/,/g, '');

        // 3. محاسبه کن
        let res = eval(cleanExpression);

        // 4. بررسی کن نتیجه معتبر باشه
        if (!isFinite(res)) {
            throw new Error("خطا");
        }

        // 5. عدد رو گِرد کن و حداکثر 8 رقم اعشار داشته باشه
        res = parseFloat(res.toFixed(8));

        // 6. نتیجه رو با کاما فرمت کن و به نمایشگر بده
        result.value = res.toLocaleString('en');

        // 7. (اختیاری) ذخیره در تاریخچه
        addToHistory(`${expression} = ${res.toLocaleString('en')}`);

    } catch (error) {
        // ذخیره مقدار قبلی برای نمایش بعدی
        const saveRes = result.value;
        result.value = "خطا";
        
        // بعد از 1.5 ثانیه، دوباره مقدار قبلی رو نشون بده
        setTimeout(() => {
            result.value = saveRes;
        }, 1500);
    }
}

// تاریخچه ساده
function addToHistory(entry) {
  let history = JSON.parse(localStorage.getItem("calcHistory")) || [];
  history.push(entry);
  if (history.length > 10) history.shift(); // فقط 10 مورد آخر
  localStorage.setItem("calcHistory", JSON.stringify(history));
}

// نمایش تاریخچه (با کلیک روی دکمه "تاریخچه")
function showHistory() {
  const history = JSON.parse(localStorage.getItem("calcHistory")) || [];
  if (history.length === 0) {
    alert("تاریخچه خالی است.");
    return;
  }
  const log = history.join("\n");
  alert("تاریخچه محاسبات:\n\n" + log);
}

// پشتیبانی از کیبورد
document.addEventListener("keydown", (e) => {
  if (/[0-9\.]/.test(e.key)) {
    appendNumber(e.key);
  } else if (["+", "-", "*"].includes(e.key)) {
    appendOperator(e.key);
  } else if (e.key === "/") {
    appendOperator("/");
  } else if (e.key === "Enter") {
    calculate();
  } else if (e.key === "Backspace") {
    backspace();
  } else if (e.key === "Escape") {
    clearDisplay();
  }
//    else {
//     e.key = "";
//   }
});
