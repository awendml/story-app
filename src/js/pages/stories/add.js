import CheckUserAuth from '../auth/check-user-auth';
import Stories from '../../network/stories';
import Loader from '../../components/loader'; // impor komponen loader
 
const Add = {
  async init() {

    CheckUserAuth.checkLoginState();
    this._initialUI();
    this._initialListener();
  },

  _initialUI() {
    // Karena tidak ada radio tipe, bagian ini bisa kosong atau hapus saja.
    // Kalau ada elemen lain yang perlu inisialisasi, taruh di sini.
  },

  _initialListener() {
    
    const addFormStory = document.querySelector('#addStoryForm');
    if (!addFormStory) {
      console.error('Form #addStoryForm tidak ditemukan di DOM');
      return;
    }
    addFormStory.addEventListener(
      'submit',
      (event) => {
        event.preventDefault();
        event.stopPropagation();

        addFormStory.classList.add('was-validated');
        this._sendPost();
      },
      false,
    );
  },

  async _sendPost() {
    const formData = this._getFormData();


    if (this._validateFormData(formData)) {
      try {

        Loader.show(); 
        const response = await Stories.store(formData);
        window.alert('New story added successfully');
        this._goToDashboardPage();
      } catch (error) {
        console.error(error);

        window.alert('Fail to add story');
        this._goToDashboardPage();
      } finally {
        Loader.hide();
      }
    }
  },

  _getFormData() {
    const dateInput = document.querySelector('#storyDate');
    const photoInput = document.querySelector('#storyPhoto');
    const descriptionInput = document.querySelector('#storyDescription');

    return {
      // date: dateInput?.value ? new Date(dateInput.value) : null,
      date: dateInput?.value ? new Date(dateInput.value) : new Date(),
      photo: photoInput?.files ? photoInput.files[0] : null,
      description: descriptionInput?.value || '',
    };
  },

  _validateFormData(formData) {
    for (const key in formData) {
      
      if (!formData[key]) {
        return false;
      }
    }
    return true;
  },
    _goToDashboardPage() {
    window.location.href = '/';
  },
};

export default Add;
