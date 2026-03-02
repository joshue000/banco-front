import { Component, Output, EventEmitter } from '@angular/core';
import { TEXTS } from 'src/app/core/config/texts';

@Component({
  selector: 'app-search-bar',
  templateUrl: './search-bar.component.html',
  styleUrls: ['./search-bar.component.css']
})
export class SearchBarComponent {
  texts = TEXTS;
  @Output() searchChange = new EventEmitter<string>();

  onSearchChange(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.searchChange.emit(value);
  }
}