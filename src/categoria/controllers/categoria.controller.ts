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
import { CategoriaService } from '../services/categoria.service';
import { Categoria } from '../entities/categoria.entity';

@Controller('categorias')
export class CategoriaController {
  constructor(private readonly categoriaService: CategoriaService) {}

  @Post()
  criar(@Body() categoria: Categoria) {
    return this.categoriaService.criar(categoria);
  }

  @Get()
  listar() {
    return this.categoriaService.listarTodas();
  }

  @Get('search')
  buscarPorNome(@Query('nome') nome: string) {
    return this.categoriaService.buscarPorNome(nome);
  }

  @Get(':id')
  buscarPorId(@Param('id', ParseIntPipe) id: number) {
    return this.categoriaService.buscarPorId(id);
  }

  @Put(':id')
  atualizar(
    @Param('id', ParseIntPipe) id: number,
    @Body() categoria: Categoria,
  ) {
    return this.categoriaService.atualizar(id, categoria);
  }

  @Delete(':id')
  deletar(@Param('id', ParseIntPipe) id: number) {
    return this.categoriaService.deletar(id);
  }
}
