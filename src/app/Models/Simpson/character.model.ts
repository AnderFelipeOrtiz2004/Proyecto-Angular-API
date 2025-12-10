export interface SimpsonsCharacterResponse {
  count: number;                 
  pages: number;                 
  next: string | null;            
  prev: string | null;            
  results: SimpsonsCharacter[];   
}


export interface SimpsonsCharacter {
  id: number;
  name: string;
  age?: number;
  birthdate?: string;          
  gender: string;
  occupation: string;
  status: string;
  portrait_path?: string;        
  phrases?: string[];             
}


export interface SimpsonsCharacterDetail {
  id: number;
  name: string;
  image: string;
  status?: string;
  species?: string;
  occupation?: string;
  location?: string;
  origin?: string;
  quotes?: string[];
}


export interface User {
  name: string;
}