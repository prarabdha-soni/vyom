import { hero, homeMeta } from '@/content/home';
import { renderShareImage, shareImageSize } from '@/lib/og';

export const alt = homeMeta.title;
export const size = shareImageSize;
export const contentType = 'image/png';
export const dynamic = 'force-static';

/** The home share image: the hero headline and subline. */
export default function OpenGraphImage() {
  return renderShareImage({ ...hero.headline, subline: hero.subline });
}
