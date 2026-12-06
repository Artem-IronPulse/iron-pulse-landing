import type { Metadata } from "next";
import { offerDocument } from "@/lib/public-offer";

export const metadata: Metadata = {
  title: "Публичный договор-оферта | Железный Пульс",
  description:
    "Публичный договор-оферта на оказание физкультурно-оздоровительных услуг. ИП Ходжоян Артём Саркисович, УНП 791392856.",
  robots: { index: false, follow: false },
  openGraph: {
    title: "Публичный договор-оферта",
    description:
      "Публичный договор-оферта на оказание физкультурно-оздоровительных услуг. ИП Ходжоян Артём Саркисович.",
    locale: "ru_BY",
    type: "website",
  },
};

type OfferListItem = {
  text: string;
  lines?: string[];
};

type OfferBlock =
  | { type: "p"; text: string }
  | { type: "ul"; items: OfferListItem[] }
  | { type: "lines"; lines: string[] };

const documentBody = offerDocument as {
  title: string;
  intro: string;
  sections: { title: string; blocks: OfferBlock[] }[];
};

const bodyText = "text-[15px] leading-7 text-zinc-300 sm:text-base sm:leading-8";

export default function ClubOfferPage() {
  return (
    <main className="flex-1">
      <article className="mx-auto w-full max-w-3xl px-5 pt-6 pb-[max(3rem,env(safe-area-inset-bottom))] sm:px-6 sm:pt-10 sm:pb-20">
        <a
          href="/club"
          className="inline-flex min-h-11 items-center text-sm font-semibold text-zinc-300 transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-[#070708]"
        >
          ← Вернуться к описанию клуба
        </a>

        <h1 className="mt-6 text-balance font-heading text-2xl leading-snug tracking-tight text-white sm:text-3xl">
          {documentBody.title}
        </h1>
        <p className={`mt-8 ${bodyText}`}>{documentBody.intro}</p>

        <div className="mt-12 space-y-12">
          {documentBody.sections.map((section) => (
            <section key={section.title} className="space-y-5">
              <h2 className="font-heading text-lg leading-snug tracking-tight text-white sm:text-xl">
                {section.title}
              </h2>
              {section.blocks.map((block, index) => (
                <OfferBlockView key={`${section.title}-${index}`} block={block} />
              ))}
            </section>
          ))}
        </div>
      </article>
    </main>
  );
}

function OfferBlockView({ block }: { block: OfferBlock }) {
  if (block.type === "p") {
    return <p className={bodyText}>{block.text}</p>;
  }

  if (block.type === "ul") {
    return (
      <ul className={`list-disc space-y-2.5 pl-5 marker:text-accent ${bodyText}`}>
        {block.items.map((item) => (
          <li key={item.text} className="pl-1">
            {item.text}
            {item.lines ? (
              <ul className="mt-2.5 list-disc space-y-2 pl-5 marker:text-zinc-500">
                {item.lines.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            ) : null}
          </li>
        ))}
      </ul>
    );
  }

  return (
    <div className={`space-y-1.5 break-words ${bodyText}`}>
      {block.lines.map((line) => (
        <RequisiteLine key={line} line={line} />
      ))}
    </div>
  );
}

function RequisiteLine({ line }: { line: string }) {
  if (line === "Телефон: +375295114184") {
    return (
      <p>
        Телефон:{" "}
        <a href="tel:+375295114184" className="text-zinc-100 hover:text-accent">
          +375295114184
        </a>
      </p>
    );
  }

  if (line === "E-mail: mc_orion@mail.ru") {
    return (
      <p>
        E-mail:{" "}
        <a href="mailto:mc_orion@mail.ru" className="break-all text-zinc-100 hover:text-accent">
          mc_orion@mail.ru
        </a>
      </p>
    );
  }

  return <p>{line}</p>;
}
