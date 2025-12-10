import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { SimpsonsCharacter } from '@app/Models/Simpson/character.model';
import { SimpsonsApiService } from '@app/Services/Recipes/simpson-api-services';

@Component({
  selector: 'app-simpson-recipes',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './simpson-recipes.html',
  styleUrls: ['./simpson-recipes.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SimpsonRecipes implements OnInit {
  protected character!: SimpsonsCharacter;

  constructor(
    private _simpsonsApiService: SimpsonsApiService,
    private _activatedRoute: ActivatedRoute,
    private _cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this._activatedRoute.params.subscribe(params => {
      const id = params['id'];
      if (id) {
        this._simpsonsApiService
          .getCharacterById(+id)
          .subscribe((response: SimpsonsCharacter) => {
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