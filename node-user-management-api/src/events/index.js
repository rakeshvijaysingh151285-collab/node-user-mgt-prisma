const { EventEmitter } = require('events');

/**
 * Custom Event Service
 */
class EventService extends EventEmitter {
  constructor() {
    super();
    this.setupListeners();
  }

  setupListeners() {
    this.on('user:registered', this.onUserRegistered.bind(this));
    this.on('user:login', this.onUserLogin.bind(this));
    this.on('user:logout', this.onUserLogout.bind(this));
    this.on('user:deleted', this.onUserDeleted.bind(this));
    this.on('image:uploaded', this.onImageUploaded.bind(this));
  }

  emitUserRegistered(data) {
    this.emit('user:registered', data);
  }

  emitUserLogin(data) {
    this.emit('user:login', data);
  }

  emitUserLogout(data) {
    this.emit('user:logout', data);
  }

  emitUserDeleted(data) {
    this.emit('user:deleted', data);
  }

  emitImageUploaded(data) {
    this.emit('image:uploaded', data);
  }

  onUserRegistered(data) {
    console.log('🔔 User registered event:', data.email);
    // Add your logic here (e.g., send welcome email)
  }

  onUserLogin(data) {
    console.log('🔔 User login event:', data.email);
    // Add your logic here (e.g., track login activity)
  }

  onUserLogout(data) {
    console.log('🔔 User logout event:', data.userId);
    // Add your logic here
  }

  onUserDeleted(data) {
    console.log('🔔 User deleted event:', data.userId);
    // Add your logic here
  }

  onImageUploaded(data) {
    console.log('🔔 Image uploaded event:', data.filename);
    // Add your logic here
  }
}

const eventService = new EventService();

module.exports = {
  EventService,
  eventService
};
