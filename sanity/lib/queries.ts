import { defineQuery } from 'next-sanity';

export const experiencesQuery = defineQuery(
  `*[_type == "experience"] | order(order asc)`,
);
