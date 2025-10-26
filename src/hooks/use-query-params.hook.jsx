import { useEffect, useRef } from "react";
import { useQueryParam } from "use-query-params";

export const useQueryParamWithDefault = (
  name,
  paramConfig,
  defaultValue,
  cId,
  flags = { clearOnUnmount: true },
  options,
  updateType
) => {
  const isMounted = useRef(false);
  const [value, setValue] = useQueryParam(
    cId ? `${cId}_${name}` : name,
    paramConfig,
    options,
    updateType
  );

  useEffect(() => {
    isMounted.current = true;
    if (value === undefined && defaultValue !== undefined) {
      setValue(defaultValue);
    }

    return () => {
      if (flags.clearOnUnmount) {
        isMounted.current = false;
        setTimeout(() => {
          if (!isMounted.current) {
            setValue(null);
          }
        }, 0);
      }
    };
  }, []);

  return [value, setValue];
};
