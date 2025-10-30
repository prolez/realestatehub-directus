const { SitemapStream, streamToPromise } = require('sitemap');
const { Readable } = require('stream');
const path = require('path');
const { createGzip } = require('zlib');

export default (router, { services, exceptions }) => {

    const { ItemsService } = services;
    const { ServiceUnavailableException } = exceptions;

    router.get('/les-programmes.xml', (req, res) => {
        res.header('Content-Type', 'application/xml');
        res.header('Content-Encoding', 'gzip');

        const sitemapStream = new SitemapStream({
            hostname: 'https://www.prdev.fr/les-programmes/'
        });

        const pipeline = sitemapStream.pipe(createGzip());

        const service = new ItemsService('locations', { schema: req.schema, accountability: req.accountability });
        service.readByQuery({ filter: { "_and": [ { "programs": { "id": { "_neq": null } } }, { "programs": { "status": { "_eq": "published"} } } ] }, fields: ['*.*'] })
            .then((results) => {
                for (const location of results) {
                    const locslug = location.city_slug + '-' + location.zipcode;
                    sitemapStream.write({
                        changefreq: 'daily',
                        priority: .8,
                        url: locslug
                    });
                    for (const program of location.programs) {
                        sitemapStream.write({
                            changefreq: 'daily',
                            priority: .8,
                            url: locslug + '/' + program.title_slug + '/' + program.id
                        });
                    }
                }

                // Stream write the response
                sitemapStream.end();
                pipeline.pipe(res);
            });
    });
    
    router.get('/guides-et-conseils.xml', (req, res) => {
        res.header('Content-Type', 'application/xml');
        res.header('Content-Encoding', 'gzip');

        const sitemapStream = new SitemapStream({
            hostname: 'https://www.prdev.fr/'
        });

        const pipeline = sitemapStream.pipe(createGzip());

        const service = new ItemsService('articles_categories', { schema: req.schema, accountability: req.accountability });
        service.readByQuery({ filter: { "_and": [ { "articles": { "id": { "_neq": null } } }, { "articles": { "status": { "_eq": "published"} } } ] }, fields: ['*.*'] })
            .then((results) => {
                for (const articles_category of results) {
                    sitemapStream.write({
                        changefreq: 'daily',
                        priority: .8,
                        url: 'guides-et-conseils/' + articles_category.name_slug
                    });
                    for (const article of articles_category.articles) {
                        sitemapStream.write({
                            changefreq: 'daily',
                            priority: .8,
                            url: 'article/' + article.title_slug + '/' + article.id
                        });
                    }
                }

                // Stream write the response
                sitemapStream.end();
                pipeline.pipe(res);
            });
    });
};
