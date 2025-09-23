export interface orderCreate {
    title:string,
    description:string
}



interface User {
  id: string;
  name: string|null
  email: string;
}

export interface OrderType {
  id: string;
  title: string;
  description: string;
  priority:string
  status: string
  createdById: string;
  assignedToId: string|null
  createdAt: Date; // use string if API returns ISO date, or Date if you parse it
  updatedAt: Date;
  createdBy: User;
  assignedTo: User|null;
}



export interface FormState {
  error?: string;
  fieldErrors?: {
    title?: string[];
    description?: string[];
  
  };
  
}




