import { useMemo } from "react";
import { useLocation } from "react-router-dom";
import type { LangCode } from "../i18n/core";

/** Christmas skin stays up through Dec 25, 2026 in US Pacific time, then the original site returns. */
const SEASON_START = Date.parse("2026-11-01T07:00:00Z");
const SEASON_END = Date.parse("2026-12-26T08:00:00Z");

export type ChristmasCopy = {
  ribbon: string;
  intro: string;
  points: [string, string, string];
  heroAlt: string;
};

const copy: Record<LangCode, ChristmasCopy> = {
  en: {
    ribbon: "Holiday gifts, ready to play",
    intro:
      "KIDAMI die-cast cars and magnetic board games are made with premium zinc-alloy and child-safe materials—built for endless play, and the memories that go with it.",
    points: ["Premium zinc-alloy", "Child-safe & durable", "Made for everyday play"],
    heroAlt: "KIDAMI toy cars and a magnetic board game on a table, framed by a holiday garland",
  },
  es: {
    ribbon: "Regalos de fiesta, listos para jugar",
    intro:
      "Los coches de fundición y los juegos de mesa magnéticos de KIDAMI están hechos con aleación de zinc premium y materiales seguros para niños: pensados para jugar sin parar, y para los recuerdos que vienen con ellos.",
    points: ["Aleación de zinc premium", "Seguro y resistente", "Hecho para jugar cada día"],
    heroAlt: "Coches y un juego de mesa magnético KIDAMI sobre una mesa, con una guirnalda navideña",
  },
  pt: {
    ribbon: "Presentes de festa, prontos para brincar",
    intro:
      "Os carros die-cast e os jogos de tabuleiro magnéticos da KIDAMI são feitos com liga de zinco premium e materiais seguros para crianças — feitos para brincar sem parar e para as memórias que ficam.",
    points: ["Liga de zinco premium", "Seguro e resistente", "Feito para brincar todo dia"],
    heroAlt: "Carrinhos e um jogo de tabuleiro magnético KIDAMI numa mesa, com uma guirlanda de Natal",
  },
  fr: {
    ribbon: "Cadeaux de fêtes, prêts à jouer",
    intro:
      "Les voitures moulées et les jeux de société magnétiques KIDAMI sont fabriqués en alliage de zinc premium et en matériaux sûrs pour les enfants — conçus pour jouer sans fin, et pour les souvenirs qui vont avec.",
    points: ["Alliage de zinc premium", "Sûr et durable", "Fait pour jouer chaque jour"],
    heroAlt: "Voitures et jeu de société magnétique KIDAMI sur une table, encadrés d’une guirlande de fêtes",
  },
  ar: {
    ribbon: "هدايا الأعياد، جاهزة للعب",
    intro:
      "سيارات KIDAMI المصبوبة وألعاب الطاولة المغناطيسية مصنوعة من سبيكة زنك فاخرة ومواد آمنة للأطفال — للعب بلا نهاية، وللذكريات التي تبقى معه.",
    points: ["سبيكة زنك فاخرة", "آمن ومتين", "للعب كل يوم"],
    heroAlt: "سيارات ألعاب ولوحة مغناطيسية من KIDAMI على طاولة، بإطار من زينة الأعياد",
  },
  de: {
    ribbon: "Festtagsgeschenke, sofort spielbereit",
    intro:
      "KIDAMI-Druckgussautos und Magnet-Brettspiele entstehen aus Premium-Zinklegierung und kindersicheren Materialien — gemacht für endloses Spielen und die Erinnerungen, die dabei entstehen.",
    points: ["Premium-Zinklegierung", "Kindersicher und robust", "Fürs tägliche Spielen"],
    heroAlt: "KIDAMI-Spielzeugautos und ein magnetisches Brettspiel auf einem Tisch, mit festlicher Girlande",
  },
  ja: {
    ribbon: "ホリデーギフト、すぐ遊べます",
    intro:
      "KIDAMIのダイキャストカーとマグネットボードゲームは、プレミアムな亜鉛合金と子どもに安全な素材で作られています。いつまでも遊べて、その思い出も一緒に残るように。",
    points: ["プレミアム亜鉛合金", "子どもに安全で丈夫", "毎日の遊びに"],
    heroAlt: "テーブルの上のKIDAMIのミニカーとマグネットボードゲーム。ホリデーのガーランド付き",
  },
  ru: {
    ribbon: "Праздничные подарки — и сразу играть",
    intro:
      "Литые машинки и магнитные настольные игры KIDAMI сделаны из премиального цинкового сплава и безопасных для детей материалов — для бесконечной игры и воспоминаний, которые с ней остаются.",
    points: ["Премиальный цинковый сплав", "Безопасно и прочно", "Для игры каждый день"],
    heroAlt: "Машинки и магнитная настольная игра KIDAMI на столе, в праздничной гирлянде",
  },
  it: {
    ribbon: "Regali delle feste, pronti per giocare",
    intro:
      "Le macchinine pressofuse e i giochi da tavolo magnetici KIDAMI sono in lega di zinco premium e materiali sicuri per i bambini: fatti per giocare senza fine, e per i ricordi che restano.",
    points: ["Lega di zinco premium", "Sicuro e resistente", "Fatto per giocare ogni giorno"],
    heroAlt: "Macchinine e gioco da tavolo magnetico KIDAMI su un tavolo, con una ghirlanda delle feste",
  },
  ko: {
    ribbon: "홀리데이 선물, 바로 가지고 놀 수 있어요",
    intro:
      "KIDAMI 다이캐스트 카와 자석 보드게임은 프리미엄 아연 합금과 아이에게 안전한 소재로 만듭니다. 끝없이 가지고 놀고, 그 추억까지 남도록.",
    points: ["프리미엄 아연 합금", "안전하고 튼튼하게", "매일의 놀이를 위해"],
    heroAlt: "테이블 위 KIDAMI 미니카와 자석 보드게임, 홀리데이 가랜드가 둘러싼 장면",
  },
};

export function christmasCopy(lang: LangCode): ChristmasCopy {
  return copy[lang] ?? copy.en;
}

export function christmasSeasonActive(now = Date.now(), search = ""): boolean {
  const q = new URLSearchParams(search).get("season");
  if (q === "original" || q === "off") return false;
  if (q === "christmas") return true;
  return now >= SEASON_START && now < SEASON_END;
}

export function useChristmasSeason(): boolean {
  const { search } = useLocation();
  return useMemo(() => christmasSeasonActive(Date.now(), search), [search]);
}
