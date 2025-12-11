import { Test, TestingModule } from '@nestjs/testing';
import { JwtService } from '@nestjs/jwt';
import { UnauthorizedException } from '@nestjs/common';
import { AuthService } from './auth.service';
import { PrismaService } from '@/prisma/prisma.service';

describe('AuthService', () => {
  let service: AuthService;
  let prismaService: PrismaService;
  let jwtService: JwtService;

  const mockPrismaService = {
    adminUser: {
      findUnique: jest.fn(),
    },
  };

  const mockJwtService = {
    sign: jest.fn(),
    verify: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: PrismaService, useValue: mockPrismaService },
        { provide: JwtService, useValue: mockJwtService },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
    prismaService = module.get<PrismaService>(PrismaService);
    jwtService = module.get<JwtService>(JwtService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('login', () => {
    it('should return access token on successful login', async () => {
      const loginDto = { username: 'admin', password: 'admin123' };
      const user = {
        id: '1',
        email: 'admin@test.com',
        username: 'admin',
        password: 'admin123',
        isActive: true,
      };

      mockPrismaService.adminUser.findUnique.mockResolvedValue(user);
      mockJwtService.sign.mockReturnValue('token123');

      const result = await service.login(loginDto);

      expect(result).toHaveProperty('accessToken');
      expect(result).toHaveProperty('user');
      expect(result.user.username).toBe('admin');
      expect(mockJwtService.sign).toHaveBeenCalled();
    });

    it('should throw UnauthorizedException for invalid username', async () => {
      const loginDto = { username: 'invalid', password: 'password' };

      mockPrismaService.adminUser.findUnique.mockResolvedValue(null);

      await expect(service.login(loginDto)).rejects.toThrow(UnauthorizedException);
    });

    it('should throw UnauthorizedException for invalid password', async () => {
      const loginDto = { username: 'admin', password: 'wrong' };
      const user = {
        id: '1',
        email: 'admin@test.com',
        username: 'admin',
        password: 'admin123',
        isActive: true,
      };

      mockPrismaService.adminUser.findUnique.mockResolvedValue(user);

      await expect(service.login(loginDto)).rejects.toThrow(UnauthorizedException);
    });

    it('should throw UnauthorizedException for inactive user', async () => {
      const loginDto = { username: 'admin', password: 'admin123' };
      const user = {
        id: '1',
        email: 'admin@test.com',
        username: 'admin',
        password: 'admin123',
        isActive: false,
      };

      mockPrismaService.adminUser.findUnique.mockResolvedValue(user);

      await expect(service.login(loginDto)).rejects.toThrow(UnauthorizedException);
    });
  });

  describe('validateUser', () => {
    it('should return user object for valid user', async () => {
      const user = {
        id: '1',
        email: 'admin@test.com',
        username: 'admin',
        password: 'hashed',
        isActive: true,
      };

      mockPrismaService.adminUser.findUnique.mockResolvedValue(user);

      const result = await service.validateUser('1');

      expect(result).toHaveProperty('id');
      expect(result).toHaveProperty('email');
      expect(result).toHaveProperty('username');
    });

    it('should return null for non-existent user', async () => {
      mockPrismaService.adminUser.findUnique.mockResolvedValue(null);

      const result = await service.validateUser('invalid-id');

      expect(result).toBeNull();
    });

    it('should return null for inactive user', async () => {
      const user = {
        id: '1',
        email: 'admin@test.com',
        username: 'admin',
        password: 'hashed',
        isActive: false,
      };

      mockPrismaService.adminUser.findUnique.mockResolvedValue(user);

      const result = await service.validateUser('1');

      expect(result).toBeNull();
    });
  });

  describe('validateToken', () => {
    it('should return payload for valid token', async () => {
      const payload = { sub: '1', email: 'admin@test.com' };

      mockJwtService.verify.mockReturnValue(payload);

      const result = await service.validateToken('token123');

      expect(result).toEqual(payload);
    });

    it('should throw UnauthorizedException for invalid token', async () => {
      mockJwtService.verify.mockImplementation(() => {
        throw new Error('Invalid token');
      });

      await expect(service.validateToken('invalid')).rejects.toThrow(UnauthorizedException);
    });
  });
});
