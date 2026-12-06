import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ProjetDetaille } from '../models/projet-detaille.model';

@Injectable({ providedIn: 'root' })
export class ProjetDetailleService {
  private http = inject(HttpClient);
  private api = 'http://localhost:18084/projet-detaille';

  getAll() {
    return this.http.get<ProjetDetaille[]>(`${this.api}/all`);
  }

  getById(id: number) {
    return this.http.get<ProjetDetaille>(`${this.api}/get/${id}`);
  }

  getByProjet(projetId: number) {
    return this.http.get<ProjetDetaille[]>(`${this.api}/by-projet/${projetId}`);
  }

  add(p: ProjetDetaille) {
    return this.http.post<ProjetDetaille>(`${this.api}/add`, p);
  }

  update(p: ProjetDetaille) {
    return this.http.put<ProjetDetaille>(`${this.api}/update`, p);
  }

  delete(id: number) {
    return this.http.delete<void>(`${this.api}/delete/${id}`);
  }

  assignProjet(projetDetailleId: number, projetId: number) {
    return this.http.put<ProjetDetaille>(
      `${this.api}/assign-projet/${projetDetailleId}/${projetId}`, {}
    );
  }
}
