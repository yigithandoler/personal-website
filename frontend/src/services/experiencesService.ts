import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

export interface Exp {
  id: number;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  description: string[];
  technologies: string[];
}

export const getExperiences = async (): Promise<Exp[]> => {
  try {
    console.log(`${process.env.NEXT_PUBLIC_BASE_URL}/experiences`);
    const response = await axios.get<Exp[]>(`${process.env.NEXT_PUBLIC_BASE_URL}/experiences`);
    return response.data;
  } catch (error) {
    console.error('Error fetching experiences:', error);
    throw error;
  }
};