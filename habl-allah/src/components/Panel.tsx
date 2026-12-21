import type { Surah, View } from "../lib/types";
import { FiqhPanel } from "./FiqhPanel";
import { HadithPanel, KitabPanel, NarratorPanel, TaqribPanel } from "./HadithPanels";
import { AyahPanel, SurahPanel } from "./QuranPanels";
import { SearchPanel } from "./SearchPanel";

export function Panel({ view, surahs }: { view: View; surahs: Surah[] }) {
  switch (view.kind) {
    case "home": return null;
    case "surah": return <SurahPanel s={view.s} surahs={surahs} />;
    case "ayah": return <AyahPanel s={view.s} a={view.a} surahs={surahs} />;
    case "hadith": return <HadithPanel id={view.id} surahs={surahs} />;
    case "kitab": return <KitabPanel book={view.book} k={view.k} />;
    case "narrator": return <NarratorPanel nkey={view.key} label={view.label} />;
    case "taqrib": return <TaqribPanel n={view.n} />;
    case "fiqh": return <FiqhPanel topic={view.topic} surahs={surahs} />;
    case "search": return <SearchPanel q={view.q} surahs={surahs} />;
  }
}
