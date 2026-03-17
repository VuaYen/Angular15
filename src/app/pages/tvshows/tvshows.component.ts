import { Component, OnInit } from '@angular/core';
import { MoviesService } from '../../services/movies.service';

@Component({
  selector: 'app-tvshows',
  templateUrl: './tvshows.component.html',
  styleUrls: ['./tvshows.component.scss']
})
export class TvshowsComponent implements OnInit {
  tvshows: any[] = [];
  filteredShows: any[] = [];
  pagedShows: any[] = [];
  genres: any[] = [];
  searchText = '';
  selectedGenreId: number | null = null;
  currentPage = 1;
  pageSize = 8;
  totalPages = 1;

  constructor(private moviesService: MoviesService) {}

  ngOnInit(): void {
    this.moviesService.getGenres().subscribe((genres: any) => {
      this.genres = genres;
    });
    this.moviesService.getTvShows().subscribe((response: any) => {
      this.tvshows = response.results;
      this.applyFilters();
    });
  }

  applyFilters(): void {
    let result = this.tvshows;

    if (this.searchText.trim()) {
      const query = this.searchText.toLowerCase();
      result = result.filter(s => s.title.toLowerCase().includes(query));
    }

    if (this.selectedGenreId) {
      result = result.filter(s => s.genre_ids.includes(this.selectedGenreId));
    }

    this.filteredShows = result;
    this.currentPage = 1;
    this.updatePage();
  }

  updatePage(): void {
    this.totalPages = Math.ceil(this.filteredShows.length / this.pageSize) || 1;
    const start = (this.currentPage - 1) * this.pageSize;
    this.pagedShows = this.filteredShows.slice(start, start + this.pageSize);
  }

  goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.updatePage();
    }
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
