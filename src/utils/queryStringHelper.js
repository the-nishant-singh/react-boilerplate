import { encodeQueryParams } from "use-query-params";
import queryString from "query-string";

/**
 * Generates a query string for navigation, compatible with `useQueryParamWithDefault` and `use-query-params`.
 * Creates unique parameter keys in the format `routePrefix_cId_name` (e.g., `dashboard_0_counter`).
 * Supports all `use-query-params` data types (e.g., NumberParam, ArrayParam, ObjectParam).
 *
 * @param {Array<{name: string, value: any, paramConfig: import('use-query-params').Param}>} params - Array of parameter objects with name, value, and paramConfig (e.g., [{ name: 'counter', value: 1, paramConfig: NumberParam }]).
 * @returns {string} Query string starting with '?' (e.g., 'dashboard_0_counter=1&dashboard_0_config_arr=the') or '' if params is empty.
 * @example
 * const params = [
 *   { name: 'counter', value: 1, paramConfig: NumberParam },
 *   { name: 'dahs_0_var', value: ['the'], paramConfig: ArrayParam }
 * ];
 * const query = generateQueryString(params, '/dashboard');
 * // Output: dashboard_0_counter=1&dashboard_0_dahs_0_var=the
 */

const generateQueryString = (params = []) => {
  return params
    .map((cur) =>
      queryString.stringify(
        encodeQueryParams(
          { [cur.name]: cur.paramConfig },
          { [cur.name]: cur.value }
        )
      )
    )
    .join("&");
};

export { generateQueryString };
