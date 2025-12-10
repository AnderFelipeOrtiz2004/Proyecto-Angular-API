import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { SimpsonsCharacter, SimpsonsCharacterResponse } from '@app/Models/Simpson/character.model';
import { SimpsonsApiService } from '@app/Services/Recipes/simpson-api-services';

@Component({
  selector: 'app-simpson-list',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  templateUrl: './simpson-list.html',
  styleUrls: ['./simpson-list.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SimpsonList implements OnInit {
  protected characters: SimpsonsCharacter[] = [];
  protected totalCount = 0;

  constructor(
    private _simpsonsApiService: SimpsonsApiService,
    private _router: Router,
    private _cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this._simpsonsApiService.getCharacters().subscribe((response: SimpsonsCharacterResponse) => {
      this.characters = response.results;
      this.totalCount = response.count;
      this._cdr.markForCheck();
    });
  }

  navigateToDetail(characterId: number): void {
    this._router.navigate(['/simpson-recipes', characterId]);
  }

}
