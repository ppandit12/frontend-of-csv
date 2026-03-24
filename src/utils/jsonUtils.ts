/**
 * Flattens a nested object into a single-level object with dot-notated keys.
 */
export const flattenObject = (obj: any, prefix = ""): any => {
  return Object.keys(obj).reduce((acc: any, key: string) => {
    const pre = prefix.length ? prefix + "." : "";
    if (
      typeof obj[key] === "object" &&
      obj[key] !== null &&
      !Array.isArray(obj[key])
    ) {
      Object.assign(acc, flattenObject(obj[key], pre + key));
    } else {
      acc[pre + key] = obj[key];
    }
    return acc;
  }, {});
};

/**
 * Normalizes an array of objects by flattening each object and ensuring all objects have the same keys.
 */
export const normalizeData = (data: any[]): any[] => {
  if (!Array.isArray(data)) return [];
  
  const flattenedData = data.map((item) => flattenObject(item));
  
  const allKeys = new Set<string>();
  flattenedData.forEach((item) => {
    Object.keys(item).forEach((key) => allKeys.add(key));
  });
  
  return flattenedData.map((item) => {
    const normalizedItem: any = {};
    allKeys.forEach((key) => {
      normalizedItem[key] = item[key] !== undefined ? item[key] : "";
    });
    return normalizedItem;
  });
};

/**
 * Validates if a string is a valid JSON.
 */
export const isValidJson = (str: string): boolean => {
  try {
    JSON.parse(str);
    return true;
  } catch (e) {
    return false;
  }
};
