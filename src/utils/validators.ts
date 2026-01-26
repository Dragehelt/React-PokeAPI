// If the search term is letters, it must be longer than 2 characters. If the search term is a number the length does not matter.
export const validateLength = (string: string) => {
  return /^\d+$/.test(string) || string.length > 2;
};

// REGEX to validate if the search term is a string or a number. The search term must be either a string or a number. The expression may not contain special characters.
export const validateSearchTerm = (searchTerm: string) => {
  return /^[a-zA-Z]+$/.test(searchTerm) || /^\d+$/.test(searchTerm);
};
