import { TypiRecord } from '../utils/types';

export async function fetchData(forceFail?: boolean): Promise<TypiRecord[]> {
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts${forceFail ? 'xxx' : ''}`);
  if (!res.ok) {
    throw new Error('HTTP ' + res.status);
  }
  return res.json();
}
