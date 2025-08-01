import { gql } from '@apollo/client';

export const GET_ALL_COUNTRIES = gql`
  query GetAllCountries {
    countries {
      code
      name
      currency
      continent { code name }
    }
    continents { code name }
  }
`;