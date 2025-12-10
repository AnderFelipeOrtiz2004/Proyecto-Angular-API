import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { DragonBallCharacter } from '@app/Models/Dragon/character.model';
import { DragonBallApiServices } from '@app/Services/Recipes/dragon-api-services';


@Component({
  selector: 'app-dragon-recipes',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  templateUrl: './dragon-recipes.html',
  styleUrls: ['./dragon-recipes.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DragonRecipes implements OnInit {
  protected character!: DragonBallCharacter;

  constructor(
    private _dragonBallApiService: DragonBallApiServices,
    private _activatedRoute: ActivatedRoute,
    private _cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this._activatedRoute.params.subscribe(params => {
      const id = params['id'];
      if (id) {
        this._dragonBallApiService
          .getCharacterById(+id)
          .subscribe((response: DragonBallCharacter) => {
            this.character = response;
            this._cdr.markForCheck();
          });
      }
    });
  }

  navigateToList(): void {
    window.history.back();
  }
}