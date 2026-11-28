import type { SanityImageSource } from '@sanity/image-url';

export type Experience = {
  _id: string;
  titleEn: string;
  titleEs: string;
  subtitleEn: string;
  subtitleEs: string;
  image: SanityImageSource;
  link: string;
  order?: number;
};
