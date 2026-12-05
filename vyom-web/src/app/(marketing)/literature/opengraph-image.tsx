import { literatureMeta, literaturePage } from '@/content/literature';
import { renderShareImage, shareImageSize } from '@/lib/og';

export const alt = literatureMeta.title;
export const size = shareImageSize;
export const contentType = 'image/png';
export const dynamic = 'force-static';

/** The /literature share image: the page headline and lead. */
export default function OpenGraphImage() {
  return renderShareImage({ before: literaturePage.hero.heading, subline: literatureMeta.description });
}
