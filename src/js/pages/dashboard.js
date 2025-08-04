import CheckUserAuth from './auth/check-user-auth';
import Stories from '../network/stories';
import Loader from '../components/loader';

const StoryDashboard = {
  async init() {
    CheckUserAuth.checkLoginState();
    await this._initialData();
  },

  async _initialData() {
    try {
      Loader.show();
      const response = await Stories.getAll();
      const responseRecords = response.data.listStory;
      
      this._populateStories(responseRecords); // Perbaikan di sini
    } catch (error) {
      console.error(error);
    } finally {
      Loader.hide();
    }
  },

  _populateStories(stories = []) {

    const storyListContainer = document.querySelector('#storyList');

    if (!Array.isArray(stories) || stories.length === 0) {
      storyListContainer.innerHTML = `<div class="text-center text-muted">Tidak ada story tersedia.</div>`;
      return;
    }

    storyListContainer.innerHTML = stories
      .map((story) => this._createStoryCard(story))
      .join('');
  },

  _createStoryCard({ name, photoUrl, description, createdAt }) {
    return `
      <div class="col p-2">
        <div class="card h-100 shadow-sm">
          <img src="${photoUrl}" class="card-img-top" alt="${name}" />
          <div class="card-body">
            <h5 class="card-title">${name}</h5>
            <p class="card-text">${description}</p>
          </div>
          <div class="card-footer text-muted">
            <p class="badge text-bg-secondary p-1 rounded text-center">
              ${new Date(createdAt).toLocaleDateString('id-ID', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })}
            </p>
          </div>
        </div>
      </div>
    `;
  },
};

export default StoryDashboard;
