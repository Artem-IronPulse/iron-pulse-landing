const TELEGRAM_CLUB_URL = "https://t.me/+0svO0TCFQUs4NGEy";

import type { Metadata } from "next";
import { ClubLeadLink } from "./club-lead-link";

export const metadata: Metadata = {
  title: "Закрытый фитнес-клуб по подписке — 49 BYN | Железный Пульс",
  description:
    "Системные тренировки в зале и понятное питание из обычных белорусских продуктов. Закрытый клуб по подписке — 49 BYN в месяц.",
  robots: { index: false, follow: false },
  openGraph: {
    title: "Закрытый фитнес-клуб по подписке — 49 BYN / месяц",
    description:
      "Системные тренировки в зале и понятное питание из обычных белорусских продуктов от тренера с 17-летним стажем.",
    locale: "ru_BY",
    type: "website",
  },
};

const WEEKLY = [
  {
    title: "Понедельник — План тренировок",
    text: "Готовые программы на неделю (отдельно мужской и женский варианты) + понятные замены упражнений для любого зала.",
  },
  {
    title: "Среда — Конструктор рациона РБ",
    text: "Простое меню на день из привычных продуктов наших магазинов под 3 калорийности (1500 / 1900 / 2300 ккал) + таблица взаимозамен.",
  },
  {
    title: "Пятница — Биомеханика и дисциплина",
    text: "Разбор одной критической ошибки в технике ради здоровья спины и коленей + еженедельный чек-ин опрос.",
  },
];

const FITS = [
  "вы условно здоровы (без острых травм и грыж);",
  "устали хаотично ходить по залу;",
  "хотите понятный план питания и тренировок для самостоятельной работы по цене одного похода в магазин.",
];

const DOES_NOT_FIT = [
  "вам нужна реабилитация после травм или работа с острыми болями и грыжами;",
  "нужен индивидуальный разбор видео вашей техники упражнений;",
  "требуется ежедневный личный контроль тренера в мессенджере (для этого существуют форматы индивидуального ведения).",
];

const STEPS = [
  "Переходите в бесплатный канал предзаписи и сразу забираете PDF-гайд «Бюджетная белковая корзина РБ + 3 теста подвижности суставов».",
  "Отмечаетесь в опросе готовности (стартуем, как только соберется группа от 15 человек).",
  "В день старта открывается окно оплаты на 48 часов (49 BYN за 30 дней) и вы получаете доступ в закрытый клуб.",
];

const BENEFITS = [
  "3 системных поста в неделю",
  "Старт с готовой базой материалов",
  "Отмена в любой момент (без скрытых автосписаний)",
];

const ctaClass =
  "inline-flex min-h-12 w-full items-center justify-center rounded-full border-t border-white/55 bg-gradient-to-b from-[#e9fff2] to-accent px-5 py-3.5 text-center text-sm font-semibold leading-snug text-balance text-black shadow-[inset_0_1px_0_rgba(255,255,255,0.75),0_10px_24px_-12px_rgba(61,255,138,0.7)] transition duration-300 motion-safe:hover:-translate-y-0.5 hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-[#070708] sm:w-auto sm:min-w-[18rem] sm:px-8";

export default function ClubPage() {
  return (
    <>
      <main className="flex-1">
        <section className="relative overflow-hidden">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="absolute -top-32 left-1/2 h-[420px] w-[min(100%,720px)] -translate-x-1/2 rounded-full bg-accent/15 blur-3xl" />
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.045)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_72%)]" />
          </div>

          <div className="relative mx-auto w-full max-w-6xl px-5 pt-10 pb-14 sm:px-6 sm:pt-16 sm:pb-20 lg:px-8">
            <p className="w-fit max-w-full rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
              Доступный спорт для каждого
            </p>
            <h1 className="mt-5 max-w-4xl text-balance font-heading text-[1.7rem] leading-[1.15] tracking-tight text-white min-[380px]:text-[1.9rem] sm:text-5xl sm:leading-[1.08]">
              Закрытый фитнес-клуб по подписке — 49 BYN / месяц
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
              Системные тренировки в зале и понятное питание из обычных белорусских
              продуктов от тренера с 17-летним стажем. Без дорогих марафонов, воды и
              вреда для суставов.
            </p>
            <div className="mt-8 max-w-xl">
              <ClubLeadLink href={TELEGRAM_CLUB_URL} className={ctaClass}>
                Перейти в канал предзаписи и забрать бесплатный гайд
              </ClubLeadLink>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-zinc-500">
                Оплата не требуется заранее — сначала посмотрите формат внутри.
              </p>
            </div>
          </div>
        </section>

        <section className="border-t border-white/10">
          <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-6 sm:py-20 lg:px-8">
            <h2 className="max-w-2xl text-balance font-heading text-2xl leading-tight tracking-tight text-white sm:text-4xl">
              Что вы получаете внутри каждую неделю
            </h2>
            <ul className="mt-8 grid gap-4 lg:grid-cols-3">
              {WEEKLY.map((item) => (
                <li
                  key={item.title}
                  className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl sm:p-7"
                >
                  <h3 className="font-heading text-lg leading-snug tracking-tight text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-[15px]">
                    {item.text}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="border-t border-white/10">
          <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-6 sm:py-20 lg:px-8">
            <h2 className="max-w-2xl text-balance font-heading text-2xl leading-tight tracking-tight text-white sm:text-4xl">
              Честный фильтр: кому подходит, а кому нет
            </h2>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <div className="h-full rounded-3xl border border-accent/35 bg-accent/[0.07] p-5 sm:p-7">
                <h3 className="font-heading text-lg tracking-tight text-accent">
                  Подойдет, если:
                </h3>
                <ul className="mt-4 space-y-3">
                  {FITS.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-relaxed text-zinc-200">
                      <span
                        aria-hidden="true"
                        className="mt-2 size-1.5 shrink-0 rounded-full bg-accent"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="h-full rounded-3xl border border-white/10 bg-black/30 p-5 sm:p-7">
                <h3 className="font-heading text-lg tracking-tight text-zinc-200">
                  НЕ подойдет, если:
                </h3>
                <ul className="mt-4 space-y-3">
                  {DOES_NOT_FIT.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-relaxed text-zinc-400">
                      <span
                        aria-hidden="true"
                        className="mt-2 size-1.5 shrink-0 rounded-full bg-zinc-500"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-white/10">
          <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-6 sm:py-20 lg:px-8">
            <h2 className="max-w-2xl text-balance font-heading text-2xl leading-tight tracking-tight text-white sm:text-4xl">
              Как проходит запуск первого потока
            </h2>
            <ol className="mt-8 grid gap-4 md:grid-cols-3">
              {STEPS.map((step, index) => (
                <li
                  key={step}
                  className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 sm:p-7"
                >
                  <p className="font-heading text-sm tracking-tight text-accent">
                    Шаг {index + 1}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-[15px]">
                    {step}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="border-t border-white/10">
          <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-6 sm:py-20 lg:px-8">
            <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#101114] px-5 py-10 text-center shadow-[0_8px_32px_0_rgba(0,0,0,0.6)] sm:px-10 sm:py-14">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 left-1/2 h-56 w-[min(100%,28rem)] -translate-x-1/2 rounded-full bg-accent/20 blur-3xl"
              />
              <div className="relative">
                <p className="font-heading text-[2.6rem] leading-none tracking-tight text-white min-[380px]:text-6xl sm:text-7xl">
                  49 <span className="text-accent">BYN</span>
                </p>
                <p className="mt-3 font-heading text-xl tracking-tight text-zinc-300 sm:text-2xl">
                  / 30 дней
                </p>
                <ul className="mx-auto mt-8 max-w-md space-y-3 text-left">
                  {BENEFITS.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-relaxed text-zinc-300">
                      <CheckIcon />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mx-auto mt-8 max-w-md">
                  <ClubLeadLink href={TELEGRAM_CLUB_URL} className={`${ctaClass} sm:w-full`}>
                    Зайти в предзапись в Telegram
                  </ClubLeadLink>
                  <p className="mt-4 text-sm leading-relaxed text-zinc-500">
                    Оплачивая доступ, вы соглашаетесь с условиями{" "}
                    <a
                      href="/club/offer"
                      className="whitespace-nowrap underline decoration-white/20 underline-offset-4 transition-colors hover:text-accent"
                    >
                      Публичной оферты
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10">
        <div className="mx-auto w-full max-w-6xl px-5 pt-8 pb-[max(2rem,env(safe-area-inset-bottom))] sm:px-6 lg:px-8">
          <p className="max-w-xl text-sm leading-relaxed text-zinc-500">
            ИП Ходжоян Артём Саркисович, УНП 791392856, e-mail{" "}
            <a
              href="mailto:mc_orion@mail.ru"
              className="break-all text-zinc-300 transition-colors hover:text-accent"
            >
              mc_orion@mail.ru
            </a>
            ,{" "}
            <span className="whitespace-nowrap">
              тел.{" "}
              <a
                href="tel:+375295114184"
                className="text-zinc-300 transition-colors hover:text-accent"
              >
                +375 (29) 511-41-84
              </a>
            </span>
            .
          </p>
          <a
            href="/club/offer"
            className="mt-4 inline-flex min-h-11 items-center text-sm text-zinc-400 underline decoration-white/15 underline-offset-4 transition-colors hover:text-accent"
          >
            Публичный договор-оферта
          </a>
        </div>
      </footer>
    </>
  );
}

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      className="mt-0.5 size-4 shrink-0 text-accent"
      aria-hidden="true"
      fill="none"
    >
      <path
        d="M3.2 8.4 6.3 11.4 12.8 4.6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
