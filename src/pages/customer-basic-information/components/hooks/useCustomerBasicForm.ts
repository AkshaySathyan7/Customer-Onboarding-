import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { type CustomerBasicFormData } from '../../../../types/customerBasic.types';
import {
  validateCustomerBasicForm,
  type CustomerBasicFormErrors,
} from '../../../../validation/customerBasic.validation';

export const useCustomerBasicForm = () => {
  const navigate = useNavigate();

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

  const [errors, setErrors] = useState<CustomerBasicFormErrors>({});

  const handleChange = (
    key: keyof CustomerBasicFormData,
    value: string | boolean
  ) => {
    setErrors(prev => ({ ...prev, [key]: undefined }));

    if (key === 'dob' && typeof value === 'string') {
      const selected = new Date(value);
      const today = new Date();

      if (selected > today) {
        setErrors(prev => ({
          ...prev,
          dob: 'DOB cannot be in the future',
        }));
        return;
      }

      const age =
        today.getFullYear() - selected.getFullYear();

      setForm(prev => ({
        ...prev,
        dob: value,
        age: age.toString(),
      }));
      return;
    }

    setForm(prev => ({ ...prev, [key]: value }));
  };

  const handleSubmit = () => {
    const validationErrors = validateCustomerBasicForm(form);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    console.log(form);

    navigate('/customer-additional-information', {
      state: { savedFromBasic: true },
    });
  };

  return { form, errors, handleChange, handleSubmit };
};
