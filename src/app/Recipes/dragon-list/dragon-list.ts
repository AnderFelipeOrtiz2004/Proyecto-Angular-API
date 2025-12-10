import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { DragonBallCharacter, DragonBallCharacterResponse } from '@app/Models/Dragon/character.model';
import { DragonBallApiServices } from '@app/Services/Recipes/dragon-api-services';

@Component({
  selector: 'app-dragon-list', 
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  templateUrl: './dragon-list.html',
  styleUrls: ['./dragon-list.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DragonList implements OnInit { 
  characters: DragonBallCharacter[] = [];
  totalCount = 0;

  constructor(
    private _dragonApiService: DragonBallApiServices, 
    private _router: Router,
    private _cdr:ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this._dragonApiService.getCharacters().subscribe((response: DragonBallCharacterResponse) => {
      this.characters = response.items;
      this.totalCount = response.meta?.totalItems ?? 0;
      this._cdr.markForCheck();
    });
  }

  navigateToDetail(characterId: number): void {
    this._router.navigate(['/dragon-recipes', characterId]); 
  }
}