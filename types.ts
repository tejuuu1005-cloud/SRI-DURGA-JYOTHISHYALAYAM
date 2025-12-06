export type Language = 'EN' | 'TE';

export interface ContentData {
  hero: {
    title: string;
    subtitle: string;
    priestName: string;
    qualifications: string;
    cta: string;
  };
  services: {
    title: string;
    list: Array<{
      id: string;
      title: string;
      description: string;
      icon: 'Star' | 'Home' | 'Scroll' | 'Flame';
    }>;
  };
  tours: {
    title: string;
    description: string;
    places: string[];
  };
  booking: {
    title: string;
    form: {
      name: string;
      phone: string;
      date: string;
      serviceType: string;
      submit: string;
      success: string;
    };
    serviceOptions: string[];
  };
  payment: {
    title: string;
    instruction: string;
    method: string;
  };
  contact: {
    title: string;
    address: string;
    phone: string;
  };
}

export interface Translations {
  EN: ContentData;
  TE: ContentData;
}