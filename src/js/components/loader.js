
const Loader = {
  show() {
    let loader = document.querySelector('#globalLoadingSpinner');
    if (!loader) {
      loader = document.createElement('div');
      loader.id = 'globalLoadingSpinner';
      loader.className = 'position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center bg-light bg-opacity-75';
      loader.style.zIndex = '1055'; // lebih tinggi dari modal Bootstrap

      loader.innerHTML = `
        <div class="spinner-border text-primary" role="status" style="width: 3rem; height: 3rem;">
          <span class="visually-hidden">Loading...</span>
        </div>
      `;

      document.body.appendChild(loader);
    } else {
      loader.classList.remove('d-none');
    }
  },

  hide() {
    const loader = document.querySelector('#globalLoadingSpinner');
    if (loader) {
      loader.classList.add('d-none');
    }
  },
};

export default Loader;
