import * as React from "react";
import { useLocation, useNavigate } from "react-router";

export const setUrlParams = (parameters, defaultParameters) => {
  const newRelativePathQuery = `${
    window.location.pathname
  }?${convertObjectParamsToUrlParams(parameters, defaultParameters)}`;
  window.history.pushState(null, "", newRelativePathQuery);
};

export const getDefaultizedUrlParams = (
  defaultParameters,
  synonyms = {},
  currentSearch = window.location.search,
) => {
  const parameters = { ...defaultParameters };
  const urlParams = new URLSearchParams(currentSearch);
  Object.keys(defaultParameters).forEach((key) => {
    const value = urlParams.get(key);
    if (value !== null && JSON.stringify(defaultParameters[key]) !== value) {
      if (value === "true" || value === "false") {
        parameters[key] = JSON.parse(value);
      } else {
        parameters[key] = value;
      }
    }
  });

  Object.entries(synonyms).forEach(([valueKey, synonymKeys]) => {
    const toTest =
      typeof synonymKeys === "string" ? [synonymKeys] : synonymKeys;
    toTest.forEach((synonymKey) => {
      const value = urlParams.get(synonymKey);
      if (
        value !== null &&
        JSON.stringify(defaultParameters[valueKey]) !== value
      ) {
        if (value === "true" || value === "false") {
          parameters[valueKey] = JSON.parse(value);
        } else {
          parameters[valueKey] = value;
        }
      }
    });
  });

  return parameters;
};

export const convertObjectParamsToUrlParams = (
  parameters,
  defaultParameters,
  currentSearch = window.location.search,
) => {
  const urlParams = new URLSearchParams(currentSearch);

  Object.keys(parameters).forEach((key) => {
    if (
      JSON.stringify(parameters[key]) !== urlParams.get(key) &&
      parameters[key] !== ""
    ) {
      urlParams.set(key, parameters[key]);
    }
  });

  if (defaultParameters !== undefined) {
    Object.keys(defaultParameters).forEach((key) => {
      if (
        urlParams.get(key) !== null &&
        defaultParameters[key] === parameters[key]
      ) {
        // Already in default. We can remove it
        urlParams.delete(key);
      }
    });
  }

  return urlParams.toString();
};

/**
 * Hook that works as useState to keep in sync with URL query params
 * @param {object} defaultParams The object to get from the URL
 * @param {object} synonyms The synonmys under the form { valueKeyA: ['synonymA1', 'synsonymA2'], valueKeyB: 'synsonlymB1' }.
 * If the urls containg a paramter named `synonymA1` it will be used to override valueKeyA value.
 * @returns [state, setState]
 */
const useUrlParams = (defaultParams, synonyms) => {
  const { pathname, search } = useLocation();
  const navigate = useNavigate();
  const defaultParamsString = JSON.stringify(defaultParams);
  const synonymsString = JSON.stringify(synonyms);
  const paramsSignature = `${defaultParamsString}:${synonymsString}`;
  const sourceKey = `${search}:${paramsSignature}`;
  const urlParameters = React.useMemo(() => {
    const parsedDefaults = defaultParamsString
      ? JSON.parse(defaultParamsString)
      : {};
    const parsedSynonyms = synonymsString ? JSON.parse(synonymsString) : {};
    return getDefaultizedUrlParams(parsedDefaults, parsedSynonyms, search);
  }, [defaultParamsString, synonymsString, search]);
  const [parameterState, setParameterState] = React.useState(() => ({
    sourceKey,
    parameters: urlParameters,
  }));
  const parameters =
    parameterState.sourceKey === sourceKey
      ? parameterState.parameters
      : urlParameters;

  const updateParameters = React.useCallback(
    (modifier) => {
      let newParams;
      if (typeof modifier === "function") {
        newParams = modifier(parameters);
      } else {
        newParams = modifier;
      }
      const nextQuery = convertObjectParamsToUrlParams(
        newParams,
        defaultParams,
        search,
      );
      const nextSearch = nextQuery ? `?${nextQuery}` : "";
      setParameterState({
        sourceKey: `${nextSearch}:${paramsSignature}`,
        parameters: newParams,
      });
      if (nextSearch !== search) {
        void navigate({ pathname, search: nextSearch });
      }
    },
    [parameters, defaultParams, paramsSignature, search, pathname, navigate],
  );
  return [parameters, updateParameters];
};

export default useUrlParams;
