import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SiteTopBar } from "@/components/site-top-bar";
import { TelegramFab } from "@/components/telegram-fab";
import { offerDocument } from "@/lib/public-offer";

export const metadata: Metadata = {
  title: "Договор публичной оферты | Железный Пульс",
  description:
    "Публичный договор-оферта на оказание физкультурно-оздоровительных услуг. ИП Ходжоян Артём Саркисович, УНП 791392856.",
};

type OfferListItem = {
  text: string;
  lines?: string[];
};

type OfferBlock =
  | { type: "p"; text: string }
  | { type: "ul"; items: OfferListItem[] }
  | { type: "lines"; lines: string[] };

const document = offerDocument as {
  title: string;
  intro: string;
  sections: { title: string; blocks: OfferBlock[] }[];
};

const bodyText = "text-sm leading-relaxed text-zinc-300 sm:text-base";

export default function OfferPage() {
  return (
    <>
      <SiteTopBar />
      <SiteHeader />
      <main className="flex-1">
        <article className="mx-auto w-full max-w-3xl px-5 py-16 sm:px-6 sm:py-20">
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
            Документы
          </p>
          <h1 className="mt-3 font-heading text-2xl leading-tight tracking-tight text-white sm:text-3xl">
            {document.title}
          </h1>
          <p className="mt-4 text-sm text-zinc-500">
            <a
              href="/offer.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-300 underline decoration-white/15 underline-offset-4 transition-colors hover:text-emerald-400"
            >
              Скачать PDF
            </a>
          </p>
          <p className={`mt-8 ${bodyText}`}>{document.intro}</p>

          <div className="mt-10 space-y-10">
            {document.sections.map((section) => (
              <section key={section.title} className="space-y-4">
                <h2 className="font-heading text-lg tracking-tight text-white sm:text-xl">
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
      <SiteFooter />
      <TelegramFab />
    </>
  );
}

function OfferBlockView({ block }: { block: OfferBlock }) {
  if (block.type === "p") {
    return <p className={bodyText}>{block.text}</p>;
  }

  if (block.type === "ul") {
    return (
      <ul className={`list-disc space-y-2 pl-5 marker:text-emerald-400 ${bodyText}`}>
        {block.items.map((item) => (
          <li key={item.text} className="pl-1">
            {item.text}
            {item.lines ? (
              <ul className="mt-2 list-disc space-y-1.5 pl-5 marker:text-zinc-500">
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
        <a href="tel:+375295114184" className="text-zinc-100 hover:text-emerald-400">
          +375295114184
        </a>
      </p>
    );
  }

  if (line === "E-mail: mc_orion@mail.ru") {
    return (
      <p>
        E-mail:{" "}
        <a href="mailto:mc_orion@mail.ru" className="text-zinc-100 hover:text-emerald-400">
          mc_orion@mail.ru
        </a>
      </p>
    );
  }

  return <p>{line}</p>;
}
