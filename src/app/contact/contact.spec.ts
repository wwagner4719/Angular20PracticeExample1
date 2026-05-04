import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';

import { Contact } from './contact';

describe('Contact', () => {
  let component: Contact;
  let fixture: ComponentFixture<Contact>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Contact, FormsModule],
    }).compileComponents();

    fixture = TestBed.createComponent(Contact);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize with empty fields and submitted false', () => {
    expect(component.name()).toBe('');
    expect(component.email()).toBe('');
    expect(component.message()).toBe('');
    expect(component.submitted()).toBe(false);
  });

  it('should not submit when fields are empty', () => {
    component.onSubmit();
    expect(component.submitted()).toBe(false);
  });

  it('should submit when all fields are filled', () => {
    component.name.set('John Doe');
    component.email.set('john@example.com');
    component.message.set('Hello!');
    component.onSubmit();
    expect(component.submitted()).toBe(true);
  });

  it('should not submit when only some fields are filled', () => {
    component.name.set('John Doe');
    component.email.set('john@example.com');
    component.onSubmit();
    expect(component.submitted()).toBe(false);
  });

  it('should reset all fields and submitted state', () => {
    component.name.set('John Doe');
    component.email.set('john@example.com');
    component.message.set('Hello!');
    component.submitted.set(true);

    component.reset();

    expect(component.name()).toBe('');
    expect(component.email()).toBe('');
    expect(component.message()).toBe('');
    expect(component.submitted()).toBe(false);
  });
});
