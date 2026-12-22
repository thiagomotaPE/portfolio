import { DOCUMENT } from '@angular/common';
import { inject, Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class Preferences {
  private readonly document = inject(DOCUMENT);

  read(key: string) {
    try {
      return this.document.defaultView?.localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  save(key: string, value: string) {
    try {
      this.document.defaultView?.localStorage.setItem(key, value);
    } catch {
      // Private browsing may only allow changes in memory.
    }
  }
}
