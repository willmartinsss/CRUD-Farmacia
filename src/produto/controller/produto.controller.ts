import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  ParseIntPipe,
} from '@nestjs/common';
import { ProdutoService } from '../services/produto.service';

@Controller('produtos')
export class ProdutoController {
  constructor(private readonly produtoService: ProdutoService) {}

  @Post()
  criar(@Body() produto: any) {
    return this.produtoService.criar(produto);
  }

  @Get()
  listar() {
    return this.produtoService.listarTodos();
  }

  @Get('search')
  buscarPorNome(@Query('nome') nome: string) {
    return this.produtoService.buscarPorNome(nome);
  }

  @Get(':id')
  buscarPorId(@Param('id', ParseIntPipe) id: number) {
    return this.produtoService.buscarPorId(id);
  }

  @Put(':id')
  atualizar(@Param('id', ParseIntPipe) id: number, @Body() produto: any) {
    return this.produtoService.atualizar(id, produto);
  }

  @Delete(':id')
  deletar(@Param('id', ParseIntPipe) id: number) {
    return this.produtoService.deletar(id);
  }
}
