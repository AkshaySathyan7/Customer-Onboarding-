import { Button } from '../../../../ui/components/button/button';
import { TextInput } from '../../../../ui/components/input/input';
import { SelectInput } from '../../../../ui/components/select/select';
import { ToggleSwitch } from '../../../../ui/components/checkbox/ToggleSwitch';

import { useCustomerBasicForm } from '../hooks/useCustomerBasicForm';
import { SALUTATIONS, GENDERS } from '../constants/basic.constants';
import { ArrowPathIcon,BookmarkIcon } from '@heroicons/react/24/outline';


export const CustomerBasicForm = () => {
  const { form, errors, handleChange, handleSubmit } = useCustomerBasicForm();


  return (
    <div className="px-8 py-9 ">
      <div className="bg-white rounded-xl shadow p-7 space-y-7">
        <h2 className="text-lg font-semibold text-gray-800 mb-5 py-2">
          Customer Basic Information
        </h2>

        {/* ROW 1 */}
        <div className="grid grid-cols-12 gap-5">
          <div className="col-span-12 md:col-span-1">
            <SelectInput
              label="Salutation"
              value={form.salutation}
              options={SALUTATIONS}
              onChange={(v) => handleChange('salutation', v)}
              required
              error={errors.salutation}
            />
          </div>

          <div className="col-span-12 md:col-span-3">
            <TextInput
              label="First Name"
              value={form.firstName}
                placeholder="Enter first name"
              onChange={(v) => handleChange('firstName', v)}
              required
              error={errors.firstName}
            />
          </div>

          <div className="col-span-12 md:col-span-3">
            <TextInput
              label="Middle Name"
              value={form.middleName}
                placeholder="Enter middle name"

              onChange={(v) => handleChange('middleName', v)}
            />
          </div>

          <div className="col-span-12 md:col-span-2">
            <TextInput
              label="Last Name"
              value={form.lastName}
                placeholder="Enter last name"
              onChange={(v) => handleChange('lastName', v)}
              required
              error={errors.lastName}
            />
          </div>

          <div className="col-span-12 md:col-span-3">
            <TextInput
              label="Aadhar Name"
                placeholder="Enter last name"
              value={form.aadharName}
              onChange={(v) => handleChange('aadharName', v)}
              required
              error={errors.aadharName}
            />
          </div>
        </div>

        {/* ROW 2 */}
        <div className="grid grid-cols-12 gap-5 py-3 ">
          {/* Gender */}
          <div className="col-span-12 md:col-span-1">
            <SelectInput
              label="Gender"
              value={form.gender}
              options={GENDERS}
              onChange={(v) => handleChange('gender', v)}
              required
              error={errors.gender}
            />
          </div>

          <div className="col-span-12 md:col-span-2">
            <TextInput
              label="Date of Birth"
              type="date"
              value={form.dob}
              onChange={(v) => handleChange('dob', v)}
              required
              error={errors.dob}
            />
          </div>

        <div className="col-span-12 md:col-span-1">
          <TextInput label="Age" value={form.age} disabled />
        </div>

        {/* Guardian */}
        <div className="col-span-12 md:col-span-2">
          <TextInput
            label="Guardian"
              placeholder="Enter Guardian"
            value={form.guardian}
            onChange={(v) => handleChange('guardian', v)}
          />
        </div>

  {/* Marital Status */}
  <div className="col-span-12 md:col-span-2">
    <SelectInput
      label="Marital Status"
      value={form.maritalStatus}
      options={['Single', 'Married']}
      onChange={(v) => handleChange('maritalStatus', v)}
      required
      error={errors.maritalStatus}
    />
  </div>

  {/* Spouse Name (ONLY when Married) */}
  {form.maritalStatus === 'Married' && (
    <div className="col-span-12 md:col-span-2">
      <TextInput
        label="Spouse Name"
        value={form.spouseName}
          placeholder="Enter spouse name"
        onChange={(v) => handleChange('spouseName', v)}
        required
        error={errors.spouseName}
      />
    </div>
  )}

  {/* Father's Name (always after marital section) */}
  <div
    className={`col-span-12 ${
      form.maritalStatus === 'Married'
        ? 'md:col-span-2'
        : 'md:col-span-3'
    }`}
  >
    <TextInput
      label="Father's Name"
      value={form.fatherName}
      onChange={(v) => handleChange('fatherName', v)}
      placeholder="Enter Father's name"
      required
      error={errors.fatherName}
    />
  </div>
</div>


        {/* ROW 3 */}
        <div className="grid grid-cols-12 gap-5">
          <div className="col-span-12 md:col-span-2">
            <TextInput
              label="Mother's Name"
                placeholder="Enter mother's name"
              value={form.motherName}
              onChange={(v) => handleChange('motherName', v)}
            />
          </div>

          <div className="col-span-12 md:col-span-2">
            <SelectInput
              label="Tax Category"
              value={form.taxCategory}
              options={['Individual', 'Business']}
              onChange={(v) => handleChange('taxCategory', v)}
            />
          </div>

          <div className="col-span-12 md:col-span-2">
            <SelectInput
              label="Customer Status"
              value={form.customerStatus}
              options={['Active', 'Inactive']}
              onChange={(v) => handleChange('customerStatus', v)}
            />
          </div>

          <div className="col-span-12 md:col-span-2">
            <TextInput
              label="Mobile Number"
              value={form.mobile}
                placeholder="XXXXXX9787"
              onChange={(v) =>
                handleChange('mobile', v.replace(/\D/g, '').slice(0, 10))
              }
              required
              error={errors.mobile}
            />
          </div>
        </div>

        <ToggleSwitch
          label="Business"
          checked={form.isBusiness}
          onChange={(v) => handleChange('isBusiness', v)}
        />
        <div className="flex justify-end gap-3 mt-6 py-2">
        <Button
          variant="secondary"
          onClick={() => window.location.reload()}
          icon={<ArrowPathIcon className="w-4 h-4" />}
        >
          Reset
        </Button>

        <Button
          variant="primary"
              icon={<BookmarkIcon className="w-4 h-4" />}

          onClick={() => {
            handleSubmit();   
          }}
        >
          Save Basic Information
        </Button>



      </div>
      </div>

      
    </div>
  );
};
