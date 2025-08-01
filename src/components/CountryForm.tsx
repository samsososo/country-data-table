import React from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { useSetRecoilState } from 'recoil';
import { selectedCountryState } from '../recoil/atoms';
import { CountryFormValues, CountryFormProps } from '../types';

const CountryFormSchema = Yup.object().shape({
  name: Yup.string()
    .min(2, 'Name must be at least 2 characters')
    .max(50, 'Name must be less than 50 characters')
    .required('Name is required'),
  code: Yup.string()
    .length(2, 'Country code must be exactly 2 characters')
    .matches(/^[A-Z]{2}$/, 'Country code must be 2 uppercase letters')
    .required('Country code is required'),
  currency: Yup.string()
    .min(1, 'Currency is required')
    .max(10, 'Currency code must be less than 10 characters'),
  continent: Yup.string()
    .required('Continent is required'),
});

export const CountryForm: React.FC<CountryFormProps> = ({
  onSubmit,
  initialValues,
  continents,
}) => {
  const setSelectedCountry = useSetRecoilState(selectedCountryState);

  const defaultValues: CountryFormValues = {
    name: '',
    code: '',
    currency: '',
    continent: '',
    ...initialValues,
  };

  const handleSubmit = (values: CountryFormValues) => {
    onSubmit(values);
    setSelectedCountry(values);
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-xl font-bold mb-4">Add/Edit Country</h2>
      
      <Formik
        initialValues={defaultValues}
        validationSchema={CountryFormSchema}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting, isValid }) => (
          <Form className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                Country Name
              </label>
              <Field
                id="name"
                name="name"
                type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter country name"
              />
              <ErrorMessage name="name" component="div" className="text-red-500 text-sm mt-1" />
            </div>

            <div>
              <label htmlFor="code" className="block text-sm font-medium text-gray-700 mb-1">
                Country Code
              </label>
              <Field
                id="code"
                name="code"
                type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="e.g., US"
              />
              <ErrorMessage name="code" component="div" className="text-red-500 text-sm mt-1" />
            </div>

            <div>
              <label htmlFor="currency" className="block text-sm font-medium text-gray-700 mb-1">
                Currency
              </label>
              <Field
                id="currency"
                name="currency"
                type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="e.g., USD"
              />
              <ErrorMessage name="currency" component="div" className="text-red-500 text-sm mt-1" />
            </div>

            <div>
              <label htmlFor="continent" className="block text-sm font-medium text-gray-700 mb-1">
                Continent
              </label>
              <Field
                id="continent"
                name="continent"
                as="select"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select a continent</option>
                {continents.map((continent) => (
                  <option key={continent.code} value={continent.code}>
                    {continent.name}
                  </option>
                ))}
              </Field>
              <ErrorMessage name="continent" component="div" className="text-red-500 text-sm mt-1" />
            </div>

            <div className="flex gap-3 pt-4">
              <button
                type="submit"
                disabled={isSubmitting || !isValid}
                className="flex-1 bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Submitting...' : 'Submit'}
              </button>
              <button
                type="reset"
                className="flex-1 bg-gray-300 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
              >
                Reset
              </button>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
}; 