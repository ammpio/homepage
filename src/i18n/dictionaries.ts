// All exact-match Spanish/Portuguese dictionaries, in priority order (first wins).
// Loaded lazily by loadDictionaries() in ./translate — never import this module statically from app code.
import { runtimeTranslations } from "./runtime-translations";
import { docsTranslations } from "./docs-translations";
import { loadSheddingTranslations } from "./loadshedding-translations";
import { blogBatch4Translations } from "./blog-batch4-translations";
import { epcTranslations } from "./epc-translations";
import { compareOmEpcTranslations } from "./compare-om-epc-translations";
import { productRuntimeTranslations } from "./product-runtime-translations";
import { localizedGapTranslations } from "./localized-gap-translations";
import { howToTranslations } from "./howto-translations";
import { batch5Translations } from "./batch5-translations";
import { batch6Translations } from "./batch6-translations";
import { blogPodcastTranslations } from "./blog-podcast-translations";
import { blogSinglePlayerTranslations } from "./blog-single-player-translations";
import { batch7Translations } from "./batch7-translations";
import { batch8Translations } from "./batch8-translations";
import { batch9Translations } from "./batch9-translations";
import { batch10Translations } from "./batch10-translations";
import { batch11Translations } from "./batch11-translations";
import { batch12Translations } from "./batch12-translations";
import { batch13Translations } from "./batch13-translations";
import { batch15Translations } from "./batch15-translations";
import { batch14Translations } from "./batch14-translations";
import { batch16Translations } from "./batch16-translations";
import { batch17Translations } from "./batch17-translations";
import { batch18Translations } from "./batch18-translations";
import { batch19Translations } from "./batch19-translations";
import { batch20Translations } from "./batch20-translations";

export const sources = [
  batch20Translations,
  batch19Translations,
  batch18Translations,
  batch17Translations,
  batch16Translations,
  batch14Translations,
  docsTranslations,
  epcTranslations,
  compareOmEpcTranslations,
  loadSheddingTranslations,
  blogBatch4Translations,
  productRuntimeTranslations,
  runtimeTranslations,
  localizedGapTranslations,
  howToTranslations,
  batch5Translations,
  batch6Translations,
  blogPodcastTranslations,
  blogSinglePlayerTranslations,
  batch7Translations,
  batch8Translations,
  batch9Translations,
  batch10Translations,
  batch11Translations,
  batch12Translations,
  batch13Translations,
  batch15Translations,
];
