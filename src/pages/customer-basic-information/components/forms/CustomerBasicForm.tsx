import { Button } from '../../../../ui/components/button/button';
import { TextInput } from '../../../../ui/components/input/input';
import { SelectInput } from '../../../../ui/components/select/select';
import { ToggleSwitch } from '../../../../ui/components/checkbox/ToggleSwitch';
import { useNavigate } from 'react-router-dom';

import { useCustomerBasicForm } from '../hooks/useCustomerBasicForm';
import { SALUTATIONS, GENDERS } from '../constants/basic.constants';

export const CustomerBasicForm = () => {
  const { form, handleChange } = useCustomerBasicForm();
  const navigate = useNavigate();

  
  const isFormValid = () => {
    if (!form.salutation) return false;
    if (!form.firstName.trim()) return false;
    if (!form.lastName.trim()) return false;
    if (!form.aadharName.trim()) return false;
    if (!form.gender) return false;
    if (!form.dob) return false;
    if (!form.maritalStatus) return false;
    if (form.maritalStatus === 'Married' && !form.spouseName.trim()) return false;
    if (!form.fatherName.trim()) return false;
    if (!form.mobile || form.mobile.length !== 10) return false;
    return true;
};
const isFutureDate = (date: string) => {
  const selected = new Date(date);
  const today = new Date();

  selected.setHours(0, 0, 0, 0);
  today.setHours(0, 0, 0, 0);

  return selected > today;
};


  return (
    <>
      <h2 className="page-heading">Customer Basic Information</h2>

  <div className="form-box">

      {/* ROW 1 */}
      <div className="row1">
        <SelectInput
          label="Salutation"
          value={form.salutation}
          options={SALUTATIONS.map(v => ({ label: v, value: v }))}
          onChange={v => handleChange('salutation', v)}
          required
          size="sm"
        />

        <TextInput
          label="First Name"
          value={form.firstName}
          placeholder="First name"
          onChange={v => handleChange('firstName', v)}
          required
          size="md"
        />

        <TextInput
          label="Middle Name"
          value={form.middleName}
          placeholder="Middle name"
          onChange={v => handleChange('middleName', v)}
          size="md"
        />

        <TextInput
          label="Last Name"
          value={form.lastName}
          placeholder="Last name"
          onChange={v => handleChange('lastName', v)}
          required
          size="md"
        />

        <TextInput
          label="Aadhar Name"
          value={form.aadharName}
          placeholder="As per Aadhar"
          onChange={v => handleChange('aadharName', v)}
          required
          size="lg"
        />
      </div>

     {/* ROW 2 */}
<div className="row">
  <SelectInput
    label="Gender"
    value={form.gender}
    options={GENDERS.map(v => ({ label: v, value: v }))}
    onChange={v => handleChange('gender', v)}
    required
    size="sm"/>

  <TextInput
  label="Date of Birth"
  type="date"
  value={form.dob}
  onChange={v => {
    if (isFutureDate(v)) {
      alert('Date of birth cannot be in the future');
      return; 
    }

    handleChange('dob', v); 
  }}
  required
  size="md"/>


  <TextInput
    label="Age"
    value={form.age}
    disabled
    size="sm"/>

  <TextInput
    label="Guardian"
    value={form.guardian}
    placeholder="Guardian name"
    onChange={v => handleChange('guardian', v)}
    size="lg"/>

  <SelectInput
    label="Marital Status"
    value={form.maritalStatus}
    options={['Single', 'Married'].map(v => ({ label: v, value: v }))}
    onChange={v => handleChange('maritalStatus', v)}
    required
    size="md"/>

  {/*  RESERVED SLOT */}
  {form.maritalStatus === 'Married' ? (
    <TextInput
      label="Spouse Name"
      value={form.spouseName}
      placeholder="Spouse name"
      onChange={v => handleChange('spouseName', v)}
      required
      size="lg"/>
  ) : (
    <div className="field lg spacer" />
  )}
</div>


      {/* ROW 3 */}
      <div className="row">
        

        <TextInput
          label="Father's Name"
          value={form.fatherName}
          placeholder="Father's name"
          onChange={v => handleChange('fatherName', v)}
          required
          size="lg"
        />

        <TextInput
          label="Mother's Name"
          value={form.motherName}
          placeholder="Mother's name"
          onChange={v => handleChange('motherName', v)}
          size="lg"
        />

        <SelectInput
          label="Tax Category"
          value={form.taxCategory}
          options={['Individual', 'Business'].map(v => ({ label: v, value: v }))}
          onChange={v => handleChange('taxCategory', v)}
          required
          size="md"
        />

        <SelectInput
          label="Customer Status"
          value={form.customerStatus}
          options={['Active', 'Inactive'].map(v => ({ label: v, value: v }))}
          onChange={v => handleChange('customerStatus', v)}
          size="md"
        />
    
        <TextInput
          label="Mobile Number"
          type="tel"
          value={form.mobile}
          placeholder="10 digit mobile number"
          onChange={v =>
            handleChange('mobile', v.replace(/\D/g, '').slice(0, 10))
          }
          required
          size="md"
        />
      </div>

      {/* ACTIONS */}
        <ToggleSwitch
          label="Business"
          checked={form.isBusiness}
          onChange={v => handleChange('isBusiness', v)}
        />
      </div>
      <div className="actions">

        <div className="action-buttons">
          <Button text="Reset" variant="secondary"   icon="bi bi-arrow-counterclockwise"
            onClick={() => window.location.reload()} />
          <Button text="Save Basic Information" variant="primary"   icon="bi bi-save"

         onClick={() => {
            if (!isFormValid()) {
              alert('Please fill all required fields');
              return;
            }
            navigate('/customer-additional-information');
          }}/>
        </div>
      </div>
    </>
  );
};
