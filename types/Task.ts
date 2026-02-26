export type Task = {
  id: string;
  title: string;
  completed: boolean;
  category: 'Pessoal' | 'Trabalho' | 'Estudos'; // Desafio 7.5
};