import { useState } from 'react';
import { type CustomerBasicFormData } from '../../../../types/customerBasic.types';

export const useCustomerBasicForm = () => {
  const [form, setForm] = useState<CustomerBasicFormData>({
    salutation: '',
    firstName: '',
    middleName: '',
    lastName: '',
    aadharName: '',
    gender: '',
    dob: '',
    age: '',
    guardian: '',
    maritalStatus: '',
    spouseName: '',
    fatherName: '',
    motherName: '',
    taxCategory: '',
    customerStatus: 'Active',
    mobile: '',
    isBusiness: false,
  });

  const handleChange = (key: keyof CustomerBasicFormData, value: string | boolean) => {
    if (key === 'dob' && typeof value === 'string') {
      const age = new Date().getFullYear() - new Date(value).getFullYear();
      setForm({ ...form, dob: value, age: age.toString() });
      return;
    }
    setForm({ ...form, [key]: value });
  };

  return { form, handleChange };
};
