// Read and sort the collections once, the same way everywhere.
import { getCollection, getEntry } from 'astro:content';

export async function getProfile() {
  return (await getEntry('profile', 'me'))!.data;
}

/** Projects, newest first. Drafts only show in `npm run dev`. */
export async function getProjects() {
  const all = await getCollection('projects', (p) => import.meta.env.DEV || !p.data.draft);
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function getFeatured() {
  return (await getProjects()).filter((p) => p.data.featured).sort((a, b) => a.data.order - b.data.order);
}

/** Every project in home-page order: `order` first, then newest first (getProjects is already newest first). */
export async function getProjectsByOrder() {
  return (await getProjects()).sort((a, b) => a.data.order - b.data.order);
}

export async function getNews() {
  return (await getCollection('news')).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function getExperience() {
  return (await getCollection('experience')).sort((a, b) => {
    const ea = a.data.end?.valueOf() ?? Infinity, eb = b.data.end?.valueOf() ?? Infinity;
    return eb - ea || b.data.start.valueOf() - a.data.start.valueOf();
  });
}

export async function getEducation() {
  return (await getCollection('education')).sort((a, b) => b.data.start.valueOf() - a.data.start.valueOf());
}

export async function getAwards() {
  return (await getCollection('awards')).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function getPublications() {
  return (await getCollection('publications')).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function getPassions() {
  return (await getCollection('passions')).sort((a, b) => a.data.order - b.data.order);
}
