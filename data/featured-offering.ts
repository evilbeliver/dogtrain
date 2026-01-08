import { trainingPrograms } from './training-programs';

export const featuredProgram = trainingPrograms.find(program => program.isFeatured) || trainingPrograms[0];
