import {Module} from '@nestjs/common';
import {EventConsumer} from '@shared/Domain/EventBus/EventConsumer';
import {CommonModule} from './common.module';

@Module({
    imports: [CommonModule],
    providers: [
        {
            provide: 'EventConsumers',
            useFactory: (...subscribers: EventConsumer[]) => subscribers,
            inject: [],
        },
    ],
    exports: ['EventConsumers'],
})
export class ConsumersModule {}
