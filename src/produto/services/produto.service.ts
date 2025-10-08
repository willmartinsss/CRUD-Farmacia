import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, ILike } from 'typeorm';
import { Categoria } from '../../categoria/entities/categoria.entity';
import { Produto } from '../entities/produto.entity';

@Injectable()
export class ProdutoService {
  constructor(
    @InjectRepository(Produto)
    private produtoRepository: Repository<Produto>,
    @InjectRepository(Categoria)
    private categoriaRepository: Repository<Categoria>,
  ) {}

  async criar(produto: any) {
    const categoria = await this.categoriaRepository.findOneBy({
      id: produto.categoriaId,
    });
    if (!categoria) throw new NotFoundException('Categoria não encontrada');

    const novoProduto = this.produtoRepository.create({
      nome: produto.nome,
      preco: produto.preco,
      descricao: produto.descricao,
      categoria,
    });

    return await this.produtoRepository.save(novoProduto);
  }

  async listarTodos() {
    return await this.produtoRepository.find();
  }

  async buscarPorId(id: number) {
    const produto = await this.produtoRepository.findOneBy({ id });
    if (!produto) throw new NotFoundException('Produto não encontrado');
    return produto;
  }

  async buscarPorNome(nome: string) {
    return await this.produtoRepository.find({
      where: { nome: ILike(`%${nome}%`) },
    });
  }

  async atualizar(id: number, dados: any) {
    const produto = await this.buscarPorId(id);

    if (dados.categoriaId) {
      const categoria = await this.categoriaRepository.findOneBy({
        id: dados.categoriaId,
      });
      if (!categoria) throw new NotFoundException('Categoria não encontrada');
      produto.categoria = categoria;
    }

    Object.assign(produto, dados);
    return await this.produtoRepository.save(produto);
  }

  async deletar(id: number) {
    const produto = await this.buscarPorId(id);
    return await this.produtoRepository.remove(produto);
  }
}
