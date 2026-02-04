import { type CustomerBasicFormData } from '../types/customerBasic.types';

export type CustomerBasicFormErrors =
  Partial<Record<keyof CustomerBasicFormData, string>>;

export const validateCustomerBasicForm = (
  form: CustomerBasicFormData
): CustomerBasicFormErrors => {
  const errors: CustomerBasicFormErrors = {};

  const requiredFields: (keyof CustomerBasicFormData)[] = [
    'salutation',
    'firstName',
    'lastName',
    'aadharName',
    'gender',
    'dob',
    'maritalStatus',
  ];

  requiredFields.forEach((field) => {
    const value = form[field];

    if (
      value === '' ||
      (typeof value === 'string' && value.trim() === '')
    ) {
      errors[field] = 'Fill up this field';
    }
  });

  if (
    form.maritalStatus === 'Married' &&
    !form.spouseName.trim()
  ) {
    errors.spouseName = 'Fill up this field';
  }

  if (!form.fatherName.trim()) {
    errors.fatherName = 'Fill up this field';
  }

  if (!form.mobile || form.mobile.length !== 10) {
    errors.mobile = 'Enter valid mobile number';
  }

  return errors;
};
