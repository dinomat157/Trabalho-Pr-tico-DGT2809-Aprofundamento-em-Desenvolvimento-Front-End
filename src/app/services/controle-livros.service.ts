import { Injectable } from '@angular/core';
import { Livro } from '../models/livro';

@Injectable({
  providedIn: 'root'
})
export class ControleLivrosService {
  livros: Array<Livro> = [
    { codigo: 1, codEditora: 1, titulo: 'Angular para Iniciantes', resumo: 'Guia completo de Angular', autores: ['João Silva', 'Maria Santos'] },
    { codigo: 2, codEditora: 2, titulo: 'JavaScript Avançado', resumo: 'Técnicas avançadas de JavaScript', autores: ['Pedro Oliveira'] },
    { codigo: 3, codEditora: 3, titulo: 'TypeScript Essencial', resumo: 'Fundamentos de TypeScript', autores: ['Ana Costa', 'Carlos Pereira'] }
  ];

  constructor() { }

  obterLivros(): Array<Livro> {
    return this.livros;
  }

  incluir(livro: Livro): void {
    const maxCodigo = this.livros.reduce((max, livro) => livro.codigo > max ? livro.codigo : max, 0);
    livro.codigo = maxCodigo + 1;
    this.livros.push(livro);
  }

  excluir(codigo: number): void {
    const index = this.livros.findIndex(livro => livro.codigo === codigo);
    if (index >= 0) {
      this.livros.splice(index, 1);
    }
  }
}