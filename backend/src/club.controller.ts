import { Body, Controller, Get, Post } from '@nestjs/common';
import { ContactDto } from './contact.dto';

@Controller()
export class ClubController {
  @Get('health')
  health() {
    return { status: 'ok', service: 'northstar-fitness-api' };
  }

  @Get('plans')
  membershipPlans() {
    return [
      { name: 'Essential', monthly: 49, yearly: 39 },
      { name: 'All access', monthly: 79, yearly: 65 },
      { name: 'Founders club', monthly: 129, yearly: 109 },
    ];
  }

  @Post('contact')
  contact(@Body() contact: ContactDto) {
    return {
      received: true,
      name: contact.name,
      notice: 'Demo only: this message is not emailed or stored.',
    };
  }
}
