import {readFileSync} from 'fs'

export const readIndexTxtReturnArray = () => {
  const raw =  readFileSync('input.txt', 'utf8');
  return raw.trim().split("\n");
};
