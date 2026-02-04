import { useState } from 'react';
import { type CustomerAdditionalFormData } from '../../../../types/customerAdditional.types';
import {
  validateCustomerAdditionalForm,
  type CustomerAdditionalFormErrors,
} from '../../../../validation/customerAdditional.validation';

export const useCustomerAdditionalForm = () => {
  const [form, setForm] = useState<CustomerAdditionalFormData>({
    occupation: '',
    designation: '',
    sourceOfIncome: '',
    annualIncome: '',
    monthlySalary: '',

    referralSource: '',
    employerDetails: '',
    customerGroup: '',
    riskCategory: '',
    customerCategory: '',
    nationality: '',

    residentialStatus: '',
    purpose: '',
    preferredLanguage: '',
    educationalLevel: '',
    ownAsset: '',
    assetDetails: '',

    hasHomeLoan: '',
    homeLoanAmount: '',
    homeLoanCompany: '',
  });

  const [errors, setErrors] = useState<CustomerAdditionalFormErrors>({});

  const handleChange = (
    key: keyof CustomerAdditionalFormData,
    value: string
  ) => {
    setErrors(prev => ({ ...prev, [key]: undefined }));
    setForm(prev => ({ ...prev, [key]: value }));
  };

  const validate = (): boolean => {
    const validationErrors = validateCustomerAdditionalForm(form);

    setErrors(validationErrors);
    return Object.keys(validationErrors).length === 0;
  };

  return { form, errors, handleChange, validate };
};
