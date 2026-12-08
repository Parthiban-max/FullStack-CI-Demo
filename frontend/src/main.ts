import { bootstrapApplication } from '@angular/platform-browser';
import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  template: `
    <h1>Full Stack CI Demo</h1>
    <p>Angular frontend is working!</p>
  `
})
class AppComponent {}

bootstrapApplication(AppComponent);
