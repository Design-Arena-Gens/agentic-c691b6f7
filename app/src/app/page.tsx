export default function Home() {
  const rulings = [
    {
      audience: "لغير الحاج",
      headline: "سنة مؤكدة",
      description:
        "يستحب صوم يوم عرفة لغير الحاج استحباباً شديداً، وهو من أفضل أيام العام، وقد ثبت عن النبي ﷺ أنه يكفر السنة الماضية والباقية.",
      reference:
        "حديث أبي قتادة رضي الله عنه: «صيام يوم عرفة أحتسب على الله أن يكفر السنة التي قبله والسنة التي بعده» رواه مسلم.",
    },
    {
      audience: "للحاج في عرفة",
      headline: "يُستحب الفطر",
      description:
        "يُسن للحاج وهو واقف بعرفة أن يفطر ليقوى على الدعاء والذكر، وقد ترك النبي ﷺ صومه يوم عرفة وهو حاج، وأفطر أمام الناس.",
      reference:
        "عن أم الفضل رضي الله عنها أنها بعثت إلى النبي ﷺ بشراب فشربه يوم عرفة والناس ينظرون إليه. متفق عليه.",
    },
  ];

  const virtues = [
    "يوم أكمل الله فيه الدين وأتم النعمة على المسلمين.",
    "أعظم أيام الدعاء، وأقرب ما يكون العبد من ربه وهو قائم بعرفة.",
    "صومه سبب لمغفرة ذنوب عامين لغير الحاج عند جمهور العلماء.",
  ];

  const practicalTips = [
    {
      title: "استحضار النية قبل الفجر",
      text: "اجعل نيتك خالصة لله تعالى بالصيام واغتنم الثواب العظيم المرتبط بهذا اليوم.",
    },
    {
      title: "الإكثار من التهليل والدعاء",
      text: "أفضل الدعاء دعاء يوم عرفة، وأفضل ما قلت أنا والنبيون من قبلي: «لا إله إلا الله وحده لا شريك له».",
    },
    {
      title: "قراءة القرآن والأذكار",
      text: "اشغل وقتك بتلاوة القرآن، والذكر، وصلاة النوافل، وصل رحمك بوسائل التواصل.",
    },
    {
      title: "التهيؤ ليوم الأضحى",
      text: "حضّر أضحية العيد إن كنت ستضحي، ونظّم جدولك لصلاة العيد وإدخال السرور على الأهل.",
    },
  ];

  const faq = [
    {
      question: "هل يصح صوم يوم عرفة بنية القضاء أو الكفارة؟",
      answer:
        "نعم، يجوز الجمع بين نية صوم يوم عرفة ونية قضاء صوم واجب عند جمهور الفقهاء، ويُرجى لك الأجران بإذن الله.",
    },
    {
      question: "ماذا لو وافق يوم الجمعة؟",
      answer:
        "لا بأس بصيامه منفردًا؛ لأن صوم يوم عرفة عبادة ذات سبب، فيزول النهي الخاص بإفراد الجمعة بالصيام.",
    },
    {
      question: "هل يستحب الصوم لمن يضعف عن الدعاء والذكر؟",
      answer:
        "إن كان الصوم يضعف عن الإكثار من الدعاء والعبادة، فالفطر أفضل ليقوى على الطاعة، خصوصًا للحاج بعرفة.",
    },
  ];

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-16 px-6 py-12 sm:px-10 lg:px-16">
      <section className="relative overflow-hidden rounded-3xl bg-white/90 p-10 shadow-xl ring-1 ring-slate-200 backdrop-blur">
        <div className="absolute inset-y-0 ltr:-right-32 rtl:-left-32 hidden translate-y-16 rounded-full bg-amber-200/40 blur-3xl lg:block" />
        <header className="relative flex flex-col gap-6">
          <span className="self-start rounded-full bg-amber-100 px-5 py-2 text-sm font-semibold text-amber-700 shadow-sm">
            يوم عرفة التاسع من ذي الحجة
          </span>
          <h1 className="text-4xl font-bold leading-relaxed text-slate-900 sm:text-5xl">
            حكم صوم يوم عرفة وفضله
          </h1>
          <p className="max-w-3xl text-lg text-slate-600">
            يوم عرفة من أعظم أيام السنة، تتنزل فيه الرحمة، ويقرب الله عباده، ويعد
            صومه لغير الحاج من أجلِّ القربات. هذه الصفحة تقدم خلاصة الحكم
            الشرعي، والأدلة النبوية، وأفضل ما يمكن فعله في هذا اليوم المبارك.
          </p>
          <blockquote className="relative rounded-2xl border border-amber-200 bg-amber-50/70 p-6 text-base text-amber-900 shadow-sm">
            <p className="leading-loose">
              «صيام يوم عرفة أحتسب على الله أن يكفر السنة التي قبله والسنة التي بعده»
            </p>
            <footer className="mt-4 text-sm text-amber-800">
              رواه مسلم عن أبي قتادة رضي الله عنه
            </footer>
          </blockquote>
        </header>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        {rulings.map((item) => (
          <article
            key={item.audience}
            className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-8 shadow-md transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="space-y-4">
              <span className="inline-flex items-center rounded-full bg-slate-100 px-4 py-1 text-xs font-semibold text-slate-700">
                {item.audience}
              </span>
              <h2 className="text-2xl font-semibold text-slate-900">
                {item.headline}
              </h2>
              <p className="text-base text-slate-600">{item.description}</p>
            </div>
            <p className="mt-6 rounded-xl bg-slate-50 px-5 py-4 text-sm leading-7 text-slate-700">
              {item.reference}
            </p>
          </article>
        ))}
      </section>

      <section className="rounded-3xl bg-white/90 p-10 shadow-xl ring-1 ring-slate-200">
        <h2 className="mb-6 text-3xl font-semibold text-slate-900">
          لماذا نحرص على صوم هذا اليوم؟
        </h2>
        <ul className="grid gap-4 text-base text-slate-700 sm:grid-cols-2">
          {virtues.map((virtue) => (
            <li
              key={virtue}
              className="rounded-2xl border border-slate-200 bg-slate-50/80 px-6 py-5 shadow-sm"
            >
              {virtue}
            </li>
          ))}
        </ul>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.6fr,1fr]">
        <div className="rounded-3xl border border-slate-200 bg-white/95 p-8 shadow-lg">
          <h2 className="text-3xl font-semibold text-slate-900">
            خطوات عملية لاستثمار يوم عرفة
          </h2>
          <p className="mt-4 text-base text-slate-600">
            نظم يومك مبكرًا لتحصل على أكبر قدر من الطاعات قبل الغروب، واستعن بهذه
            الخطوات لتبقى همتك عالية.
          </p>
          <div className="mt-8 space-y-5">
            {practicalTips.map((tip, index) => (
              <div
                key={tip.title}
                className="relative flex gap-4 rounded-2xl border border-slate-100 bg-slate-50/70 px-5 py-4"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-500/90 text-sm font-bold text-white shadow">
                  {index + 1}
                </span>
                <div className="space-y-1.5">
                  <h3 className="text-lg font-semibold text-slate-900">
                    {tip.title}
                  </h3>
                  <p className="text-sm leading-7 text-slate-600">{tip.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <aside className="flex flex-col gap-5 rounded-3xl border border-amber-200 bg-amber-50/80 p-8 shadow-lg">
          <h3 className="text-2xl font-semibold text-amber-900">أذكار مختارة</h3>
          <p className="text-sm leading-7 text-amber-800">
            أَكْثِر من التهليل والتكبير في هذا اليوم، وردّد بصوت خافت:
          </p>
          <div className="rounded-2xl bg-white px-5 py-4 text-center text-base font-semibold text-amber-900 shadow">
            الله أكبر، الله أكبر، لا إله إلا الله، الله أكبر، الله أكبر، ولله
            الحمد
          </div>
          <p className="text-sm leading-7 text-amber-800">
            وأكثر من الصلاة على النبي ﷺ، فهي من أحب الأعمال في الأيام العشر.
          </p>
        </aside>
      </section>

      <section className="rounded-3xl bg-white/95 p-8 shadow-xl ring-1 ring-slate-200">
        <h2 className="text-3xl font-semibold text-slate-900">
          أسئلة شائعة حول الصيام يوم عرفة
        </h2>
        <div className="mt-8 space-y-6">
          {faq.map((item) => (
            <details
              key={item.question}
              className="group rounded-2xl border border-slate-200 bg-slate-50/60 p-6 transition hover:border-amber-200"
            >
              <summary className="cursor-pointer text-lg font-semibold text-slate-900 group-open:text-amber-700">
                {item.question}
              </summary>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      <footer className="pb-10 text-center text-xs text-slate-500">
        تم إعداد هذا المحتوى اعتمادًا على الأحاديث الصحيحة وفتاوى عدة هيئات
        علمية موثوقة، مع التذكير بأن الرجوع لأهل العلم واجب عند المسائل الخاصة.
      </footer>
    </main>
  );
}
