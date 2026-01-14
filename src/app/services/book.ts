import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs'; // Ajoute BehaviorSubject ici

@Injectable({
  providedIn: 'root',
})
export class BookService {
  private subjectsUrl = 'https://openlibrary.org/subjects/computers.json';
  private detailsUrl = 'https://openlibrary.org/works/';
  private searchUrl = 'https://openlibrary.org/search.json';

  // --- NOUVEAU : Le canal de communication ---
  // On crée une "source" qui contient la liste des livres (vide au début [])
  private booksSource = new BehaviorSubject<any[]>([]);
  // On crée un "observable" que les composants vont surveiller (écouter)
  currentBooks = this.booksSource.asObservable();

  constructor(private http: HttpClient) { }

  // --- NOUVEAU : La méthode pour diffuser les nouveaux résultats ---
  updateBooksList(books: any[]) {
    this.booksSource.next(books);
  }

  // 1. Liste de tous les livres d'informatique
  getBooks(): Observable<any> {
    return this.http.get<any>(this.subjectsUrl);
  }

  // 2. Chercher un livre par son identifiant
  getBookById(id: string): Observable<any> {
    return this.http.get<any>(`${this.detailsUrl}${id}.json`);
  }

  // 3. Recherche par titre
  searchByTitle(title: string): Observable<any> {
    return this.http.get<any>(`${this.searchUrl}?title=${title}`);
  }

  // 4. Recherche par année d'édition
  searchByYear(year: string): Observable<any> {
    // Note: Utiliser 'q=' est souvent plus fiable pour l'année sur cette API
    return this.http.get<any>(`${this.searchUrl}?q=first_publish_year:${year}`);
  }
}