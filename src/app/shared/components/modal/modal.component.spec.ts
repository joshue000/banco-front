import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ModalComponent } from './modal.component';
import { NO_ERRORS_SCHEMA } from '@angular/core';

describe('ModalComponent', () => {
  let component: ModalComponent;
  let fixture: ComponentFixture<ModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ModalComponent],
      schemas: [NO_ERRORS_SCHEMA]
    }).compileComponents();

    fixture = TestBed.createComponent(ModalComponent);
    component = fixture.componentInstance;
    component.title = 'Test Title';
    component.message = 'Test Message';
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display title and message', () => {
    const compiled = fixture.nativeElement;
    expect(compiled.querySelector('.modal-title').textContent).toContain('Test Title');
    expect(compiled.querySelector('.modal-message').textContent).toContain('Test Message');
  });

  it('should emit confirm event', () => {
    spyOn(component.confirm, 'emit');
    component.onConfirm();
    expect(component.confirm.emit).toHaveBeenCalled();
  });

  it('should emit cancel event', () => {
    spyOn(component.cancel, 'emit');
    component.onCancel();
    expect(component.cancel.emit).toHaveBeenCalled();
  });

  it('should show confirm button when showConfirmButton is true', () => {
    component.showConfirmButton = true;
    fixture.detectChanges();
    const confirmButton = fixture.nativeElement.querySelector('.btn-confirm');
    expect(confirmButton).toBeTruthy();
  });

  it('should hide confirm button when showConfirmButton is false', () => {
    component.showConfirmButton = false;
    fixture.detectChanges();
    const confirmButton = fixture.nativeElement.querySelector('.btn-confirm');
    expect(confirmButton).toBeFalsy();
  });

  it('should show cancel button when showCancelButton is true', () => {
    component.showCancelButton = true;
    fixture.detectChanges();
    const cancelButton = fixture.nativeElement.querySelector('.btn-secondary');
    expect(cancelButton).toBeTruthy();
  });

  it('should hide cancel button when showCancelButton is false', () => {
    component.showCancelButton = false;
    fixture.detectChanges();
    const cancelButton = fixture.nativeElement.querySelector('.btn-secondary');
    expect(cancelButton).toBeFalsy();
  });

  it('should display product name when provided', () => {
    component.productName = 'Test Product';
    fixture.detectChanges();
    const compiled = fixture.nativeElement;
    expect(compiled.querySelector('.modal-message').textContent).toContain('Test Product');
  });

  it('should use custom button texts', () => {
    component.confirmText = 'Custom Confirm';
    component.cancelText = 'Custom Cancel';
    fixture.detectChanges();
    
    const confirmButton = fixture.nativeElement.querySelector('.btn-confirm');
    const cancelButton = fixture.nativeElement.querySelector('.btn-secondary');
    
    expect(confirmButton.textContent.trim()).toBe('Custom Confirm');
    expect(cancelButton.textContent.trim()).toBe('Custom Cancel');
  });
});
