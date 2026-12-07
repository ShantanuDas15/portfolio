import { existsSync } from 'node:fs';
import { profile } from './profile';

// Resume buttons appear only once public/resume.pdf exists
export const resumeUrl = existsSync('public/resume.pdf') ? profile.resume : undefined;
