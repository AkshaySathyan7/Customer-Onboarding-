import { useState } from 'react';
import { type CustomerAdditionalFormData } from '../../../../types/customerAdditional.types';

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

  const handleChange = (
    key: keyof CustomerAdditionalFormData,
    value: string
  ) => {
    setForm({ ...form, [key]: value });
  };

  const validate = (): boolean => {
    if (form.occupation === 'Salaried' && !form.employerDetails) {
      alert('Employer Details required for salaried occupation');
      return false;
    }

    if (form.ownAsset === 'Yes' && !form.assetDetails) {
      alert('Asset details required');
      return false;
    }

    if (form.hasHomeLoan === 'Yes') {
      if (!form.homeLoanAmount || !form.homeLoanCompany) {
        alert('Home loan amount and company required');
        return false;
      }
    }

    return true;
  };

  return { form, handleChange, validate };
};
