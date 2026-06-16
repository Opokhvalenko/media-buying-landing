import { Container } from "@/components/ui/Container";
import type { LegalSection } from "@/types/content";

interface LegalContentProps {
  sections: LegalSection[];
}

/** Рендер юридичного тексту (Умови / Конфіденційність). */
export function LegalContent({ sections }: LegalContentProps) {
  return (
    <section className="py-20">
      <Container>
        <div className="mx-auto max-w-[780px]">
          {sections.map((section, i) => {
            // Перша секція без заголовка — вступний блок із золотою рискою.
            if (i === 0 && !section.heading) {
              return (
                <div
                  key="intro"
                  className="mb-11 rounded-lg border-l-[3px] border-gold bg-bg-card px-4 py-3 text-[0.83rem] leading-[1.7] text-t3"
                >
                  {section.paragraphs?.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              );
            }

            return (
              <div key={section.heading}>
                <h2 className="mb-4 mt-11 pt-1 font-head text-[1.35rem] font-bold text-t1 first:mt-0">
                  {section.heading}
                </h2>
                {section.paragraphs?.map((p) => (
                  <p key={p} className="mb-4 text-[0.94rem] leading-[1.82] text-t2">
                    {p}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="mb-[18px] ml-[22px] list-disc">
                    {section.bullets.map((b) => (
                      <li key={b} className="mb-2 text-[0.94rem] leading-[1.78] text-t2">
                        {b}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
