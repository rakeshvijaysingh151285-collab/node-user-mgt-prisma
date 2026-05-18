import { EventEmitter } from 'events';

export interface UserRegisteredEvent {
  userId: string;
  email: string;
  timestamp: Date;
}

export interface UserLoginEvent {
  userId: string;
  email: string;
  timestamp: Date;
  ipAddress?: string;
}

export interface UserLogoutEvent {
  userId: string;
  timestamp: Date;
}

export interface UserDeletedEvent {
  userId: string;
  email: string;
  timestamp: Date;
}

export interface ImageUploadedEvent {
  userId: string;
  imageId: string;
  filename: string;
  timestamp: Date;
}

class EventService extends EventEmitter {
  constructor() {
    super();
    this.setMaxListeners(20);
  }

  // User Events
  emitUserRegistered(event: UserRegisteredEvent) {
    this.emit('user:registered', event);
    console.log('[EVENT] User registered:', event.email);
  }

  emitUserLogin(event: UserLoginEvent) {
    this.emit('user:login', event);
    console.log('[EVENT] User logged in:', event.email);
  }

  emitUserLogout(event: UserLogoutEvent) {
    this.emit('user:logout', event);
    console.log('[EVENT] User logged out');
  }

  emitUserDeleted(event: UserDeletedEvent) {
    this.emit('user:deleted', event);
    console.log('[EVENT] User deleted:', event.email);
  }

  // Image Events
  emitImageUploaded(event: ImageUploadedEvent) {
    this.emit('image:uploaded', event);
    console.log('[EVENT] Image uploaded:', event.filename);
  }

  // Event Listeners
  onUserRegistered(callback: (event: UserRegisteredEvent) => void) {
    this.on('user:registered', callback);
  }

  onUserLogin(callback: (event: UserLoginEvent) => void) {
    this.on('user:login', callback);
  }

  onUserLogout(callback: (event: UserLogoutEvent) => void) {
    this.on('user:logout', callback);
  }

  onUserDeleted(callback: (event: UserDeletedEvent) => void) {
    this.on('user:deleted', callback);
  }

  onImageUploaded(callback: (event: ImageUploadedEvent) => void) {
    this.on('image:uploaded', callback);
  }
}

export const eventService = new EventService();
