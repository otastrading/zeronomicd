export interface CoverTemplate {
  id: string;
  name: string;
  thumbnailUrl: string;
  style: string;
}

export interface CoverDesign {
  id: string;
  templateId?: string;
  prompt: string;
  status: 'pending' | 'generating' | 'completed' | 'failed';
  imageUrl?: string;
  createdAt: string;
}

export interface Manuscript {
  id: string;
  filename: string;
  status: 'uploaded' | 'converting' | 'completed' | 'failed';
  uploadDate: string;
  artifacts?: {
    epub?: string;
    pdf?: string;
    mobi?: string;
  };
}

export interface BookListing {
  id: string;
  title: string;
  author: string;
  description: string;
  coverUrl: string;
  price: number;
  publishedAt: string;
  isbn?: string;
}
