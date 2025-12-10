import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { DragonBallCharacter, DragonBallCharacterResponse } from '../../Models/Dragon/character.model';

@Injectable({
  providedIn: 'root',
})
export class DragonBallApiServices {
  private apiUrl = 'https://dragonball-api.com/api/characters';

  constructor(private _httpClient: HttpClient) {}


  getCharacters(page: number = 1): Observable<DragonBallCharacterResponse> {
    return this._httpClient.get<DragonBallCharacterResponse>(`${this.apiUrl}?page=${page}`);
  }


  getCharacterById(id: number): Observable<DragonBallCharacter> {
    return this._httpClient.get<DragonBallCharacter>(`${this.apiUrl}/${id}`);
  }
}