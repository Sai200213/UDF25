import { Vacancy, Site, FormSection } from '../../types';

const POST_OF_APPLY_FIELD_ID = 'db307195-cf54-4a6e-9056-f3974b050c4d';

/**
 * Resolves a vacancy's role/designation against the target site's allowed designations
 * and Form Builder's "Post of Apply" options so /join prefill matches dropdown options (UDF-AUD-304).
 */
export const resolveVacancyApplyRole = (
  vacancy: Vacancy,
  sites: Site[],
  formSections: FormSection[]
): string => {
  const rawRole = String((vacancy as any).designation || vacancy.title || '').trim();
  if (!rawRole) return '';

  const site = (sites || []).find(
    s =>
      s &&
      (s.id === vacancy.siteId ||
        (vacancy.siteName && s.name?.trim().toLowerCase() === vacancy.siteName.trim().toLowerCase()))
  );

  const postField = (formSections || [])
    .flatMap(s => s?.fields || [])
    .find(
      f =>
        f &&
        (f.id === POST_OF_APPLY_FIELD_ID ||
          f.label?.trim().toLowerCase() === 'post of apply' ||
          f.label?.trim().toLowerCase() === 'designation')
    );

  const candidateOptions: string[] = [];
  if (site?.allowedDesignations && site.allowedDesignations.length > 0) {
    candidateOptions.push(...site.allowedDesignations);
  }
  if (postField?.optionsMap && site) {
    const mapped = postField.optionsMap[site.name] || postField.optionsMap[site.id] || [];
    if (Array.isArray(mapped)) candidateOptions.push(...mapped);
  }
  if (postField?.options && postField.options.length > 0) {
    candidateOptions.push(...postField.options);
  }

  const uniqueOptions = Array.from(new Set(candidateOptions.map(o => String(o || '').trim()).filter(Boolean)));
  if (uniqueOptions.length === 0) {
    return rawRole;
  }

  const lowerRaw = rawRole.toLowerCase();
  const exactMatch = uniqueOptions.find(opt => opt.toLowerCase() === lowerRaw);
  if (exactMatch) return exactMatch;

  const partialMatch = uniqueOptions.find(
    opt => lowerRaw.includes(opt.toLowerCase()) || opt.toLowerCase().includes(lowerRaw)
  );
  return partialMatch || '';
};

export const buildVacancyApplyUrl = (
  vacancy: Vacancy,
  sites: Site[],
  formSections: FormSection[]
): string => {
  const matchedRole = resolveVacancyApplyRole(vacancy, sites, formSections);
  const params = new URLSearchParams();
  if (vacancy.siteId) params.set('siteId', vacancy.siteId);
  if (matchedRole) params.set('role', matchedRole);
  return `/join?${params.toString()}`;
};
