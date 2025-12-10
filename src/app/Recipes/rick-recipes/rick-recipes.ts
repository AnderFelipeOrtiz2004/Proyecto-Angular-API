import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CharacterDetail } from '../../Models/Rick/character.model';
import { RickApiServices } from '@app/Services/Recipes/rick-api-services';

@Component({
  selector: 'app-rick-recipes',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './rick-recipes.html',
  styleUrls: ['./rick-recipes.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RickRecipes implements OnInit {
  protected character!: CharacterDetail;

  constructor(
    private _rickApiService: RickApiServices,
    private _activatedRoute: ActivatedRoute
  ) {}

  ngOnInit() {
    this._activatedRoute.params.subscribe(params => {
      const id = params['id'];
      if (id) {
        this._rickApiService.getCharacterById(+id).subscribe((response: CharacterDetail) => {
          this.character = response;
        });
      }
    });
  }
  navigateToList() {
    window.history.back();
  }
}