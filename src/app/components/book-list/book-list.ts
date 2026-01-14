import { Component, OnInit } from '@angular/core';
import { BookService } from '../../services/book'; 
import { RouterLink, RouterModule } from '@angular/router';

@Component({
  selector: 'app-book-list',
  standalone: true,
  imports: [RouterModule, RouterLink], // Note: Si tu utilises @for dans le HTML, CommonModule n'est plus obligatoire
  templateUrl: './book-list.html',
  styleUrl: './book-list.css',
})
export class BookList implements OnInit {

  booksList: any[] = [];

  constructor(private bookService: BookService) { }

  ngOnInit(): void {
    // 1. S'ABONNER AU FLUX DU SERVICE
    // C'est ce bloc qui permet de mettre à jour la liste quand on cherche un titre
    this.bookService.currentBooks.subscribe((books) => {
      this.booksList = books; 
    });

    // 2. CHARGEMENT INITIAL (Livres d'informatique)
    // On appelle l'API, et on envoie le résultat au service via updateBooksList
    this.bookService.getBooks().subscribe((data) => {
      this.bookService.updateBooksList(data.works); 
      console.log('Livres d’informatique chargés au démarrage');
    });
  }
}