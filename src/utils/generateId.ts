export const generateId = () => {
  const prefix = 'APT';
  const randomNum = Math.floor(10000 + Math.random() * 90000);
  return `${prefix}${randomNum}`;
};
