import { getJsonData } from '../app/admin/actions';
import { cache } from 'react';

// Cache the result for the duration of the request so multiple components calling it
// don't trigger multiple Firestore reads.
export const getContent = cache(async () => {
  return await getJsonData();
});
