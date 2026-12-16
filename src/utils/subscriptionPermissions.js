import { MODULES, PAGES } from 'src/utils/modulePermissions'

export const SUBSCRIPTION_PLANS = {
  BASIC: 'basic',
  PREMIUM: 'premium',
}

/**
 * Rules for BASIC plan:
 * - null => whole module allowed
 * - Set  => only listed pages allowed
 * - For modules needing "all except X", use the EXCLUDED set below.
 * - Modules not listed here are NOT allowed.
 */
export const BASIC_ALLOWED = {
  [MODULES.DASHBOARD]: null,
  [MODULES.MASTERS]: null,
  [MODULES.QUOTATION]: null,
  [MODULES.SALES]: null,
  [MODULES.ACCESSORIES_BILLING]: null,
  [MODULES.PURCHASE]: new Set([
    PAGES.PURCHASE.INWARD_STOCK,
    PAGES.PURCHASE.STOCK_TRANSFER,
    PAGES.PURCHASE.STOCK_VERIFICATION,
    PAGES.PURCHASE.UPLOAD_CHALLAN,
  ]),
  [MODULES.ACCOUNT]: new Set([
    PAGES.ACCOUNT.DASHBOARD,
    PAGES.ACCOUNT.RECEIPTS,
    PAGES.ACCOUNT.LEDGERS,
  ]),
  [MODULES.INSURANCE]: new Set([
    PAGES.INSURANCE.DASHBOARD,
    PAGES.INSURANCE.INSURANCE_DETAILS,
  ]),
  // RTO: everything EXCEPT RTO_PAPER ("RTO Punching" uses RTO_PAPER page key)
  [MODULES.RTO]: null,
  // User Management: Roles + User groups only
  [MODULES.USER_MANAGEMENT]: new Set([
    PAGES.ROLES.CREATE_ROLE,
    PAGES.ROLES.ALL_ROLE,
    PAGES.USER.ADD_USER,
    PAGES.USER.USER_LIST,
  ]),
}

/**
 * Pages explicitly EXCLUDED from BASIC even if their module is fully allowed.
 * Currently: RTO Punching (RTO_PAPER) is excluded from RTO.
 */
export const BASIC_EXCLUDED = {
  [MODULES.RTO]: new Set([PAGES.RTO.RTO_PAPER]),
}

/**
 * Real /auth/me shape:
 *   data.plan.plan.code  → "BASIC" | "PREMIUM" | ...
 * Fallback: nothing returned => BASIC
 */
export const getSubscriptionPlan = (meData) => {
  const code = meData?.plan?.plan?.code
  if (!code) return SUBSCRIPTION_PLANS.BASIC
  return code.toLowerCase()
}

export const isPageAllowedBySubscription = (plan, moduleKey, pageKey) => {
  if (plan !== SUBSCRIPTION_PLANS.BASIC) return true

  // Check explicit exclusions first
  const excluded = BASIC_EXCLUDED[moduleKey]
  if (excluded && excluded.has(pageKey)) return false

  if (!(moduleKey in BASIC_ALLOWED)) return false

  const allowed = BASIC_ALLOWED[moduleKey]
  if (allowed === null) return true // whole module allowed

  return allowed.has(pageKey)
}