import { Injectable } from '@angular/core';
import { Skill, projets, Education, SocialLink, PortfolioData } from '../models/portfolio-data';

@Injectable({
  providedIn: 'root'
})
export class DataService {

getProgressColor(level: number): string {
  if (level >= 80) return 'linear-gradient(to right, #ff7eb9, #ff65a3)';
  if (level >= 60) return 'linear-gradient(to right, #7afcff, #65fffa)';
  return 'linear-gradient(to right, #feff9c, #fff740)';
}

getLanguageProgress(level: string): string {
  const progressMap: { [key: string]: string } = {
    'Natif': '100%',
    'Courant': '85%',
    'Intermédiaire': '70%',
    'Notions': '40%'
  };
  return progressMap[level] || '50%';
}


  getPortfolioData(): PortfolioData {
    return {
      name: 'Abir Annabi',
      title: 'Étudiante en 3éme année en Technologies de l\'Informatique',
      location: 'Bouargoub, Nabeul',
      email: 'abiramabil5@gmail.com',
      aboutMe: "Étudiante en Technologies de l’Informatique, passionnée par le développement et les nouvelles technologies, toujours motivée à apprendre et à évoluer dans le domaine numérique.",
      about: 'Étudiante passionnée en Développement des Systèmes Informatiques (DSI), actuellement en 2e année à l\'ISET Radès, avec une solide formation en technologies web, mobiles et bases de données. Curieuse, autonome et engagée, je possède une expérience pratique à travers plusieurs stages dans des environnements professionnels réels, ainsi qu\'un engagement actif dans des associations et clubs techniques.',
      skills: [
        { name: 'Java', level: 85, category: 'backend' },
        { name: 'Spring Boot', level: 80, category: 'backend' },
        { name: 'Angular', level: 75, category: 'frontend' },
        { name: 'PHP', level: 70, category: 'backend' },
        { name: 'Symfony', level: 65, category: 'backend' },
        { name: 'Python', level: 75, category: 'backend' },
        { name: 'C++', level: 70, category: 'backend' },
        { name: 'SQL', level: 80, category: 'database' },
        { name: 'HTML/CSS/JS', level: 90, category: 'frontend' },
        { name: 'JEE', level: 70, category: 'backend' },
        { name: 'Power BI', level: 65, category: 'tools' },
        { name: 'ETL', level: 60, category: 'tools' }
      ],
      experiences: [
        {
          company: 'CNI',
          position: 'Développeuse',
          period: '2025',
          description: [
            'Développement du back office d\'une application de gestion des demandes municipales',
            'Utilisation de Spring Boot et Angular'
          ],
          technologies: ['Spring Boot', 'Angular', 'Java']
        },
        {
          company: 'Lumière Logistique',
          position: 'Développeuse web',
          period: '2024',
          description: [
            'Développement d\'un site web statique',
            'Découverte du monde professionnel'
          ],
          technologies: ['HTML', 'CSS', 'JavaScript']
        }
      ],
      education: [
        {
          institution: 'ISET Radès',
          degree: '2e année DSI – Développement des Systèmes Informatiques',
          period: '2024 – Aujourd\'hui',
          description: ''
        },
        {
          institution: 'ISET Mahdia',
          degree: '1er année Technologies de l\'Informatique – Tronc commun',
          period: '2023 – 2024',
          description: ''
        }
      ],
      socialLinks: [
        { name: 'GitHub', url: 'https://github.com/abir-annabi', icon: 'github' },
        { name: 'LinkedIn', url: 'https://www.linkedin.com/in/abir-annabi', icon: 'linkedin' }
      ],
      languages: [
        { name: 'Arabe', level: 'Natif' },
        { name: 'Français', level: 'Courant' },
        { name: 'Anglais', level: 'Courant' },
        { name: 'Allemand', level: 'Notions' }
      ]
    };
  }
}