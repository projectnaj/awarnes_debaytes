document.addEventListener("DOMContentLoaded", function () {
  const ctx = document.getElementById("glucoseChart");
  const form = document.getElementById("riskForm");
  const resultBox = document.getElementById("riskResult");
  const mainVideo = document.getElementById("mainVideo");
  const videoButtons = document.querySelectorAll(".video-switch");

  let chartInstance = null;
  if (ctx) {
    const gradient = ctx.getContext("2d").createLinearGradient(0, 0, 0, 320);
    gradient.addColorStop(0, "rgba(15, 111, 255, 0.30)");
    gradient.addColorStop(1, "rgba(15, 111, 255, 0.02)");

    chartInstance = new Chart(ctx, {
      type: "line",
      data: {
        labels: ["السبت", "الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة"],
        datasets: [
          {
            label: "الجلوكوز",
            data: [118, 126, 121, 135, 128, 120, 124],
            borderColor: "#0f6fff",
            backgroundColor: gradient,
            fill: true,
            tension: 0.4,
            borderWidth: 3,
            pointRadius: 5,
            pointHoverRadius: 7,
            pointBackgroundColor: "#ffffff",
            pointBorderColor: "#0f6fff",
            pointBorderWidth: 3
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: {
          intersect: false,
          mode: "index"
        },
        plugins: {
          legend: {
            display: false
          },
          tooltip: {
            rtl: true,
            backgroundColor: "rgba(13, 42, 66, 0.95)",
            titleFont: {
              family: "Cairo",
              weight: "700"
            },
            bodyFont: {
              family: "Cairo"
            },
            padding: 12,
            displayColors: false,
            callbacks: {
              label: function (context) {
                return ` ${context.raw} mg/dL`;
              }
            }
          }
        },
        scales: {
          x: {
            grid: {
              display: false
            },
            ticks: {
              color: "#6d8094",
              font: {
                family: "Cairo",
                size: 12,
                weight: "700"
              }
            }
          },
          y: {
            beginAtZero: false,
            min: 90,
            max: 150,
            ticks: {
              stepSize: 10,
              color: "#6d8094",
              font: {
                family: "Cairo",
                size: 12
              },
              callback: function (value) {
                return value;
              }
            },
            grid: {
              color: "rgba(19, 50, 75, 0.06)"
            }
          }
        }
      }
    });
  }

  const page = document.body.getAttribute("data-page");
  const langAr = document.getElementById("langAr");
  const langEn = document.getElementById("langEn");
  const bsCss = document.getElementById("bsCss");
  const i18nNodes = document.querySelectorAll("[data-i18n]");
  const i18nPlaceholders = document.querySelectorAll("[data-i18n-placeholder]");

  const i18n = {
    common: {
      ar: {
        nav_home: "الرئيسية",
        nav_about: "عن المنصة",
        nav_diagnosis: "التشخيص الذكي",
        nav_resources: "الموارد",
        nav_contact: "تواصل",
        brand: "سكري سمارت AI",
        footerCenter: "مركز الرعاية الصحية الذكي",
      },
      en: {
        nav_home: "Home",
        nav_about: "About",
        nav_diagnosis: "AI Diagnosis",
        nav_resources: "Resources",
        nav_contact: "Contact",
        brand: "Smart Sugar AI",
        footerCenter: "Smart Healthcare Center",
      },
    },
    index: {
      ar: {
        badge: "نظام رعاية صحية ذكي",
        heroTitle: "نظام مراقبة السكر الذكي",
        heroSub: "واجهة طبية حديثة لمتابعة قراءات الجلوكوز، التنبيهات الفورية، والإحصائيات اليومية بطريقة واضحة وموثوقة لجميع الفئات العمرية.",
        sectionBadge: "لوحة البيانات",
        sectionTitle: "متابعة المؤشرات الصحية",
        sectionSub: "واجهة مبسطة لعرض أهم القراءات الطبية بشكل يومي ودقيق.",
        avgLabel: "متوسط الجلوكوز",
        avgNote: "استقرار جيد خلال آخر 24 ساعة",
        rangeLabel: "القراءات المستقرة",
        rangeNote: "ضمن النطاق الصحي المستهدف",
        alertsToday: "التنبيهات اليوم",
        alertsNote: "حالات تتطلب متابعة خفيفة",
        chartTitle: "منحنى الجلوكوز",
        chartSub: "متابعة آخر 7 أيام",
        panelWeekly: "أسبوعي",
        notifTitle: "لوحة التنبيهات",
        notifSub: "تنبيهات فورية حسب القراءة",
        alertHigh: "ارتفاع السكر بعد الغداء",
        alertHighSub: "تم رصد زيادة ملحوظة بعد الوجبة الرئيسية.",
        alertLow: "انخفاض ليلي طفيف",
        alertLowSub: "يُنصح بمتابعة القراءة قبل النوم وبعده.",
        alertOk: "القراءة الحالية ضمن النطاق",
        alertOkSub: "المؤشرات الحالية مستقرة ولا توجد مخاطر مباشرة.",
        summaryLast: "آخر قراءة",
        summaryRisk: "معدل الخطر",
        summaryRec: "التوصية",
        summaryRiskValue: "منخفض",
        summaryRecValue: "استمرار المراقبة",
        footerDesc: "البريد: care@smartglucose.ai | هاتف: +966 500 000 000",
      },
      en: {
        badge: "Smart Healthcare System",
        heroTitle: "Smart Glucose Monitoring System",
        heroSub: "A modern medical interface for tracking glucose readings, instant alerts, and daily statistics in a clear and trusted way for all age groups.",
        sectionBadge: "Dashboard",
        sectionTitle: "Health Metrics Overview",
        sectionSub: "A clean interface to display key medical readings accurately every day.",
        avgLabel: "Average Glucose",
        avgNote: "Good stability over last 24 hours",
        rangeLabel: "In-Range Readings",
        rangeNote: "Within healthy target range",
        alertsToday: "Alerts Today",
        alertsNote: "Cases that need light follow-up",
        chartTitle: "Glucose Trend",
        chartSub: "Last 7 days",
        panelWeekly: "Weekly",
        notifTitle: "Notifications Panel",
        notifSub: "Real-time alerts based on readings",
        alertHigh: "High glucose after lunch",
        alertHighSub: "A noticeable increase was detected after the main meal.",
        alertLow: "Mild night-time low",
        alertLowSub: "Check glucose before and after sleep.",
        alertOk: "Current reading is in range",
        alertOkSub: "Current indicators are stable with no direct risk.",
        summaryLast: "Last Reading",
        summaryRisk: "Risk Level",
        summaryRec: "Recommendation",
        summaryRiskValue: "Low",
        summaryRecValue: "Continue monitoring",
        footerDesc: "Email: care@smartglucose.ai | Phone: +966 500 000 000",
      },
    },
    about: {
      ar: {
        aboutTitle: "عن المنصة",
        aboutSub: "سكري سمارت AI منصة توعوية طبية حديثة لمتابعة السكر وتحسين الوعي الصحي عبر واجهة سهلة واحترافية.",
        aboutCard1Title: "بيئة طبية موثوقة",
        aboutCard1Sub: "تصميم واضح ودقيق",
        aboutCard2Title: "خصوصية وأمان",
        aboutCard2Sub: "بيانات صحية آمنة",
        aboutCard3Title: "مناسب لكل الأعمار",
        aboutCard3Sub: "واجهة سهلة الاستخدام",
        aboutFooter: "منصة توعوية لمراقبة السكر الذكية",
      },
      en: {
        aboutTitle: "About The Platform",
        aboutSub: "Smart Sugar AI is a modern healthcare awareness platform for glucose tracking and better health understanding through a simple professional interface.",
        aboutCard1Title: "Trusted Medical Environment",
        aboutCard1Sub: "Clear and precise design",
        aboutCard2Title: "Privacy & Security",
        aboutCard2Sub: "Protected health data",
        aboutCard3Title: "For All Age Groups",
        aboutCard3Sub: "Easy-to-use interface",
        aboutFooter: "A smart educational platform for glucose monitoring",
      },
    },
    diagnosis: {
      ar: {
        dTitle: "اختبار تقييم خطر السكري",
        dSub: "نتيجة استرشادية وليست بديلاً عن الطبيب",
        age: "العمر",
        bmi: "مؤشر كتلة الجسم BMI",
        activity: "مستوى النشاط البدني",
        family: "تاريخ عائلي للسكري",
        pressure: "ضغط الدم",
        select: "اختر...",
        high: "مرتفع",
        medium: "متوسط",
        low: "منخفض",
        yes: "نعم",
        no: "لا",
        normal: "طبيعي",
        analyze: "تحليل النتيجة",
        dFooter: "تشخيص أولي ذكي لمخاطر السكري",
      },
      en: {
        dTitle: "Diabetes Risk Assessment",
        dSub: "Educational result and not a replacement for doctors.",
        age: "Age",
        bmi: "Body Mass Index (BMI)",
        activity: "Physical Activity Level",
        family: "Family History of Diabetes",
        pressure: "Blood Pressure",
        select: "Select...",
        high: "High",
        medium: "Medium",
        low: "Low",
        yes: "Yes",
        no: "No",
        normal: "Normal",
        analyze: "Analyze Result",
        dFooter: "Smart initial assessment for diabetes risk",
      },
    },
    resources: {
      ar: {
        rTitle: "فيديوهات ومواد تعليمية",
        rSub: "مصادر موثوقة للتثقيف الصحي حول السكري",
        r0: "1) فيديو التوعية (المشروع)",
        r1: "2) مقدمة السكري",
        r2: "3) الوقاية ونمط الحياة",
        r3: "4) قراءة سكر الدم",
        infoBadge: "معلومات أساسية",
        infoTitle: "ما هو السكري؟ وكيف تساعدك المتابعة المبكرة؟",
        infoDesc: "السكري مرض مزمن يسبب ارتفاع سكر الدم بسبب نقص الإنسولين أو ضعف فعاليته. المتابعة المبكرة، النشاط البدني، التغذية المتوازنة، والفحوصات الدورية تساعد على تقليل المضاعفات مثل أمراض القلب والكلى والأعصاب.",
        mTag1: "العناية بالجلوكوز",
        mTitle1: "أدوات مراقبة الجلوكوز",
        mDesc1: "متابعة القراءة اليومية تساعد على ضبط العلاج وتقليل المضاعفات.",
        mTag2: "المتابعة الذاتية",
        mTitle2: "المتابعة الذاتية اليومية",
        mDesc2: "الفحص المنتظم قبل وبعد الوجبات يعطي صورة أوضح عن الاستجابة الغذائية.",
        mTag3: "التوعية",
        mTitle3: "التوعية بمرض السكري",
        mDesc3: "التثقيف المبكر حول الأعراض وعوامل الخطورة يرفع فرص التشخيص المبكر.",
        imageSource: "مصدر الصورة",
        extTitle: "روابط خارجية موثوقة",
        extDesc: "مراجع طبية رسمية لحقائق السكري والوقاية والتعايش.",
        org1Title: "منظمة الصحة العالمية",
        org1Desc: "تعريف المرض، عوامل الخطورة، والعبء العالمي.",
        org2Title: "CDC Diabetes Basics",
        org2Desc: "أعراض السكري، الأنواع، وخطوات الوقاية اليومية.",
        org3Title: "الاتحاد الدولي للسكري",
        org3Desc: "إحصاءات عالمية وتحديثات توعوية من خبراء السكري.",
        visitLink: "زيارة الرابط",
        ref1: "مرجع طبي",
        ref2: "جمعية السكري",
        ref3: "اتحاد السكري",
        rFooter: "محتوى تدريبي وتوعوي موثوق",
      },
      en: {
        rTitle: "Educational Videos & Materials",
        rSub: "Trusted resources for diabetes awareness",
        r0: "1) Project Awareness Video",
        r1: "2) Diabetes Introduction",
        r2: "3) Prevention & Lifestyle",
        r3: "4) Reading Blood Sugar",
        infoBadge: "Essential Information",
        infoTitle: "What Is Diabetes and Why Early Monitoring Matters?",
        infoDesc: "Diabetes is a chronic condition where blood glucose rises due to low insulin production or reduced insulin effectiveness. Early monitoring, physical activity, balanced nutrition, and regular checkups help reduce complications affecting the heart, kidneys, and nerves.",
        mTag1: "Glucose Care",
        mTitle1: "Glucose Monitoring Tools",
        mDesc1: "Daily tracking supports treatment control and lowers complications.",
        mTag2: "Self Monitoring",
        mTitle2: "Daily Self Monitoring",
        mDesc2: "Regular checks before and after meals improve glucose insight.",
        mTag3: "Awareness",
        mTitle3: "Diabetes Awareness",
        mDesc3: "Early education on symptoms and risk factors improves early detection.",
        imageSource: "Image Source",
        extTitle: "Trusted External Links",
        extDesc: "Official medical references for diabetes facts, prevention, and care.",
        org1Title: "World Health Organization (WHO)",
        org1Desc: "Definition, risk factors, and global burden of diabetes.",
        org2Title: "CDC Diabetes Basics",
        org2Desc: "Symptoms, types, and daily prevention guidance.",
        org3Title: "International Diabetes Federation (IDF)",
        org3Desc: "Global statistics and awareness updates from diabetes experts.",
        visitLink: "Visit Link",
        ref1: "Medical Reference",
        ref2: "Diabetes Association",
        ref3: "Diabetes Federation",
        rFooter: "Trusted educational content",
      },
    },
    contact: {
      ar: {
        cTitle: "معلومات التواصل",
        cHours: "ساعات العمل",
        cSupport: "الدعم",
        cSend: "أرسل رسالة",
        cName: "الاسم",
        cMail: "البريد الإلكتروني",
        cMsg: "رسالتك",
        cPlaceholderName: "اكتب اسمك",
        cPlaceholderMsg: "اكتب رسالتك",
        cBtn: "إرسال",
        cFooter: "نحن هنا لمساعدتك في أي وقت",
      },
      en: {
        cTitle: "Contact Information",
        cHours: "Working Hours",
        cSupport: "Support",
        cSend: "Send a Message",
        cName: "Name",
        cMail: "Email",
        cMsg: "Your Message",
        cPlaceholderName: "Enter your name",
        cPlaceholderMsg: "Write your message",
        cBtn: "Send",
        cFooter: "We are here to help you anytime",
      },
    },
  };

  function setLang(lang) {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    if (bsCss) {
      bsCss.href =
        lang === "ar"
          ? "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.rtl.min.css"
          : "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css";
    }
    const dict = { ...(i18n.common[lang] || {}), ...((i18n[page] && i18n[page][lang]) || {}) };
    i18nNodes.forEach((node) => {
      const key = node.getAttribute("data-i18n");
      if (dict[key]) node.textContent = dict[key];
    });
    i18nPlaceholders.forEach((node) => {
      const key = node.getAttribute("data-i18n-placeholder");
      if (dict[key]) node.setAttribute("placeholder", dict[key]);
    });
    if (chartInstance && page === "index") {
      chartInstance.data.labels =
        lang === "ar"
          ? ["السبت", "الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة"]
          : ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"];
      chartInstance.data.datasets[0].label = lang === "ar" ? "الجلوكوز" : "Glucose";
      chartInstance.options.plugins.tooltip.rtl = lang === "ar";
      chartInstance.update();
    }
    if (langAr && langEn) {
      langAr.classList.toggle("active", lang === "ar");
      langEn.classList.toggle("active", lang === "en");
    }
    localStorage.setItem("siteLang", lang);
  }

  if (langAr && langEn) {
    langAr.addEventListener("click", () => setLang("ar"));
    langEn.addEventListener("click", () => setLang("en"));
    setLang(localStorage.getItem("siteLang") || "ar");
  }

  if (mainVideo && videoButtons.length) {
    videoButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const src = btn.getAttribute("data-src");
        if (src) mainVideo.src = src;
      });
    });
  }

  if (form && resultBox) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const age = Number(document.getElementById("age")?.value || 0);
      const bmi = Number(document.getElementById("bmi")?.value || 0);
      const activity = document.getElementById("activity")?.value;
      const family = document.getElementById("family")?.value;
      const pressure = document.getElementById("pressure")?.value;
      let score = 0;
      if (age >= 45) score += 2;
      else if (age >= 30) score += 1;
      if (bmi >= 30) score += 2;
      else if (bmi >= 25) score += 1;
      if (activity === "low") score += 2;
      else if (activity === "medium") score += 1;
      if (family === "yes") score += 2;
      if (pressure === "high") score += 2;

      const isEn = document.documentElement.lang === "en";
      let level = isEn ? "Low" : "منخفض";
      let advice = isEn
        ? "Maintain healthy lifestyle and regular follow-up."
        : "استمر بنمط حياة صحي مع متابعة دورية.";
      let cls = "alert-success";

      if (score >= 7) {
        level = isEn ? "High" : "مرتفع";
        advice = isEn
          ? "Please run blood glucose tests and consult your doctor soon."
          : "ينصح بإجراء فحوصات سكر الدم ومراجعة الطبيب في أقرب وقت.";
        cls = "alert-danger";
      } else if (score >= 4) {
        level = isEn ? "Medium" : "متوسط";
        advice = isEn
          ? "Improve lifestyle habits and schedule a routine check soon."
          : "يفضل تحسين نمط الحياة وإجراء فحص روتيني قريب.";
        cls = "alert-warning";
      }

      resultBox.className = `alert ${cls} mt-4`;
      resultBox.classList.remove("d-none");
      resultBox.innerHTML = isEn
        ? `<strong>Risk Level: ${level}</strong><br>Estimated Score: ${score}/10<br>${advice}<hr class="my-2"><small>This is an educational tool, not a final medical diagnosis.</small>`
        : `<strong>مستوى الخطر: ${level}</strong><br>النتيجة التقديرية: ${score}/10<br>${advice}<hr class="my-2"><small>هذه أداة توعوية وليست تشخيصًا طبيًا نهائيًا.</small>`;
    });
  }
});
