import { Component, signal, OnInit, AfterViewInit, Inject, PLATFORM_ID } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit, AfterViewInit {
  protected readonly title = signal('wait-who-are-you');

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  ngOnInit() {
    // Component initialization
  }

  ngAfterViewInit() {
    // Only run sparkle effect in the browser, not on the server
    if (isPlatformBrowser(this.platformId)) {
      // Trigger sparkle animation after view is initialized
      setTimeout(() => {
        this.createSparkleEffect();
      }, 500);
    }
  }

  private createSparkleEffect() {
    // Double check we're in the browser environment
    if (typeof document === 'undefined') {
      return;
    }

    const sparkleContainer = document.createElement('div');
    sparkleContainer.className = 'sparkle-container';
    document.body.appendChild(sparkleContainer);

    // Create sparkles that sweep across the entire page
    const totalSparkles = 40;
    const pageWidth = window.innerWidth;
    const pageHeight = window.innerHeight;
    
    for (let i = 0; i < totalSparkles; i++) {
      setTimeout(() => {
        // Create multiple sparkles at different heights for each column
        const numberOfRows = 4; // Create 4 rows of sparkles
        for (let row = 0; row < numberOfRows; row++) {
          setTimeout(() => {
            this.createSparkleAtPosition(
              sparkleContainer, 
              (i / totalSparkles) * pageWidth, // X position spreads across width
              (row / numberOfRows) * pageHeight + Math.random() * 100 - 50 // Y position with some randomness
            );
          }, row * 50); // Slight delay between rows
        }
      }, i * 80); // Timing to create wave effect across the page
    }

    // Remove sparkle container after animation
    setTimeout(() => {
      if (sparkleContainer.parentNode) {
        sparkleContainer.parentNode.removeChild(sparkleContainer);
      }
    }, 6000);
  }

  private createSparkleAtPosition(container: HTMLElement, x: number, y: number) {
    // Additional safety check
    if (typeof document === 'undefined') {
      return;
    }

    const sparkle = document.createElement('div');
    sparkle.className = 'sparkle';
    
    // Random size - made larger for more pronounced effect
    const size = Math.random() * 35 + 20;
    
    // Random color from yellow/gold palette
    const colors = ['#ffd700', '#ffeb3b', '#ffc107', '#fff176', '#ffee58', '#f57f17', '#ffa000'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    
    sparkle.style.left = x + 'px';
    sparkle.style.top = y + 'px';
    sparkle.style.width = size + 'px';
    sparkle.style.height = size + 'px';
    sparkle.style.backgroundColor = color;
    
    container.appendChild(sparkle);
    
    // Remove sparkle after animation
    setTimeout(() => {
      if (sparkle.parentNode) {
        sparkle.parentNode.removeChild(sparkle);
      }
    }, 2500);
  }
}
