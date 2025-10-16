import { Module } from '@nestjs/common';
import { AgriculturalProductController } from '../controllers/agricultural-product.controller';

@Module({
  controllers: [AgriculturalProductController],
  providers: [],
  exports: [],
})
export class AgriculturalModule {}