import AsyncStorage from '@react-native-async-storage/async-storage';

const OBSTACLES_KEY = 'obstacles_list';

export const StorageService = {
  async getObstacles() {
    try {
      const data = await AsyncStorage.getItem(OBSTACLES_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.log('Erreur lecture:', error);
      return [];
    }
  },

  async saveObstacle(obstacle) {
    try {
      const obstacles = await this.getObstacles();
      const newObstacle = {
        id: Date.now().toString(),
        ...obstacle,
        dateCreation: new Date().toISOString(),
      };
      obstacles.push(newObstacle);
      await AsyncStorage.setItem(OBSTACLES_KEY, JSON.stringify(obstacles));
      return true;
    } catch (error) {
      console.log('Erreur sauvegarde:', error);
      return false;
    }
  },

  async deleteObstacle(id) {
    try {
      const obstacles = await this.getObstacles();
      const filtered = obstacles.filter(item => item.id !== id);
      await AsyncStorage.setItem(OBSTACLES_KEY, JSON.stringify(filtered));
      return true;
    } catch (error) {
      console.log('Erreur suppression:', error);
      return false;
    }
  },
};