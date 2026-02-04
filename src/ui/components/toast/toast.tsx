import toast from 'react-hot-toast';

export const showSuccessToast = (message: string) => {
  toast.success(message, {
    duration: 3000,
    style: {
      fontSize: '16px',
        padding: '12px 18px',
      borderRadius: '8px',
    },
  });
};

export const showErrorToast = (message: string) => {
  toast.error(message, {
    duration: 4000,
    style: {
      fontSize: '16px',
       padding: '12px 18px',
      borderRadius: '8px',
    },
  });
};
