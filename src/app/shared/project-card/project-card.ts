import { Component, Input, Pipe, PipeTransform } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Project } from '../../core/models/project.model';

@Pipe({
  name: 'techArray',
  standalone: true
})
export class TechArrayPipe implements PipeTransform {
  transform(value: string | string[]): string[] {
    if (Array.isArray(value)) {
      return value;
    }
    return value ? value.split(',').map(t => t.trim()) : [];
  }
}

@Component({
  selector: 'app-project-card',
  standalone: true,
  imports: [CommonModule, RouterModule, TechArrayPipe],
  templateUrl: './project-card.html'
})
export class ProjectCardComponent {
  @Input() project!: Project;
}
