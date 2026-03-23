import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable } from '@nestjs/common';

export type JwtPayload = {
  userId: number;
  email: string;
  role: string;
  iat?: number;
  exp?: number;
};

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(), // สั่งให้ยามไปค้นหาบัตร JWT จาก Header ชื่อ Authorization
      ignoreExpiration: false, // บัตรหมดอายุคือไล่ตะเพิด! (เราตั้งไว้ 1 ชม.)
      secretOrKey:
        'cb3a89e472a514d3a2c0bc3ec51b0f98363a17df9a07b7b25821c1763a12ff31', // Secret ตัวเดียวกับที่เซ็ตใน auth.module.ts เป๊ะๆ
    });
  }

  // ถ้าผ่านมาถึงตรงนี้ได้ แสดงว่าบัตรคิวเป็นของจริง! NestJS จะแกะข้อมูลคืนมาให้เรา
  validate(payload: JwtPayload) {
    // ข้อมูลนี้จะถูกนำไปแปะไว้ที่ตัวแปร req.user ให้เราเอาไปใช้ต่อได้ทันที
    return { userId: payload.userId, email: payload.email, role: payload.role };
  }
}
