import type { Course } from '../types';

export const courses: Course[] = [
  {
    id: '1',
    title: 'Diploma in Theatre Arts',
    description: 'Comprehensive 2-year program covering all aspects of theatre production and performance.',
    duration: '2 Years',
    certification: 'Government Recognized Diploma',
    level: 'Undergraduate',
    comingSoon: true
  },
  {
    id: '2',
    title: 'Certificate in Acting',
    description: '6-month intensive program focusing on acting techniques and performance skills.',
    duration: '6 Months',
    certification: 'National Certificate in Performing Arts',
    level: 'Certificate',
    comingSoon: true
  },
  {
    id: '3',
    title: 'Bachelor in Fine Arts (Theatre)',
    description: '4-year degree program with specialization in directing, acting, or theatre design.',
    duration: '4 Years',
    certification: 'University Degree',
    level: 'Graduate',
    comingSoon: true
  },
  {
    id: '4',
    title: 'Post Graduate Diploma in Theatre Management',
    description: '1-year program for theatre administration and management careers.',
    duration: '1 Year',
    certification: 'Post Graduate Diploma',
    level: 'Post Graduate',
    comingSoon: true
  }
];
