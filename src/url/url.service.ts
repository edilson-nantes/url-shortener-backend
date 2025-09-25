import { Injectable } from '@nestjs/common';
import { Url } from './url.entity';

@Injectable()
export class UrlService {
    private urls: Url[] = [];
    private idCounter = 1;

    shorten(originalUrl: string): Url {
        const shortCode = Math.random().toString(36).substring(2, 8);
        const url: Url = { id: this.idCounter++, originalUrl, shortCode };
        this.urls.push(url);

        return url;
    }

    findShortCode(shortCode: string) {
        const url = this.urls.find((u) => u.shortCode === shortCode);

        if (!url) {
            throw new Error('Short code not found');
        }
        
        return url.originalUrl;
    }
}
