import { IsInt, IsNumber, IsOptional, IsString, Min } from 'class-validator';

export class CreateProdutoDto {
  @IsString()
  nome: string;

  @IsString()
  categoria: string;

  @IsOptional()
  @IsString()
  codigo?: string;

  @IsNumber()
  @Min(0)
  preco: number;

  @IsInt()
  @Min(0)
  estoque: number;
}
