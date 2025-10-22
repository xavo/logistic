import {Inject, Injectable} from '@nestjs/common';
import {JwtService} from '@nestjs/jwt';
import {Logger} from '@shared/Domain/Logger';
export type User = {
    guid: string;
    username: string;
};

@Injectable()
export class authenticationService {
    constructor(
        @Inject(JwtService)
        private readonly jwtService: JwtService,
        @Inject('Logger') private readonly logger: Logger,
    ) {}

    authenticate(jwtToken: string): User {
        return this.getPayload(jwtToken);
    }

    private getPayload(jwtToken: string): User {
        try {
            const payload = this.jwtService.decode<User>(jwtToken);
            return payload;
        } catch (error) {
            this.logger.error(
                '[AuthenticationService] JWT token could not be verified',
                {error},
            );
            throw new Error('JWT token could not be verified');
        }
    }
}
