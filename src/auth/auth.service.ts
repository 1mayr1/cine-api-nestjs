import {
    BadRequestException,
    Injectable,
    UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';
import { Repository } from 'typeorm';
import { LoginDto } from './dto/login.dto.js';
import { RegisterDto } from './dto/register.dto.js';
import { Usuario } from './entities/usuario.entity.js';

@Injectable()
export class AuthService {
    constructor(
        @InjectRepository(Usuario)
        private readonly usuarioRepository: Repository<Usuario>,
        private readonly jwtService: JwtService,
    ) {}

    async register(registerDto: RegisterDto) {
        const existe = await this.usuarioRepository.findOne({
        where: { email: registerDto.email },
        });
        if (existe) {
        throw new BadRequestException('Correo electrónico ya registrado');
        }

        const hashedPassword = await bcrypt.hash(registerDto.password, 10);

        const usuario = this.usuarioRepository.create({
        nombre: registerDto.nombre,
        email: registerDto.email,
        password: hashedPassword,
        });

        const guardado = await this.usuarioRepository.save(usuario);
        const { password, ...resultado } = guardado;
        return resultado;
    }

    async login(loginDto: LoginDto) {
        const usuario = await this.usuarioRepository
        .createQueryBuilder('usuario')
        .addSelect('usuario.password')
        .where('usuario.email = :email', { email: loginDto.email })
        .getOne();

        if (!usuario) {
        throw new UnauthorizedException('Credenciales incorrectas');
        }

        const passwordValido = await bcrypt.compare(
        loginDto.password,
        usuario.password,
        );
        if (!passwordValido) {
        throw new UnauthorizedException('Credenciales incorrectas');
        }

        const payload = {
        sub: usuario.idUsuario,
        email: usuario.email,
        nombre: usuario.nombre,
        };

        return {
        access_token: await this.jwtService.signAsync(payload),
        usuario: {
            idUsuario: usuario.idUsuario,
            nombre: usuario.nombre,
            email: usuario.email,
        },
        };
    }
}