type Subscriber<T> = (value: T) => void;

export class Publisher<T> {
  _subscribers: Subscriber<T>[];

  constructor() {
    this._subscribers = [];
  }

  subscribe(subscriber: Subscriber<T>) {
    if (this._subscribers.includes(subscriber)) {
      return; // Prevent duplicate subscriptions
    }
    this._subscribers.push(subscriber);
  }

  unsubscribeFromValueChange(subscriber: Subscriber<T>) {
    const index = this._subscribers.indexOf(subscriber);
    if (index !== -1) {
      this._subscribers.splice(index, 1);
    }
  }

  publish(value: T) {
    this._subscribers.forEach((sub) => sub(value));
  }
}
