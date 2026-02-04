import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { type CustomerBasicFormData } from '../../../../types/customerBasic.types';

type FormErrors = Partial<Record<keyof CustomerBasicFormData, string>>;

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

  const [errors, setErrors] = useState<FormErrors>({});

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!form.salutation) newErrors.salutation = 'Fill up this field';
    if (!form.firstName.trim()) newErrors.firstName = 'Fill up this field';
    if (!form.lastName.trim()) newErrors.lastName = 'Fill up this field';
    if (!form.aadharName.trim()) newErrors.aadharName = 'Fill up this field';
    if (!form.gender) newErrors.gender = 'Fill up this field';
    if (!form.dob) newErrors.dob = 'Fill up this field';
    if (!form.maritalStatus) newErrors.maritalStatus = 'Fill up this field';

    if (
      form.maritalStatus === 'Married' &&
      !form.spouseName.trim()
    ) {
      newErrors.spouseName = 'Fill up this field';
    }

    if (!form.fatherName.trim()) newErrors.fatherName = 'Fill up this field';

    if (!form.mobile || form.mobile.length !== 10) {
      newErrors.mobile = 'Enter valid mobile number';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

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
  if (!validate()) return;

  navigate('/customer-additional-information', {
    state: { savedFromBasic: true },
  });
};


  return { form, errors, handleChange, handleSubmit };
};
