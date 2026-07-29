import { create } from 'zustand'
import axios from "axios";

// Define types for state & actions
interface ItemState {
  galeryJoels: any[]
  albums: any[]
  albumsPublic: any[]
  galeryEtudiants: any[]
  galeryEtudiantsShow: any[]
  loading: boolean


  getGaleryJoels: () => Promise<void>
  getGaleryEtudiants: (slug:string) => Promise<void>
  getAlbums: () => Promise<void>
  getAlbumsPublic: () => Promise<void>
  getGaleryEtudiantsShow: (slug:string) => Promise<void>
 
}

export const useStoreGaley = create<ItemState>((set, get) => ({
  loading: false,
  galeryJoels: [],
  albums: [],
  galeryEtudiants: [],
  albumsPublic: [],
  galeryEtudiantsShow: [],
  

  
  async getGaleryJoels() {
    set({ loading: true, galeryJoels: []});
    try {
      const response = await axios.get('/api/galery-joels/index');
      set({ galeryJoels: response?.data?.images || [] });
    } catch (error) {
      console.log(error);
    } finally {
      set({ loading: false });
    }
  },
  async getGaleryEtudiants(slug:string) {
    set({ loading: true, galeryEtudiants: []});
    try {
      const response = await axios.get('/api/galery-etudiants/index?slug='+slug);
      set({ galeryEtudiants: response?.data?.album || null });
    } catch (error) {
      console.log(error);
    } finally {
      set({ loading: false });
    }
  },
  async getAlbums() {
    set({ loading: true, albums: []});
    try {
      const response = await axios.get('/api/albums/index');
      console.log('response', response)
      set({ albums: response?.data?.albums || [] });
    } catch (error) {
      console.log(error);
    } finally {
      set({ loading: false });
    }
  },
  getAlbumsPublic: async () => {
    set({ loading: true, albumsPublic: []});
    try {
      const response = await axios.get('/api/albums/public');
      console.log('response', response)
      set({ albumsPublic: response?.data?.albums || [] });
    } catch (error) {
      console.log(error);
    } finally {
      set({ loading: false });
    }
  },
  getGaleryEtudiantsShow: async (slug:string) => {
    set({ loading: true, galeryEtudiantsShow: []});
    try {
      const response = await axios.get(`/api/albums/show/${slug}`);
      console.log('response show', response)
      set({ galeryEtudiantsShow: response?.data?.album?.galery_etudiants || null });
    } catch (error) {
      console.log(error);
    } finally {
      set({ loading: false });
    }
  },

}))

