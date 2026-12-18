import type { CareersMode } from '@/data/careersDepartments';

/** One open role as the careers page lists it, linking to its live role page. */
export type OpenRole = {
  id: string;
  title: string;
  /** The department, when the group has more than one. */
  department: string | null;
  href: string;
};

/** A group of open roles (a department group from DN's HR system). */
export type OpenRoleGroup = {
  id: string;
  title: string;
  code: string;
  href: string;
  roles: OpenRole[];
};

export type OpenRolesByMode = { mode: CareersMode; href: string; groups: OpenRoleGroup[]; count: number };
