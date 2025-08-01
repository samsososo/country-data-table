export interface Continent {
  code: string;
  name: string;
}

export interface Country {
  code: string;
  name: string;
  currency: string | null;
  continent: Continent;
}

export interface GetAllCountriesData {
  countries: Country[];
  continents: Continent[];
}

export interface CountryFormValues {
  name: string;
  code: string;
  currency: string;
  continent: string;
}

export interface CountryFormProps {
  onSubmit: (values: CountryFormValues) => void;
  initialValues?: Partial<CountryFormValues>;
  continents: Array<{ code: string; name: string }>;
}

export interface CountryFiltersProps {
  data?: {
    countries: Country[];
    continents: Continent[];
  };
}

export interface CountryPaginationProps {
  totalPages: number;
} 