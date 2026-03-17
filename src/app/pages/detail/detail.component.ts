import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MoviesService } from '../../services/movies.service';
import { Location } from '@angular/common';

@Component({
  selector: 'app-detail',
  templateUrl: './detail.component.html',
  styleUrls: ['./detail.component.scss']
})
export class DetailComponent implements OnInit {
  item: any = null;
  genres: any[] = [];
  type = 'movie';

  constructor(
    private route: ActivatedRoute,
    private moviesService: MoviesService,
    private location: Location
  ) {}

  ngOnInit(): void {
    this.moviesService.getGenres().subscribe((genres: any) => {
      this.genres = genres;
    });

    this.route.params.subscribe(params => {
      const id = +params['id'];
      this.type = this.route.snapshot.data['type'] || 'movie';

      if (this.type === 'tvshow') {
        this.moviesService.getTvShows().subscribe((response: any) => {
          this.item = response.results.find((m: any) => m.id === id);
        });
      } else {
        this.moviesService.getMovies().subscribe((response: any) => {
          this.item = response.results.find((m: any) => m.id === id);
        });
      }
    });
  }

  getGenreNames(genreIds: number[]): string[] {
    return genreIds
      .map(id => {
        const genre = this.genres.find(g => g.id === id);
        return genre ? genre.name : '';
      })
      .filter(n => n);
  }

  goBack(): void {
    this.location.back();
  }
}
