import AsyncStorage from '@react-native-async-storage/async-storage';
import { WC, Comment } from '../types';

const WC_STORAGE_KEY = 'wc_data';
const COMMENTS_STORAGE_KEY = 'comments_data';

export class StorageService {
  static async getWCs(): Promise<WC[]> {
    try {
      const data = await AsyncStorage.getItem(WC_STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error loading WCs:', error);
      return [];
    }
  }

  static async saveWC(wc: WC): Promise<void> {
    try {
      const wcs = await this.getWCs();
      const updatedWCs = [...wcs, wc];
      await AsyncStorage.setItem(WC_STORAGE_KEY, JSON.stringify(updatedWCs));
    } catch (error) {
      console.error('Error saving WC:', error);
      throw error;
    }
  }

  static async updateWC(wcId: string, updates: Partial<WC>): Promise<void> {
    try {
      const wcs = await this.getWCs();
      const updatedWCs = wcs.map(wc => 
        wc.id === wcId ? { ...wc, ...updates } : wc
      );
      await AsyncStorage.setItem(WC_STORAGE_KEY, JSON.stringify(updatedWCs));
    } catch (error) {
      console.error('Error updating WC:', error);
      throw error;
    }
  }

  static async getWCById(wcId: string): Promise<WC | null> {
    try {
      const wcs = await this.getWCs();
      return wcs.find(wc => wc.id === wcId) || null;
    } catch (error) {
      console.error('Error getting WC by ID:', error);
      return null;
    }
  }

  static async getComments(wcId: string): Promise<Comment[]> {
    try {
      const data = await AsyncStorage.getItem(COMMENTS_STORAGE_KEY);
      const allComments: Comment[] = data ? JSON.parse(data) : [];
      return allComments.filter(comment => comment.wcId === wcId);
    } catch (error) {
      console.error('Error loading comments:', error);
      return [];
    }
  }

  static async saveComment(comment: Comment): Promise<void> {
    try {
      const data = await AsyncStorage.getItem(COMMENTS_STORAGE_KEY);
      const comments: Comment[] = data ? JSON.parse(data) : [];
      const updatedComments = [...comments, comment];
      await AsyncStorage.setItem(COMMENTS_STORAGE_KEY, JSON.stringify(updatedComments));
      
      // Update WC rating based on all comments
      await this.updateWCRating(comment.wcId);
    } catch (error) {
      console.error('Error saving comment:', error);
      throw error;
    }
  }

  private static async updateWCRating(wcId: string): Promise<void> {
    try {
      const comments = await this.getComments(wcId);
      if (comments.length === 0) return;

      const averageRating = comments.reduce((sum, comment) => sum + comment.rating, 0) / comments.length;
      await this.updateWC(wcId, { rating: averageRating });
    } catch (error) {
      console.error('Error updating WC rating:', error);
    }
  }

  static async initializeWithSampleData(): Promise<void> {
    try {
      const existingWCs = await this.getWCs();
      if (existingWCs.length === 0) {
        const sampleWCs: WC[] = [
          {
            id: '1',
            name: 'Central Mall Toilet',
            latitude: 46.0569,
            longitude: 14.5058,
            rating: 4.2,
            description: 'Clean and well-maintained restroom in the main shopping center',
            createdAt: new Date(),
          },
          {
            id: '2',
            name: 'Park Public Restroom',
            latitude: 46.0514,
            longitude: 14.5045,
            rating: 3.8,
            description: 'Basic public toilet in Tivoli Park',
            createdAt: new Date(),
          },
          {
            id: '3',
            name: 'Train Station WC',
            latitude: 46.0583,
            longitude: 14.5109,
            rating: 3.5,
            description: 'Public restroom at Ljubljana train station',
            createdAt: new Date(),
          },
        ];

        for (const wc of sampleWCs) {
          await this.saveWC(wc);
        }
      }
    } catch (error) {
      console.error('Error initializing sample data:', error);
    }
  }
}