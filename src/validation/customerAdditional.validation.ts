import { type CustomerAdditionalFormData } from '../types/customerAdditional.types';

export type CustomerAdditionalFormErrors =
  Partial<Record<keyof CustomerAdditionalFormData, string>>;

export const validateCustomerAdditionalForm = (
  form: CustomerAdditionalFormData
): CustomerAdditionalFormErrors => {
  const errors: CustomerAdditionalFormErrors = {};

  const requiredFields: (keyof CustomerAdditionalFormData)[] = [
    'occupation',
    'sourceOfIncome',
    'annualIncome',
    'riskCategory',
    'nationality',
    'ownAsset',
    'hasHomeLoan',
    'designation',
    'residentialStatus',
    'purpose',
    'preferredLanguage',
  ];

  requiredFields.forEach((field) => {
    if (!form[field]) {
      errors[field] = 'Fill up this field';
    }
  });

  if (form.occupation === 'Salaried' && !form.employerDetails) {
    errors.employerDetails = 'Fill up this field';
  }

  if (form.ownAsset === 'Yes' && !form.assetDetails) {
    errors.assetDetails = 'Fill up this field';
  }

  if (form.hasHomeLoan === 'Yes') {
    if (!form.homeLoanAmount) {
      errors.homeLoanAmount = 'Fill up this field';
    }
    if (!form.homeLoanCompany) {
      errors.homeLoanCompany = 'Fill up this field';
    }
  }

  return errors;
};
