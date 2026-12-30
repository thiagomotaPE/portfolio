import data from '../../../database/data/data.json';

export const { skills, projects, workExperiences, coursesExperiences } = data;

export type SkillGroup = typeof skills[number];
export type Project = typeof projects[number];
export type Experience = typeof workExperiences[number] | typeof coursesExperiences[number];
