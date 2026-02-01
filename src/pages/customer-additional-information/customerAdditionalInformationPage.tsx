import { CustomerAdditionalForm } from './components/form/customerAdditionalForm';
import { FormPageLayout } from '../../ui/components/form-layout/FormPageLayout';

export default function CustomerAdditionalInformationPage() {
  return (
    <FormPageLayout title="Customer Additional Information">
      <CustomerAdditionalForm />
    </FormPageLayout>
  );
}
