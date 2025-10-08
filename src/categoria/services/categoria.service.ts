import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, ILike } from 'typeorm';
import { Categoria } from '../entities/categoria.entity';

@Injectable()
export class CategoriaService {
  constructor(
    @InjectRepository(Categoria)
    private categoriaRepository: Repository<Categoria>,
  ) {}

  async criar(categoria: Categoria) {
    return await this.categoriaRepository.save(categoria);
  }

  async listarTodas() {
    return await this.categoriaRepository.find();
  }

  async buscarPorId(id: number) {
    const categoria = await this.categoriaRepository.findOneBy({ id });
    if (!categoria) throw new NotFoundException('Categoria não encontrada');
    return categoria;
  }

  async buscarPorNome(nome: string) {
    return await this.categoriaRepository.find({
      where: { nome: ILike(`%${nome}%`) },
    });
  }

  async atualizar(id: number, dados: Categoria) {
    const categoria = await this.buscarPorId(id);
    Object.assign(categoria, dados);
    return await this.categoriaRepository.save(categoria);
  }

  async deletar(id: number) {
    const categoria = await this.buscarPorId(id);
    return await this.categoriaRepository.remove(categoria);
  }
}
