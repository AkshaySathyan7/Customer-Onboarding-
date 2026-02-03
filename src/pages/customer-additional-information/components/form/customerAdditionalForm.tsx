import { TextInput } from '../../../../ui/components/input/input';
import { SelectInput } from '../../../../ui/components/select/select';
import { Button } from '../../../../ui/components/button/button';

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
  const { form, handleChange } = useCustomerAdditionalForm();

  const isFormValid = () => {
    if (!form.occupation) return false;

    if (form.occupation === 'Salaried' && !form.employerDetails) {
      return false;
    }

    if (!form.sourceOfIncome) return false;
    if (!form.annualIncome) return false;
    if (!form.riskCategory) return false;
    if (!form.nationality) return false;
    if (!form.ownAsset) return false;

    if (form.ownAsset === 'Yes' && !form.assetDetails) return false;

    if (!form.hasHomeLoan) return false;
    if (form.hasHomeLoan === 'Yes') {
      if (!form.homeLoanAmount) return false;
      if (!form.homeLoanCompany) return false;
    }

    return true;
  };

  return (
    <>
      <div className="form-box">
        {/* ROW 1 */}
        <div className="row">
          <SelectInput
            label="Occupation"
            value={form.occupation}
            options={OCCUPATIONS.map(v => ({ label: v, value: v }))}
            onChange={v => handleChange('occupation', v)}
            required
            size="md"
          />

          <SelectInput
            label="Designation"
            value={form.designation}
            options={DESIGNATIONS.map(v => ({ label: v, value: v }))}
            onChange={v => handleChange('designation', v)}
            size="md"
          />

          <SelectInput
            label="Source of Income"
            value={form.sourceOfIncome}
            options={INCOME_SOURCES.map(v => ({ label: v, value: v }))}
            onChange={v => handleChange('sourceOfIncome', v)}
            required
            size="lg"
          />

          <TextInput
            label="Annual Income"
            value={form.annualIncome}
            placeholder="Annual income"
            onChange={v => handleChange('annualIncome', v.replace(/\D/g, ''))}
            required
            size="md"
          />

          <TextInput
            label="Monthly Salary"
            value={form.monthlySalary}
            placeholder="Monthly salary"
            onChange={v => handleChange('monthlySalary', v.replace(/\D/g, ''))}
            size="md"
          />
        </div>

        {/* ROW 2 */}
        <div className="row">
          <SelectInput
            label="Referral Source"
            value={form.referralSource}
            options={REFERRAL_SOURCES.map(v => ({ label: v, value: v }))}
            onChange={v => handleChange('referralSource', v)}
            size="md"
          />

          <TextInput
            label="Employer Details"
            value={form.employerDetails}
            placeholder="Employer / Company name"
            onChange={v => handleChange('employerDetails', v)}
            required={form.occupation === 'Salaried'}
            size="lg"
          />

          <SelectInput
            label="Customer Group"
            value={form.customerGroup}
            options={CUSTOMER_GROUP.map(v => ({ label: v, value: v }))}
            onChange={v => handleChange('customerGroup', v)}
            size="md"
          />

          <SelectInput
            label="Risk Category"
            value={form.riskCategory}
            options={RISK_CATEGORY.map(v => ({ label: v, value: v }))}
            onChange={v => handleChange('riskCategory', v)}
            required
            size="md"
          />

          <SelectInput
            label="Customer Category"
            value={form.customerCategory}
            options={CUSTOMER_CATEGORY.map(v => ({ label: v, value: v }))}
            onChange={v => handleChange('customerCategory', v)}
            size="md"
          />

          <SelectInput
            label="Nationality"
            value={form.nationality}
            options={NATIONALITIES.map(v => ({ label: v, value: v }))}
            onChange={v => handleChange('nationality', v)}
            required
            size="sm"
          />
        </div>

        {/* ROW 3 */}
        <div className="row">
          <SelectInput
            label="Residential Status"
            value={form.residentialStatus}
            options={RESIDENTIAL_STATUS.map(v => ({ label: v, value: v }))}
            onChange={v => handleChange('residentialStatus', v)}
            size="md"
          />

          <SelectInput
            label="Purpose"
            value={form.purpose}
            options={PURPOSES.map(v => ({ label: v, value: v }))}
            onChange={v => handleChange('purpose', v)}
            size="lg"
          />

          <SelectInput
            label="Preferred Language"
            value={form.preferredLanguage}
            options={LANGUAGES.map(v => ({ label: v, value: v }))}
            onChange={v => handleChange('preferredLanguage', v)}
            size="md"
          />

          <SelectInput
            label="Educational Level"
            value={form.educationalLevel}
            options={EDUCATION.map(v => ({ label: v, value: v }))}
            onChange={v => handleChange('educationalLevel', v)}
            size="md"
          />

          <SelectInput
            label="Own Any Asset"
            value={form.ownAsset}
            options={YES_NO.map(v => ({ label: v, value: v }))}
            onChange={v => handleChange('ownAsset', v)}
            required
            size="sm"
          />

          {form.ownAsset === 'Yes' ? (
            <TextInput
              label="Asset Details"
              value={form.assetDetails}
              placeholder="Describe assets"
              onChange={v => handleChange('assetDetails', v)}
              required
              size="lg"
            />
          ) : (
            <div className="field lg spacer" />
          )}
        </div>

        {/* ROW 4 */}
        <div className="row">
          <SelectInput
            label="Has Home Loan"
            value={form.hasHomeLoan}
            options={YES_NO.map(v => ({ label: v, value: v }))}
            onChange={v => handleChange('hasHomeLoan', v)}
            required
            size="sm"
          />

          {form.hasHomeLoan === 'Yes' ? (
            <>
              <TextInput
                label="Home Loan Amount"
                value={form.homeLoanAmount}
                placeholder="Loan amount"
                onChange={v =>
                  handleChange('homeLoanAmount', v.replace(/\D/g, ''))
                }
                required
                size="md"
              />

              <TextInput
                label="Home Loan Company"
                value={form.homeLoanCompany}
                placeholder="Bank / Company name"
                onChange={v => handleChange('homeLoanCompany', v)}
                required
                size="lg"
              />
            </>
          ) : (
            <>
              <div className="field md spacer" />
              <div className="field lg spacer" />
            </>
          )}
        </div>
      </div>

      {/* ACTIONS */}
      <div className="actions">
        <div className="action-buttons">
          <Button
            text="Reset"
            variant="secondary"
            icon="bi bi-arrow-counterclockwise"
            onClick={() => window.location.reload()}
          />

          <Button
            text="Save Information"
            variant="primary"
            icon="bi bi-save"
            onClick={() => {
              if (!isFormValid()) {
                alert('Please fill all mandatory fields');
                return;
              }

              alert('Customer information saved successfully');
              window.location.href = '/customer-basic-information';
            }}
          />
        </div>
      </div>
    </>
  );
};
