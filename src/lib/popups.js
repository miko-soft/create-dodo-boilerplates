// SweetAlert2 popup helpers

export const popupOk = (title, text = '') => {
  return Swal.fire({ icon: 'success', title, text, timer: 2200, showConfirmButton: false });
};

export const popupErr = (title, text = '') => {
  return Swal.fire({ icon: 'error', title, text });
};

export const popupConfirm = (title, text = '') => {
  return Swal.fire({
    icon: 'warning',
    title,
    text,
    showCancelButton: true,
    confirmButtonText: 'Yes',
    cancelButtonText: 'Cancel',
    confirmButtonColor: '#DC3545',
  });
};
