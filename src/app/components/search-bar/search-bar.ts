import { Component } from '@angular/core';
import { BookService } from '../../services/book';

@Component({
  selector: 'app-search-bar',
  imports: [],
  standalone: true,
  templateUrl: './search-bar.html',
  styleUrl: './search-bar.css',
})
export class SearchBar {

  constructor(private bookService: BookService) { }

  onSearchTitle(title: string) {
    if (title) {
      this.bookService.searchByTitle(title).subscribe((data) => {
        this.bookService.updateBooksList(data.docs);
        console.log('Résultats envoyés au service (Titre)');
      });
    }
  }

  onSearchYear(year: string) {
    if (year) {
      // CORRECTION ICI : Ajout de l'appel au service et du subscribe
      this.bookService.searchByYear(year).subscribe((data) => {
        this.bookService.updateBooksList(data.docs);
        console.log('Résultats envoyés au service (Année)');
      });
    }
  }
}