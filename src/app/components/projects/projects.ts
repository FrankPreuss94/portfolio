import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

interface Project {
    id: number;
    projectName: string;
    previewImg: string;
    description: string;
    tech: string[];
    github: string;
    liveTest: string;
}

@Component({
    imports: [TranslatePipe],
    selector: 'app-projects',
    styleUrl: './projects.scss',
    templateUrl: './projects.html',
})
export class Projects {
    selectedProject: Project | null = null;

    projectList: Project[] = [
        {
            id: 1,
            projectName: 'Join',
            previewImg: './assets/images/projects/join.png',
            description: 'projects.items.join.description',
            tech: ['Angular', 'TypeScript', 'HTML', 'CSS', 'Firebase'],
            github: 'https://github.com/FrankPreuss94/Join',
            liveTest: 'https://join.frank-preuss.de/',
        },
        {
            id: 2,
            projectName: 'El Pollo Loco',
            previewImg: './assets/images/projects/el_pollo_loco.png',
            description: 'projects.items.elPolloLoco.description',
            tech: ['HTML', 'CSS', 'JavaScript'],
            github: 'https://github.com/FrankPreuss94/El_pollo_loco',
            liveTest: 'https://elpolloloco.frank-preuss.de/',
        },
    ];

    openDialog(project: Project) {
        this.selectedProject = project;
        document.body.classList.add('dialog-open');
    }

    closeDialog() {
        document.body.classList.remove('dialog-open');
    }

    nextProject() {
        const currentProject = this.projectList.findIndex((project) => project.id === this.selectedProject!.id);

        const nextProject = (currentProject + 1) % this.projectList.length;

        this.selectedProject = this.projectList[nextProject];
    }
}
