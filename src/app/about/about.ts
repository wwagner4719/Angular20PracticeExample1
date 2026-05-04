import { Component, signal } from '@angular/core';

interface TeamMember {
  name: string;
  role: string;
  bio: string;
}

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  team = signal<TeamMember[]>([
    {
      name: 'Alice Johnson',
      role: 'CEO & Co-Founder',
      bio: 'Passionate about building products that make a difference.',
    },
    {
      name: 'Bob Smith',
      role: 'CTO & Co-Founder',
      bio: 'Full-stack engineer with 10+ years of experience.',
    },
    {
      name: 'Carol White',
      role: 'Head of Design',
      bio: 'Crafting beautiful and accessible user experiences.',
    },
  ]);
}
