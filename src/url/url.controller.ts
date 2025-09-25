import { Body, Controller, Get, Param, Post, Res } from '@nestjs/common';
import { UrlService } from './url.service';

@Controller('url')
export class UrlController {
    constructor(
        private readonly urlService: UrlService
    ) {}

    @Post('shorten')
    shorten(@Body('originalUrl') originalUrl: string) {
        const url = this.urlService.shorten(originalUrl);
        return { shortUrl : `http://localhost:3000/url/${url.shortCode}` };
    }

    @Get(':shortCode')
    redirectUrl(@Param('shortCode') shortCode: string, @Res() res) {
        const url = this.urlService.findShortCode(shortCode);
        return res.redirect(url);
    }
}
