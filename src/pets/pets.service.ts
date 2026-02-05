import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class PetsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createPetDto: any) {
    // Adicionamos o await aqui para esperar o banco criar o pet
    return await this.prisma.pet.create({
      data: {
        nome: String(createPetDto.nome),
        especie: String(createPetDto.especie),
        ownerId: Number(createPetDto.ownerId),
      },
    });
  }

  async findAll() {
    // Esperamos o banco retornar a lista de todos os pets
    return await this.prisma.pet.findMany({
      include: { owner: true }
    });
  }

  async findOne(id: number) {
    // Esperamos o banco buscar um pet específico pelo ID
    return await this.prisma.pet.findUnique({
      where: { id },
      include: { owner: true }
    });
  }

  async update(id: number, updatePetDto: any) {
    return await this.prisma.pet.update({
      where: { id },
      data: updatePetDto,
    });
  }

  async remove(id: number) {
    return await this.prisma.pet.delete({
      where: { id },
    });
  }
}