import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class MoviesService {
  constructor(private http: HttpClient) {}

  getMovies() {
    return this.http.get('assets/data/movies.json');
  }

  getTvShows() {
    return this.http.get('assets/data/tvshows.json');
  }

  getGenres() {
    return this.http.get('assets/data/genres.json');
  }
}
