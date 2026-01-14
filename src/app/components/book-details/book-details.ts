import { Component , OnInit} from '@angular/core';
import { ActivatedRoute , RouterModule } from '@angular/router';
import { BookService } from '../../services/book';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-book-details',
  standalone: true,
  imports: [CommonModule , RouterModule],
  templateUrl: './book-details.html',
  styleUrl: './book-details.css',
})
export class BookDetails implements OnInit {
  book: any;

  constructor(
    private route: ActivatedRoute,
    private bookService: BookService
  ) {}

  ngOnInit(): void {
    // 1. Récupérer l'ID de l'URL
    const id = this.route.snapshot.paramMap.get('id');
    
    if (id) {
      // 2. Appeler le service
      this.bookService.getBookById(id).subscribe(data => {
        this.book = data;
        console.log('Détails du livre :', this.book);
      });
    }
  }
}
