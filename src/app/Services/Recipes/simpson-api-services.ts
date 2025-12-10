import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { SimpsonsCharacterResponse, SimpsonsCharacter } from '../../Models/Simpson/character.model';

@Injectable({
  providedIn: 'root',
})
export class SimpsonsApiService {
  private apiUrl = 'https://thesimpsonsapi.com/api/characters';

  constructor(private _httpClient: HttpClient) {}


  getCharacters(page: number = 1): Observable<SimpsonsCharacterResponse> {
    return this._httpClient.get<SimpsonsCharacterResponse>(`${this.apiUrl}?page=${page}`);
  }


  getCharacterById(id: number): Observable<SimpsonsCharacter> {
    return this._httpClient.get<SimpsonsCharacter>(`${this.apiUrl}/${id}`);
  }
}