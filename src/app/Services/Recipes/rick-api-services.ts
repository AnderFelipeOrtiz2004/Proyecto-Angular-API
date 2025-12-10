import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { CharacterResponse, CharacterDetail } from '../../Models/Rick/character.model'; 

@Injectable({
  providedIn: 'root',
})
export class RickApiServices {
  private apiUrl = 'https://rickandmortyapi.com/api/character';

  constructor(private _httpClient: HttpClient) {}


  getCharacters(page: number = 1): Observable<CharacterResponse> {
    return this._httpClient.get<CharacterResponse>(`${this.apiUrl}?page=${page}`);
  }

  getCharacterById(id: number): Observable<CharacterDetail> {
    return this._httpClient.get<CharacterDetail>(`${this.apiUrl}/${id}`);
  }
}