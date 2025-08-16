import Link from "next/link";

function FAQ() {
  const faqsList = [
    {
      q: "ما هي بعض الأسئلة العشوائية التي يجب طرحها؟",
      a: "هذا هو بالضبط سبب إنشاء مولد الأسئلة العشوائية هذا. هناك المئات من الأسئلة العشوائية للاختيار من بينها حتى تتمكن من العثور على السؤال العشوائي المثالي.",
      href: "javascript:void(0)",
    },
    {
      q: "هل تقوم بتضمين أسئلة شائعة؟",
      a: "لا يتضمن هذا المولد الأسئلة الأكثر شيوعًا. الفكرة هي أنه يمكنك طرح أسئلة شائعة بمفردك ، لذا فإن معظم الأسئلة في هذا المولد.",
      href: "javascript:void(0)",
    },
    {
      q: "هل يمكنني استخدام هذا لـ 21 سؤالاً؟",
      a: "نعم! هناك طريقتان يمكنك استخدام منشئ الأسئلة هذا بناءً على ما تبحث عنه. يمكنك الإشارة إلى أنك تريد إنشاء 21 سؤالاً.",
      href: "javascript:void(0)",
    },
    {
      q: "هل هذه الأسئلة للفتيات أم للفتيان؟",
      a: "الأسئلة في هذا المولد محايدة بين الجنسين ويمكن استخدامها لسؤال أي ذكر من الإناث (أو أي جنس آخر يحدده الشخص).",
      href: "javascript:void(0)",
    },
    {
      q: "ماذا تتمنى لو كان لديك المزيد من المواهب تفعل؟",
      a: "إذا كنت تبحث عن طريقة للحصول على أسئلة عشوائية ، فقد وصلت إلى صفحة الويب الصحيحة. لقد أنشأنا منشئ الأسئلة العشوائية لطرح العديد من الأسئلة العشوائية التي يرغبها قلبك.",
      href: "javascript:void(0)",
    },
  ];

  return (
    <section className="py-14">
      <div className="max-w-screen-xl mx-auto px-4 md:px-8">
        <div className="space-y-5 sm:text-center sm:max-w-md sm:mx-auto">
          <h3 className="text-3xl font-extrabold sm:text-4xl">
            كيف يمكن أن نساعدك؟
          </h3>
          <p className="text-muted-foreground">
            كل ما تريد معرفته عن المنتج. لا يمكنك العثور على الإجابة التي تبحث
            عنها؟ لا تتردد في{" "}
            <Link
              className="font-semibold whitespace-nowrap text-link hover:underline"
              href="/contact"
            >
              الاتصال بنا
            </Link>
            .
          </p>
        </div>
        <div className="mt-12">
          <ul className="space-y-8 gap-12 grid-cols-2 sm:grid sm:space-y-0 lg:grid-cols-3">
            {faqsList.map((item, idx) => (
              <li key={idx} className="space-y-3">
                <summary className="flex items-center justify-between font-semibold">
                  {item.q}
                </summary>
                <p
                  dangerouslySetInnerHTML={{ __html: item.a }}
                  className="leading-relaxed text-muted-foreground"
                ></p>
                <Link
                  href={item.href}
                  className="flex items-center gap-x-1 font-medium text-link hover:underline"
                >
                  اقرأ أكثر
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    className="w-5 h-5"
                  >
                    <path
                      fillRule="evenodd"
                      d="M15 10a.75.75 0 01-.75.75H7.612l2.158 1.96a.75.75 0 11-1.04 1.08l-3.5-3.25a.75.75 0 010-1.08l3.5-3.25a.75.75 0 111.04 1.08L7.612 9.25h6.638A.75.75 0 0115 10z"
                      clipRule="evenodd"
                    />
                  </svg>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default FAQ;
