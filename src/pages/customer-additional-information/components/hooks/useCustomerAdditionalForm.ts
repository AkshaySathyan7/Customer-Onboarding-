import { useState } from 'react';
import { type CustomerAdditionalFormData } from '../../../../types/customerAdditional.types';

type FormErrors = Partial<Record<keyof CustomerAdditionalFormData, string>>;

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

  const [errors, setErrors] = useState<FormErrors>({});

  const handleChange = (
    key: keyof CustomerAdditionalFormData,
    value: string
  ) => {
    setErrors(prev => ({ ...prev, [key]: undefined }));
    setForm(prev => ({ ...prev, [key]: value }));
  };

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!form.occupation) newErrors.occupation = 'Fill up this field';
    if (!form.sourceOfIncome) newErrors.sourceOfIncome = 'Fill up this field';
    if (!form.annualIncome) newErrors.annualIncome = 'Fill up this field';
    if (!form.riskCategory) newErrors.riskCategory = 'Fill up this field';
    if (!form.nationality) newErrors.nationality = 'Fill up this field';
    if (!form.ownAsset) newErrors.ownAsset = 'Fill up this field';
    if (!form.hasHomeLoan) newErrors.hasHomeLoan = 'Fill up this field';

    if (form.occupation === 'Salaried' && !form.employerDetails) {
      newErrors.employerDetails = 'Fill up this field';
    }

    if (form.ownAsset === 'Yes' && !form.assetDetails) {
      newErrors.assetDetails = 'Fill up this field';
    }

    if (form.hasHomeLoan === 'Yes') {
      if (!form.homeLoanAmount) {
        newErrors.homeLoanAmount = 'Fill up this field';
      }
      if (!form.homeLoanCompany) {
        newErrors.homeLoanCompany = 'Fill up this field';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  return { form, errors, handleChange, validate };
};
