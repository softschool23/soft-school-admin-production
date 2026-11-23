/**
 * Central map of every client-side navigation route.
 *
 * Use these instead of bare string literals so a rename is a one-line change
 * and TypeScript catches dead/broken links at compile time.
 *
 * @example
 *   <Link href={Routes.DASHBOARD} />
 *   router.push(Routes.schoolDetail(id))
 */
export const Routes = {
  // ── Auth ────────────────────────────────────────────────────────────────────
  LOGIN: "/login",

  // ── Main app ────────────────────────────────────────────────────────────────
  DASHBOARD: "/dashboard",
  SCHOOLS: "/schools",
  USERS: "/users",

  // ── Dynamic ─────────────────────────────────────────────────────────────────
  schoolDetail: (id: string) => `/schools/${id}`,
} as const;
