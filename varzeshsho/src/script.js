/* ---------------------------
      فرم لاگین
--------------------------- */
function loginUser() {
  let name = document.getElementById("nameInput").value;
  let email = document.getElementById("emailInput").value;
  let password = document.getElementById("passwordInput").value;

  if (name === "" || email === "" || password === "") {
    alert("لطفاً تمام فیلدها را پر کنید");
    return;
  }

  // ذخیره اطلاعات کاربر
  localStorage.setItem("userName", name);
  localStorage.setItem("userEmail", email);

  // نمایش سایت
  document.getElementById("login-section").style.display = "none";
  document.getElementById("mainContent").style.display = "block";

  // نمایش اسم کاربر در بخش پشتیبانی و اکانت
  document.getElementById("supportUser").innerText = name;
  document.getElementById("supportEmail").value = email;
  document.getElementById("accountUser").innerText = name;

  alert("ورود با موفقیت انجام شد!");
}

/* ---------------------------
      کنترل تب‌ها
--------------------------- */
const tabButtons = document.querySelectorAll(".tab-btn");
const tabSections = document.querySelectorAll(".tab-section");

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.getAttribute("data-target");
    tabSections.forEach((sec) => (sec.style.display = "none"));
    document.getElementById(target).style.display = "block";
  });
});

/* ---------------------------
      هوش مصنوعی گرفتن برنامه
--------------------------- */
const programForm = document.getElementById("programForm");

programForm.addEventListener("submit", async function (e) {
  e.preventDefault();

  const age = e.target.age.value;
  const weight = e.target.weight.value;
  const height = e.target.height.value;
  const extra = e.target.extra.value;

  const prompt = `
یک برنامه کامل ورزشی برای فردی با مشخصات زیر ارائه بده:
سن: ${age}
وزن: ${weight}
قد: ${height}
توضیحات اضافی: ${extra}

برنامه باید شامل:
- تمرینات گرم‌کردن
- تمرینات اصلی
- تعداد ست و تکرارها
- برنامه هوازی
- نکات تغذیه‌ای
- سطح مبتدی تا حرفه‌ای
`;

  document.getElementById("aiOutput").innerText =
    "در حال تولید برنامه... لطفاً صبر کنید ✨";

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization:
          "Bearer YOUR_OPENAI_API_KEY"
      },
      body: JSON.stringify({
        model: "gpt-3.5-turbo",
        messages: [{ role: "user", content: prompt }],
        max_tokens: 600
      })
    });

    const data = await response.json();

    if (data.choices && data.choices.length > 0) {
      document.getElementById("aiOutput").innerText =
        data.choices[0].message.content;
    } else {
      document.getElementById("aiOutput").innerText =
        "خطا در دریافت پاسخ از هوش مصنوعی";
    }
  } catch (err) {
    document.getElementById("aiOutput").innerText = "خطا: " + err;
  }
});

/* ---------------------------
      فرم پشتیبانی
--------------------------- */
const supportForm = document.getElementById("supportForm");

supportForm.addEventListener("submit", function (e) {
  e.preventDefault();
  alert("پیام شما ارسال شد!");
});
