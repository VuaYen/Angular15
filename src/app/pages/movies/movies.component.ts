import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MoviesService } from '../../services/movies.service';

@Component({
  selector: 'app-movies',
  templateUrl: './movies.component.html',
  styleUrls: ['./movies.component.scss']
})
export class MoviesComponent implements OnInit {
  movies: any[] = [];
  filteredMovies: any[] = [];
  pagedMovies: any[] = [];
  genres: any[] = [];
  genreId: number | null = null;
  pageTitle = 'Movies';
  searchText = '';
  selectedGenreId: number | null = null;
  currentPage = 1;
  pageSize = 8;
  totalPages = 1;

  constructor(private moviesService: MoviesService, private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.moviesService.getGenres().subscribe((genres: any) => {
      this.genres = genres;
    });

    this.route.params.subscribe(params => {
      this.genreId = params['genreId'] ? +params['genreId'] : null;
      this.selectedGenreId = this.genreId;
      this.loadMovies();
    });
  }

  loadMovies(): void {
    this.moviesService.getMovies().subscribe((response: any) => {
      this.movies = response.results;
      if (this.genreId) {
        const genre = this.genres.find(g => g.id === this.genreId);
        this.pageTitle = genre ? genre.name + ' Movies' : 'Movies';
      } else {
        this.pageTitle = 'Movies';
      }
      this.applyFilters();
    });
  }

  applyFilters(): void {
    let result = this.movies;

    if (this.searchText.trim()) {
      const query = this.searchText.toLowerCase();
      result = result.filter(m => m.title.toLowerCase().includes(query));
    }

    const activeGenre = this.selectedGenreId || this.genreId;
    if (activeGenre) {
      result = result.filter(m => m.genre_ids.includes(activeGenre));
    }

    this.filteredMovies = result;
    this.currentPage = 1;
    this.updatePage();
  }

  updatePage(): void {
    this.totalPages = Math.ceil(this.filteredMovies.length / this.pageSize) || 1;
    const start = (this.currentPage - 1) * this.pageSize;
    this.pagedMovies = this.filteredMovies.slice(start, start + this.pageSize);
  }

  goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.updatePage();
    }
  }

  onGenreChange(): void {
    this.genreId = null;
    this.pageTitle = 'Movies';
    if (this.selectedGenreId) {
      const genre = this.genres.find(g => g.id === this.selectedGenreId);
      if (genre) this.pageTitle = genre.name + ' Movies';
    }
    this.applyFilters();
  }

  getGenreNames(genreIds: number[]): string {
    return genreIds
      .map(id => {
        const genre = this.genres.find(g => g.id === id);
        return genre ? genre.name : '';
      })
      .filter(n => n)
      .join(', ');
  }

  get pages(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }
}
