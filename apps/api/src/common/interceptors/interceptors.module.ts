import { Module, APP_INTERCEPTOR } from '@nestjs/common';
import { ResponseInterceptor } from './response.interceptor';

@Module({
  providers: [
    {
      provide: APP_INTERCEPTOR,
      useClass: ResponseInterceptor,
    },
  ],
})
export class InterceptorsModule {}
