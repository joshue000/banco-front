import { Component, EventEmitter, Input, Output } from '@angular/core';

// [DP-OBSERVER] Observer Pattern - Uses EventEmitter for parent-child communication
@Component({
  selector: 'app-modal',
  templateUrl: './modal.component.html',
  styleUrls: ['./modal.component.css']
})
export class ModalComponent {

  @Input() title!: string;
  @Input() message!: string;

  @Input() productName?: string;

  @Input() showConfirmButton: boolean = true;
  @Input() showCancelButton: boolean = true;

  @Input() confirmText: string = 'Confirmar';
  @Input() cancelText: string = 'Cancelar';

  @Output() confirm = new EventEmitter<void>();
  @Output() cancel = new EventEmitter<void>();

  onConfirm() {
    this.confirm.emit();
  }

  onCancel() {
    this.cancel.emit();
  }
}