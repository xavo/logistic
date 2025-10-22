import {
    CanActivate,
    ExecutionContext,
    Inject,
    Injectable,
    UnauthorizedException,
} from '@nestjs/common';
import {Reflector} from '@nestjs/core';
import {authenticationService} from '@shared/Infrastructure/authenticationService';
import {Request} from 'express';
@Injectable()
export class AuthGuard implements CanActivate {
    constructor(
        @Inject(authenticationService)
        protected authService: authenticationService,
        @Inject(Reflector)
        protected readonly reflector: Reflector,
    ) {}

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const isPublic = this.reflector.get<boolean>(
            'isPublic',
            context.getHandler(),
        );

        if (isPublic) {
            return true;
        }
        const request = context.switchToHttp().getRequest<Request>();
        const token = request.header('authorization');

        if (!token) {
            throw new UnauthorizedException('A Authorization header is needed');
        }

        try {
            const userInfo = await this.authService.authenticate(token);
            request['user'] = userInfo;
        } catch (error: unknown) {
            throw new UnauthorizedException((error as Error).message);
        }
        return true;
    }
}
