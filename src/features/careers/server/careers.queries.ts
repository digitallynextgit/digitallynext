import 'server-only';

import { loadCareers } from '@/data/careers.server';
import {
  buildCareerRoleEntries,
  getCareerGroupHref,
  getCareerModeHref,
  getCareerRoleHref,
  isCollapsedGroup,
  type CareersMode,
} from '@/data/careersDepartments';
import type { OpenRoleGroup, OpenRolesByMode } from '../types';

const MODES: CareersMode[] = ['full-time', 'internship'];

/**
 * The open roles for both modes, grouped as DN's HR system groups them. `loadCareers` never
 * throws: if the HR system is down it serves the saved snapshot, so the page always renders.
 */
export async function getOpenRoles(): Promise<OpenRolesByMode[]> {
  const loaded = await Promise.all(MODES.map((mode) => loadCareers(mode)));

  return MODES.map((mode, i) => {
    const groups = loaded[i]?.groups ?? [];
    const entries = buildCareerRoleEntries(groups, mode);
    const byGroup: OpenRoleGroup[] = groups
      .map((group) => ({
        id: group.id,
        title: group.title,
        code: group.code,
        href: getCareerGroupHref(group, mode),
        roles: entries
          .filter((entry) => entry.group.id === group.id)
          .map((entry) => ({
            id: `${entry.department.id}/${entry.role.id}`,
            title: entry.role.title,
            department: isCollapsedGroup(group) ? null : entry.department.title,
            href: getCareerRoleHref(entry),
          })),
      }))
      .filter((group) => group.roles.length > 0);

    return { mode, href: getCareerModeHref(mode), groups: byGroup, count: entries.length };
  });
}
