import { Component, OnInit } from '@angular/core';
import { MoviesService } from '../../services/movies.service';

@Component({
  selector: 'app-genres',
  templateUrl: './genres.component.html',
  styleUrls: ['./genres.component.scss']
})
export class GenresComponent implements OnInit {
  genres: any[] = [];
  filteredGenres: any[] = [];
  moviesByGenre: { [key: number]: number } = {};
  searchText = '';

  constructor(private moviesService: MoviesService) {}

  ngOnInit(): void {
    this.moviesService.getGenres().subscribe((genres: any) => {
      this.genres = genres;
      this.filteredGenres = genres;
    });
    this.moviesService.getMovies().subscribe((response: any) => {
      const movies = response.results;
      for (const movie of movies) {
        for (const genreId of movie.genre_ids) {
          this.moviesByGenre[genreId] = (this.moviesByGenre[genreId] || 0) + 1;
        }
      }
    });
  }

  applyFilter(): void {
    if (this.searchText.trim()) {
      const query = this.searchText.toLowerCase();
      this.filteredGenres = this.genres.filter(g => g.name.toLowerCase().includes(query));
    } else {
      this.filteredGenres = this.genres;
    }
  }

  getCount(genreId: number): number {
    return this.moviesByGenre[genreId] || 0;
  }
}
