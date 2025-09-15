import { LibrarySection, Resource, Seat, SeatBooking, ResourceBooking } from './types';
import { PlaceHolderImages } from './placeholder-images';

export const librarySections: LibrarySection[] = [
  { name: 'Floor 1: Main Hall', occupancy: 75, totalSeats: 100, availableSeats: 25 },
  { name: 'Floor 2: Quiet Zone', occupancy: 40, totalSeats: 80, availableSeats: 48 },
  { name: 'Floor 3: Group Study', occupancy: 90, totalSeats: 50, availableSeats: 5 },
  { name: 'Basement: Archives', occupancy: 20, totalSeats: 20, availableSeats: 16 },
];

export const seats: Seat[] = Array.from({ length: 48 }, (_, i) => {
    const row = String.fromCharCode(65 + Math.floor(i / 8));
    const num = (i % 8) + 1;
    const isAvailable = Math.random() > 0.4;
    const features: ('window' | 'power' | 'quiet' | 'table')[] = [];
    if (Math.random() > 0.7) features.push('window');
    if (Math.random() > 0.3) features.push('power');
    if (row === 'A' || row === 'B') features.push('quiet');
    if (Math.random() > 0.5) features.push('table');
    
    return {
        id: `${row}${num}`,
        label: `${row}${num}`,
        isAvailable,
        features
    };
});

export const resources: Resource[] = [
  {
    id: 'res1',
    title: 'Introduction to Algorithms, 4th Edition',
    description: 'The essential guide to algorithms, data structures, and complexity.',
    imageUrl: PlaceHolderImages[0].imageUrl,
    imageHint: PlaceHolderImages[0].imageHint,
  },
  {
    id: 'res2',
    title: 'Designing Data-Intensive Applications',
    description: 'The big ideas behind reliable, scalable, and maintainable systems.',
    imageUrl: PlaceHolderImages[1].imageUrl,
    imageHint: PlaceHolderImages[1].imageHint,
  },
  {
    id: 'res3',
    title: 'Structure and Interpretation of Computer Programs',
    description: 'A classic in computer science that teaches fundamental principles.',
    imageUrl: PlaceHolderImages[2].imageUrl,
    imageHint: PlaceHolderImages[2].imageHint,
  },
  {
    id: 'res4',
    title: 'The Clean Coder: A Code of Conduct for Professional Programmers',
    description: 'Practical advice on the disciplines, techniques, and tools of a true software craftsman.',
    imageUrl: PlaceHolderImages[3].imageUrl,
    imageHint: PlaceHolderImages[3].imageHint,
  },
];


export const seatBookings: SeatBooking[] = [
    { id: 'sb1', seatId: 'C4', seatLabel: 'C4', date: '2024-08-15', startTime: '10:00 AM', endTime: '12:00 PM' },
    { id: 'sb2', seatId: 'A1', seatLabel: 'A1 (Quiet Zone)', date: '2024-08-16', startTime: '2:00 PM', endTime: '4:00 PM' },
];

export const resourceBookings: ResourceBooking[] = [
    { id: 'rb1', resourceId: 'res1', resourceTitle: 'Introduction to Algorithms, 4th Edition', pickupDate: '2024-08-15', returnDate: '2024-08-22' },
];
