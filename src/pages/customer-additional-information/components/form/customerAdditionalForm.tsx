import { TextInput } from '../../../../ui/components/input/input';
import { SelectInput } from '../../../../ui/components/select/select';
import { Button } from '../../../../ui/components/button/button';
import { useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { showSuccessToast } from '../../../../ui/components/toast/toast';
import { ArrowPathIcon, ArrowDownTrayIcon } from '@heroicons/react/24/outline';

import {
  OCCUPATIONS,
  DESIGNATIONS,
  INCOME_SOURCES,
  YES_NO,
  LANGUAGES,
  EDUCATION,
  CUSTOMER_GROUP,
  RISK_CATEGORY,
  CUSTOMER_CATEGORY,
  REFERRAL_SOURCES,
  NATIONALITIES,
  RESIDENTIAL_STATUS,
  PURPOSES,
} from '../constants/additional.constants';

import { useCustomerAdditionalForm } from '../hooks/useCustomerAdditionalForm';

export const CustomerAdditionalForm = () => {
  const { form, errors, handleChange, validate } =
    useCustomerAdditionalForm();

  const location = useLocation();
  const navigate = useNavigate();
  const hasShownToast = useRef(false);

  useEffect(() => {
    if (location.state?.savedFromBasic && !hasShownToast.current) {
      hasShownToast.current = true;
      showSuccessToast('Saved successfully');
      navigate(location.pathname, { replace: true });
    }
  }, [location, navigate]);

  return (
    <div className="px-8 py-9">
      <div className="bg-white rounded-xl shadow p-7 space-y-7">

        <h2 className="text-lg font-semibold text-gray-800 mb-5 py-2">
          Customer Additional Information
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          <div className="md:col-span-2">
            <SelectInput
              label="Occupation"
              value={form.occupation}
              options={OCCUPATIONS}
              onChange={(v) => handleChange('occupation', v)}
              required
              error={errors.occupation}
            />
          </div>

          <div className="md:col-span-2">
            <SelectInput
              label="Designation"
              value={form.designation}
              options={DESIGNATIONS}
              required
              error={errors.designation}
              onChange={(v) => handleChange('designation', v)}
            />
          </div>

          <div className="md:col-span-2">
            <SelectInput
              label="Source of Income"
              value={form.sourceOfIncome}
              options={INCOME_SOURCES}
              onChange={(v) => handleChange('sourceOfIncome', v)}
              required
              error={errors.sourceOfIncome}
            />
          </div>

          <div className="md:col-span-3">
            <TextInput
              label="Annual Income"
              value={form.annualIncome}
                placeholder="Enter annual income"
              onChange={(v) =>
                handleChange('annualIncome', v.replace(/\D/g, ''))
              }
              required
              error={errors.annualIncome}
            />
          </div>

          <div className="md:col-span-3">
            <TextInput
              label="Monthly Salary"
              value={form.monthlySalary}
                placeholder="Enter monthly salary"
              onChange={(v) =>
                handleChange('monthlySalary', v.replace(/\D/g, ''))
              }
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 py-3">
          <div className="md:col-span-2">
            <SelectInput
              label="Referral Source"
              value={form.referralSource}
              
              options={REFERRAL_SOURCES}
              onChange={(v) => handleChange('referralSource', v)}
            />
          </div>

          <div className="md:col-span-3">
            <TextInput
              label="Employer Details"
              value={form.employerDetails}
                placeholder="Enter employee details"
              onChange={(v) => handleChange('employerDetails', v)}
              required={form.occupation === 'Salaried'}
              error={errors.employerDetails}
            />
          </div>

          <div className="md:col-span-2">
            <SelectInput
              label="Customer Group"
              value={form.customerGroup}
              options={CUSTOMER_GROUP}
              onChange={(v) => handleChange('customerGroup', v)}
            />
          </div>

          <div className="md:col-span-2">
            <SelectInput
              label="Risk Category"
              value={form.riskCategory}
              options={RISK_CATEGORY}
              onChange={(v) => handleChange('riskCategory', v)}
              required
              error={errors.riskCategory}
            />
          </div>

          <div className="md:col-span-1">
            <SelectInput
              label="Customer Category"
              value={form.customerCategory}
              options={CUSTOMER_CATEGORY}
              onChange={(v) => handleChange('customerCategory', v)}
            />
          </div>

          <div className="md:col-span-2">
            <SelectInput
              label="Nationality"
              value={form.nationality}
              options={NATIONALITIES}
              onChange={(v) => handleChange('nationality', v)}
              required
              error={errors.nationality}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          <div className="md:col-span-2">
            <SelectInput
              label="Residential Status"
              value={form.residentialStatus}
              options={RESIDENTIAL_STATUS}
              onChange={(v) => handleChange('residentialStatus', v)}
              required
              error={errors.residentialStatus}
            />
          </div>

          <div className="md:col-span-2">
            <SelectInput
              label="Purpose"
              value={form.purpose}
              options={PURPOSES}
              onChange={(v) => handleChange('purpose', v)}
              required
              error={errors.purpose}
            />
          </div>

          <div className="md:col-span-2">
            <SelectInput
              label="Preferred Language"
              value={form.preferredLanguage}
              options={LANGUAGES}
              onChange={(v) => handleChange('preferredLanguage', v)}
              required
              error={errors.preferredLanguage}
            />
          </div>

          <div className="md:col-span-2">
            <SelectInput
              label="Educational Level"
              value={form.educationalLevel}
              options={EDUCATION}
              onChange={(v) => handleChange('educationalLevel', v)}
              
            />
          </div>

          <div className="md:col-span-2">
            <SelectInput
              label="Own Any Asset"
              value={form.ownAsset}
              options={YES_NO}
              onChange={(v) => handleChange('ownAsset', v)}
              required
              error={errors.ownAsset}
            />
          </div>

          {form.ownAsset === 'Yes' && (
            <div className="md:col-span-2">
              <TextInput
                label="Asset Details"
                value={form.assetDetails}
                  placeholder="Enter asset details"
                onChange={(v) => handleChange('assetDetails', v)}
                required
                error={errors.assetDetails}
              />
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 py-3">
          <div className="md:col-span-2">
            <SelectInput
              label="Has Home Loan"
              value={form.hasHomeLoan}
              options={YES_NO}
              onChange={(v) => handleChange('hasHomeLoan', v)}
              required
              error={errors.hasHomeLoan}
            />
          </div>

          {form.hasHomeLoan === 'Yes' && (
            <>
              <div className="md:col-span-2">
                <TextInput
                  label="Home Loan Amount"
                  value={form.homeLoanAmount}
                    placeholder="Enter loan amount"
                  onChange={(v) =>
                    handleChange('homeLoanAmount', v.replace(/\D/g, ''))
                  }
                  required
                  error={errors.homeLoanAmount}
                />
              </div>

              <div className="md:col-span-2">
                <TextInput
                  label="Home Loan Company"
                  placeholder="Enter loan company"
                  value={form.homeLoanCompany}
                  onChange={(v) => handleChange('homeLoanCompany', v)}
                  required
                  error={errors.homeLoanCompany}
                />
              </div>
            </>
          )}
        </div>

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
  onClick={() => {
    if (!validate()) return;

    showSuccessToast('Customer information saved successfully');

    // navigate after a short delay so toast is visible
    setTimeout(() => {
    navigate('/customer-basic-information');
    }, 300);
  }}
  icon={<ArrowDownTrayIcon className="w-4 h-4" />}
>
  Save Information
</Button>

        </div>

      </div>
    </div>
  );
};
