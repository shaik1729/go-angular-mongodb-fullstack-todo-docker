import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';

// Add type definitions for Jasmine
declare const expect: any;
declare const it: any;
declare const describe: any;
declare const beforeEach: any;

describe('AppComponent', () => {
  let component: AppComponent;
  let fixture: ComponentFixture<AppComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AppComponent]
    }).compileComponents();
    
    fixture = TestBed.createComponent(AppComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the app', () => {
    expect(component).toBeTruthy();
  });

  it(`should have as title 'Todo App'`, () => {
    expect(component.title).toEqual('Todo App');
  });
});
