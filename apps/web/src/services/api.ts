import { CoverTemplate, CoverDesign, Manuscript, BookListing } from '@project/shared';

// Mock data
const mockTemplates: CoverTemplate[] = [
  { id: '1', name: 'Fantasy Epic', style: 'fantasy', thumbnailUrl: 'https://placehold.co/200x300?text=Fantasy' },
  { id: '2', name: 'Sci-Fi Future', style: 'scifi', thumbnailUrl: 'https://placehold.co/200x300?text=SciFi' },
  { id: '3', name: 'Romance novel', style: 'romance', thumbnailUrl: 'https://placehold.co/200x300?text=Romance' },
];

let mockDesigns: CoverDesign[] = [];
let mockManuscripts: Manuscript[] = [];
const mockListings: BookListing[] = [
  { 
    id: '1', 
    title: 'The Lost World', 
    author: 'Arthur Conan Doyle', 
    description: 'A classic adventure novel.', 
    coverUrl: 'https://placehold.co/200x300?text=Lost+World', 
    price: 9.99, 
    publishedAt: new Date().toISOString() 
  }
];

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const api = {
  // Cover Studio
  getTemplates: async (): Promise<CoverTemplate[]> => {
    await delay(500);
    return mockTemplates;
  },

  generateCover: async (templateId: string, prompt: string): Promise<CoverDesign> => {
    await delay(1500);
    const newDesign: CoverDesign = {
      id: Math.random().toString(36).substring(7),
      templateId,
      prompt,
      status: 'completed',
      imageUrl: `https://placehold.co/300x450?text=${encodeURIComponent(prompt.substring(0, 10))}`,
      createdAt: new Date().toISOString(),
    };
    mockDesigns.push(newDesign);
    return newDesign;
  },

  uploadCover: async (file: File): Promise<CoverDesign> => {
    await delay(1000);
    const newDesign: CoverDesign = {
      id: Math.random().toString(36).substring(7),
      prompt: 'Uploaded Image',
      status: 'completed',
      imageUrl: URL.createObjectURL(file),
      createdAt: new Date().toISOString(),
    };
    mockDesigns.push(newDesign);
    return newDesign;
  },

  // Formatting Dashboard
  uploadManuscript: async (file: File): Promise<Manuscript> => {
    await delay(800);
    const newManuscript: Manuscript = {
      id: Math.random().toString(36).substring(7),
      filename: file.name,
      status: 'converting',
      uploadDate: new Date().toISOString(),
    };
    mockManuscripts.push(newManuscript);
    
    // Simulate conversion process
    setTimeout(() => {
      newManuscript.status = 'completed';
      newManuscript.artifacts = {
        epub: `https://example.com/${file.name}.epub`,
        pdf: `https://example.com/${file.name}.pdf`,
        mobi: `https://example.com/${file.name}.mobi`,
      };
    }, 3000); // 3 seconds conversion

    return newManuscript;
  },

  getManuscripts: async (): Promise<Manuscript[]> => {
    await delay(500);
    return mockManuscripts;
  },

  // Bookstore
  getListings: async (): Promise<BookListing[]> => {
    await delay(500);
    return mockListings;
  },

  publishBook: async (data: Omit<BookListing, 'id' | 'publishedAt'>): Promise<BookListing> => {
    await delay(1000);
    const newListing: BookListing = {
      id: Math.random().toString(36).substring(7),
      ...data,
      publishedAt: new Date().toISOString(),
    };
    mockListings.push(newListing);
    return newListing;
  }
};
