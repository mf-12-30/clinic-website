// ===== القائمة المنسدلة للجوال =====

// نجلب زر القائمة من الصفحة باستخدام الـ id
var menuBtn = document.getElementById("menu-btn");
// نجلب عنصر القائمة نفسه
var mainNav = document.getElementById("main-nav");

// نتأكد أن الزر والقائمة موجودان في الصفحة قبل استخدامهما
if (menuBtn && mainNav) {
  // نضيف حدث النقر على الزر
  menuBtn.addEventListener("click", function () {
    // إذا كانت القائمة مفتوحة نغلقها، وإذا كانت مغلقة نفتحها
    mainNav.classList.toggle("open");
  });
}

// ===== التحقق من نموذج التواصل =====

// نجلب النموذج من الصفحة (يوجد فقط في صفحة تواصل معنا)
var form = document.getElementById("contact-form");

// نتأكد أن النموذج موجود قبل المتابعة
if (form) {
  // نضيف حدث الإرسال للنموذج
  form.addEventListener("submit", function (event) {
    // نمنع الإرسال الافتراضي حتى نتحقق من البيانات أولاً
    event.preventDefault();

    // نقرأ قيمة الاسم ونحذف المسافات الزائدة من الطرفين
    var name = document.getElementById("name").value.trim();
    // نقرأ قيمة البريد الإلكتروني
    var email = document.getElementById("email").value.trim();
    // نقرأ قيمة الموضوع
    var subject = document.getElementById("subject").value.trim();
    // نقرأ قيمة الرسالة
    var message = document.getElementById("message").value.trim();
    // نجلب عنصر الفقرة الذي سنعرض فيه الرسالة للمستخدم
    var msg = document.getElementById("form-msg");

    // إذا كان أي حقل فارغاً نعرض رسالة خطأ
    if (name === "" || email === "" || subject === "" || message === "") {
      // نكتب نص الخطأ
      msg.textContent = "يرجى ملء جميع الحقول.";
      // نجعل شكل الرسالة خطأ (لون أحمر)
      msg.className = "form-msg error";
      // نوقف الدالة هنا
      return;
    }

    // نتأكد أن البريد يحتوي على علامة @ ونقطة بعدها
    if (email.indexOf("@") === -1 || email.indexOf(".", email.indexOf("@")) === -1) {
      // نكتب نص الخطأ
      msg.textContent = "يرجى إدخال بريد إلكتروني صحيح.";
      // نجعل شكل الرسالة خطأ
      msg.className = "form-msg error";
      // نوقف الدالة هنا
      return;
    }

    // إذا كانت البيانات صحيحة نعرض رسالة نجاح
    msg.textContent = "تم إرسال رسالتك بنجاح، شكراً لتواصلك.";
    // نجعل شكل الرسالة نجاح (لون أخضر)
    msg.className = "form-msg success";
    // نفرّغ حقول النموذج
    form.reset();
  });
}

// ===== تنويه إغلاق العيادة =====

// إذا الدكتور ما راح يداوم اليوم غيّر false إلى true
var clinicClosed = false;
// نص التنويه الذي يظهر للناس عند إغلاق العيادة
var closedNotice = "تنويه هام: نود أن نلفت انتباهكم إلى أن الدكتور لا يمكنه القدوم اليوم إلى العيادة، والعيادة مغلقة اليوم.";

// ننفذ الكود التالي فقط إذا كانت العيادة مغلقة
if (clinicClosed) {
  // ننشئ عنصر div جديد للتنويه
  var banner = document.createElement("div");
  // نعطيه الكلاس المسؤول عن شكله (شريط أحمر)
  banner.className = "notice-closed";
  // نكتب نص التنويه داخله
  banner.textContent = closedNotice;
  // نضيفه في أعلى الصفحة قبل أي شيء آخر
  document.body.insertBefore(banner, document.body.firstChild);
}

// ===== حجز رقم =====

// نجلب نموذج الحجز (يوجد فقط في صفحة حجز رقم)
var bookingForm = document.getElementById("booking-form");

// نتأكد أن النموذج موجود قبل المتابعة
if (bookingForm) {
  // نضيف حدث الإرسال للنموذج
  bookingForm.addEventListener("submit", function (event) {
    // نمنع الإرسال الافتراضي حتى لا تتحدث الصفحة
    event.preventDefault();

    // نقرأ الاسم ونحذف المسافات الزائدة
    var bName = document.getElementById("b-name").value.trim();
    // نقرأ رقم الهاتف
    var bPhone = document.getElementById("b-phone").value.trim();
    // نقرأ نوع الزيارة المختار (كشف جديد أو مراجعة دورية)
    var bType = document.getElementById("b-type").value;
    // نجلب الفقرة التي نعرض فيها رسائل الخطأ
    var bMsg = document.getElementById("booking-msg");
    // نجلب صندوق النتيجة الذي يعرض رقم الحجز
    var result = document.getElementById("booking-result");

    // نخفي النتيجة القديمة قبل كل محاولة جديدة
    result.hidden = true;

    // إذا كانت العيادة مغلقة لا نعطي رقماً
    if (clinicClosed) {
      // نعرض تنويه الإغلاق
      bMsg.textContent = closedNotice;
      // نجعل شكله رسالة خطأ
      bMsg.className = "form-msg error";
      // نوقف الدالة هنا
      return;
    }

    // نتأكد أن الحقول الثلاثة ممتلئة
    if (bName === "" || bPhone === "" || bType === "") {
      // نكتب رسالة الخطأ
      bMsg.textContent = "يرجى ملء جميع الحقول.";
      // نجعل شكلها خطأ
      bMsg.className = "form-msg error";
      // نوقف الدالة هنا
      return;
    }

    // نتأكد أن رقم الهاتف لا يقل عن 10 أرقام
    if (bPhone.length < 10) {
      // نكتب رسالة الخطأ
      bMsg.textContent = "يرجى إدخال رقم هاتف صحيح.";
      // نجعل شكلها خطأ
      bMsg.className = "form-msg error";
      // نوقف الدالة هنا
      return;
    }

    // نحصل على تاريخ اليوم كنص حتى يبدأ الترقيم من جديد كل يوم
    var today = new Date().toLocaleDateString("en-GB");
    // نصنع اسماً خاصاً لحفظ عدّاد اليوم في المتصفح
    var key = "queue-" + today;
    // نقرأ آخر رقم محجوز اليوم (وإذا ما في نبدأ من صفر)
    var last = Number(localStorage.getItem(key)) || 0;
    // رقم الحجز الجديد هو آخر رقم زائد واحد
    var next = last + 1;
    // نحفظ الرقم الجديد حتى يأخذ الشخص التالي الرقم الذي بعده
    localStorage.setItem(key, next);

    // نعرض رقم الحجز داخل صندوق النتيجة
    document.getElementById("ticket-number").textContent = next;
    // نكتب نوع الزيارة تحت الرقم (مراجعة دورية أو كشف جديد)
    document.getElementById("ticket-type").textContent = (bType === "followup") ? "نوع الزيارة: مراجعة دورية" : "نوع الزيارة: كشف جديد";
    // نمسح أي رسالة خطأ سابقة
    bMsg.textContent = "";
    // نظهر صندوق النتيجة (فيه التنويه الهام)
    result.hidden = false;
    // نفرّغ حقول النموذج
    bookingForm.reset();
  });
}
