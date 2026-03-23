import { IsNotEmpty, IsNumber, IsString, Min } from 'class-validator';

export class CreateProductDto {
  @IsString({ message: 'ชื่อสินค้าต้องเป็นข้อความนะครับ' })
  @IsNotEmpty({ message: 'กรุณาระบุชื่อสินค้า' })
  name: string;

  @IsNumber()
  @Min(0, { message: 'ราคาห้ามติดลบสิคนดี' })
  price: number;
}
