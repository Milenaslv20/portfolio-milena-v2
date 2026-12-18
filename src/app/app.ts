import { Component, signal, AfterViewInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

export type Lang = 'pt' | 'en';

export interface Project {
  name: string;
  description: string;
  tags: string[];
  image: string;
  /** CSS object-position for the project image when it doesn't fit the 16:10 frame */
  imagePosition?: string;
  liveUrl?: string;
  repoUrl?: string;
  bgImage?: string;
}

export interface Highlight {
  icon: 'code' | 'chart' | 'database' | 'gear';
  title: string;
  text: string;
}

export interface AboutFact {
  label: string;
  value: string;
}

export interface StackGroup {
  label: string;
  items: string[];
}

export interface Translation {
  nav: { about: string; projects: string; contact: string; thanks: string };
  hero: { title: string; subtitle: string; cta: string; ctaLink: string };
  about: {
    title: string;
    tagline: string;
    bioLabel: string;
    paragraphs: string[];
    facts: AboutFact[];
    skills: string;
    stack: StackGroup[];
    highlightsLabel: string;
    highlights: Highlight[];
  };
  projects: { title: string; items: Project[] };
  contact: { title: string; subtitle: string; emailLabel: string; phoneLabel: string; locationLabel: string; linkedinLabel: string; emailCta: string; profileCta: string };
  thanks: { title: string; message: string; cta: string };
  footer: string;
}

export const TRANSLATIONS: Record<Lang, Translation> = {
  pt: {
    nav: { about: 'Sobre Mim', projects: 'Projetos', contact: 'Contato', thanks: 'Agradecimento' },
    hero: {
      title: 'Desenvolvedora de sistemas',
      subtitle: 'Neste portfólio, compartilho projetos que refletem meu aprendizado e busca por soluções eficientes e inovadoras. Seja bem-vindo(a) e fique à vontade!',
      cta: 'Sobre Mim',
      ctaLink: '#sobre'
    },
    about: {
      title: 'Sobre Mim',
      tagline: 'Desenvolvimento fullstack com olhar analítico: do banco de dados à interface.',
      bioLabel: 'Quem sou',
      paragraphs: [
        'Profissional em Análise e Desenvolvimento de Sistemas com experiência no desenvolvimento de aplicações web fullstack, visualização e modelagem de bancos de dados. Atuo na aplicação de soluções eficientes e otimização de processos, combinando conhecimento técnico e aprendizado contínuo.',
      ],
      facts: [
        { label: 'Formação', value: 'Análise e Desenvolvimento de Sistemas' },
        { label: 'Foco', value: 'Fullstack e dados' },
        { label: 'Idiomas', value: 'Português e Inglês' }
      ],
      skills: 'Tecnologias',
      stack: [
        { label: 'Front-end', items: ['Angular', 'React', 'JavaScript', 'HTML', 'CSS'] },
        { label: 'Back-end', items: ['NodeJS', 'SQL'] },
        { label: 'Dados e design', items: ['Power BI', 'Excel', 'Figma'] }
      ],
      highlightsLabel: 'O que eu faço',
      highlights: [
        { icon: 'code', title: 'Fullstack web', text: 'Aplicações completas, do front-end ao back-end.' },
        { icon: 'chart', title: 'Visualização de dados', text: 'Relatórios e painéis que tornam dados claros.' },
        { icon: 'database', title: 'Bancos de dados', text: 'Modelagem e consultas bem estruturadas.' },
        { icon: 'gear', title: 'Processos', text: 'Soluções eficientes e automação de tarefas.' }
      ]
    },
    projects: {
      title: 'Projetos',
      items: [
        { name: 'Gerador de Ordem de Serviço Aéreo', description: 'Aplicação para criação de documentos ordens de serviço aéreo de maneira automatizada.', tags: ['HTML', 'CSS', 'JavaScript', 'NodeJs'], image: 'images/project-1.png', bgImage: 'images/project-bg/gradient.svg', liveUrl: 'https://gerador-ordem-servico-aereo.onrender.com/' },
        { name: 'Relatório de dados de crimes ambientais', description: 'Relatório detalhado sobre dados de crimes ambientais coletados e informativos sobre a importância de denúncias.', tags: ['HTML', 'CSS', 'JavaScript', 'PowerBI', 'Excel', 'Figma'], image: 'images/project-2.png', imagePosition: '72% center', bgImage: 'images/project-bg/gradient.svg', liveUrl: 'https://milenaslv20.github.io/Relatorio-Ambiental/' },
        { name: 'Registro de Funcionários', description: 'Sistema de gerenciamento de funcionários com cadastro, atualização e exclusão de informações. Usuário de acesso no repositório Github', tags: ['HTML', 'CSS', 'JavaScript', 'NodeJs'], image: 'images/project-3.png', bgImage: 'images/project-bg/gradient.svg', liveUrl: 'https://vertix-web.onrender.com' },
      ]
    },
    contact: {
      title: 'Contato',
      subtitle: 'Para dúvidas, sugestões ou apenas para dizer olá, sinta-se à vontade para entrar em contato',
      emailLabel: 'E-mail',
      phoneLabel: 'Telefone',
      locationLabel: 'Localização',
      linkedinLabel: 'LinkedIn',
      emailCta: 'Enviar e-mail',
      profileCta: 'Ver perfil'
    },
    thanks: {
      title: 'Obrigada!',
      message: 'Agradeço sua visita! A tecnologia tem o poder de conectar pessoas, transformar ideias em realidade e criar soluções que fazem a diferença. Cada projeto compartilhado representa uma oportunidade de aprendizado e evolução. Agradeço por acompanhar meu trabalho e opiniões e sugestões são sempre muito bem-vindas!',
      cta: 'Voltar ao topo'
    },
    footer: '© 2026 Por Milena Medeiros'
  },

  en: {
    nav: { about: 'About Me', projects: 'Projects', contact: 'Contact', thanks: 'Thank You' },
    hero: {
      title: 'System Developer',
      subtitle: 'In this portfolio, I share projects that reflect my learning and search for efficient and innovative solutions. Welcome and feel free to explore!',
      cta: 'About Me',
      ctaLink: '#sobre'
    },
    about: {
      title: 'About Me',
      tagline: 'Full-stack development with an analytical eye: from the database to the interface.',
      bioLabel: 'Who I am',
      paragraphs: [
        'Professional with experience in analysis and development of full-stack applications, data visualization and modeling. I work on applying efficient solutions and process optimization, combining technical knowledge and continuous learning.',
      ],
      facts: [
        { label: 'Education', value: 'Systems Analysis and Development' },
        { label: 'Focus', value: 'Full-stack and data' },
        { label: 'Languages', value: 'Portuguese and English' }
      ],
      skills: 'Technologies',
      stack: [
        { label: 'Front-end', items: ['Angular', 'React', 'JavaScript', 'HTML', 'CSS'] },
        { label: 'Back-end', items: ['NodeJS', 'SQL'] },
        { label: 'Data & design', items: ['Power BI', 'Excel', 'Figma'] }
      ],
      highlightsLabel: 'What I do',
      highlights: [
        { icon: 'code', title: 'Full-stack web', text: 'Complete applications, from front-end to back-end.' },
        { icon: 'chart', title: 'Data visualization', text: 'Reports and dashboards that make data clear.' },
        { icon: 'database', title: 'Databases', text: 'Data modeling and well-structured queries.' },
        { icon: 'gear', title: 'Processes', text: 'Efficient solutions and task automation.' }
      ]
    },
    projects: {
      title: 'Projects',
      items: [
        { name: 'Aero Service Order Generator', description: 'Application for creating automated aero service orders documents.', tags: ['HTML', 'CSS', 'JavaScript', 'NodeJs'], image: 'images/project-1.png', bgImage: 'images/project-bg/gradient.svg', liveUrl: 'https://gerador-ordem-servico-aereo.onrender.com/' },
        { name: 'Ambiental Crime Report', description: 'Detailed report on environmental crime data collected and information on the importance of reports.', tags: ['HTML', 'CSS', 'JavaScript', 'PowerBI', 'Excel', 'Figma'], image: 'images/project-2.png', imagePosition: '72% center', bgImage: 'images/project-bg/gradient.svg', liveUrl: 'https://milenaslv20.github.io/Relatorio-Ambiental/' },
        { name: 'Employee Registration System', description: 'Employee management system with registration, update and deletion of information. User access available in the GitHub repository.', tags: ['HTML', 'CSS', 'JavaScript', 'NodeJs'], image: 'images/project-3.png', bgImage: 'images/project-bg/gradient.svg', liveUrl: 'https://vertix-web.onrender.com' },
      ]
    },
    contact: {
      title: 'Contact',
      subtitle: 'Did you like what you see or have a question? Feel free to reach out! You can find me on the following channels',
      emailLabel: 'E-mail',
      phoneLabel: 'Phone',
      locationLabel: 'Location',
      linkedinLabel: 'LinkedIn',
      emailCta: 'Send e-mail',
      profileCta: 'View profile'
    },
    thanks: {
      title: 'Thanks',
      message: 'Thanks for your visit! Technology has the power to connect people, turn ideas into reality and create solutions that make a difference. Each shared project represents an opportunity to learn and grow. Thanks for following my work — opinions and suggestions are always welcome!',
      cta: 'Back to top'
    },
    footer: '© 2026 By Milena Medeiros'
  }
};

@Component({
  selector: 'app-root',
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements AfterViewInit {
  protected readonly lang = signal<Lang>('pt');
  protected readonly menuOpen = signal(false);
  protected readonly theme = signal<'dark' | 'light'>(
    document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark'
  );
  protected readonly translations = TRANSLATIONS;
  protected readonly skills = ['Angular', 'NodeJS', 'HTML', 'CSS', 'SQL', 'JavaScript', 'React'];

  protected get t(): Translation {
    return this.translations[this.lang()];
  }

  private revealObserver?: IntersectionObserver;

  protected trackByIndex(index: number): number {
    return index;
  }

  ngAfterViewInit(): void {
    this.revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            this.revealObserver?.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.15 }
    );

    this.observeReveals();

    const sectionIds = ['inicio', 'sobre', 'projetos', 'contato', 'agradecimento'];
    const navLinks = document.querySelectorAll('.nav a');

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              const href = link.getAttribute('href');
              link.classList.toggle('active', href === `#${id}`);
            });
          }
        }
      },
      { threshold: 0.3, rootMargin: '-80px 0px -40% 0px' }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) sectionObserver.observe(el);
    });
  }

  protected toggleTheme(): void {
    const next = this.theme() === 'dark' ? 'light' : 'dark';
    this.theme.set(next);
    if (next === 'light') {
      document.documentElement.setAttribute('data-theme', 'light');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    try {
      localStorage.setItem('theme', next);
    } catch {}
  }

  protected toggleLang(): void {
    this.lang.update((current) => {
      const next = current === 'pt' ? 'en' : 'pt';
      document.documentElement.setAttribute('lang', next);
      return next;
    });
    // Elementos recriados pela troca de idioma precisam ser observados de novo
    setTimeout(() => this.observeReveals());
  }

  private observeReveals(): void {
    document.querySelectorAll('.reveal:not(.revealed)').forEach((el) => this.revealObserver?.observe(el));
  }

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }

  @HostListener('document:keydown.escape')
  protected closeMenuWithEscape(): void {
    this.closeMenu();
  }

  protected openProject(project: Project): void {
    if (project.liveUrl) {
      window.open(project.liveUrl, '_blank', 'noopener');
    }
  }

  protected scrollTo(id: string): void {
    this.closeMenu();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }
}
