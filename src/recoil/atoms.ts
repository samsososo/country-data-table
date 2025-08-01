import { atom } from 'recoil';

export const tableFiltersState = atom({
  key: 'tableFiltersState',
  default: {
    continent: '',
    currency: '',
    searchName: '',
    searchCode: '',
  },
});

export const paginationState = atom({
  key: 'paginationState',
  default: {
    page: 1,
    perPage: 10,
  },
});

export const loadingState = atom({
  key: 'loadingState',
  default: false,
});

export const errorState = atom({
  key: 'errorState',
  default: null as string | null,
});

export const selectedCountryState = atom({
  key: 'selectedCountryState',
  default: null as any,
}); 