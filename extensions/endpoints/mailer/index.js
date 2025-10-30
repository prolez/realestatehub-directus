export default (router, { services, exceptions }) => {
    const { MailService } = services;
    const { ItemsService } = services;
    const { ServiceUnavailableException, InvalidQueryException } = exceptions;

    router.get('/relaunch', (req, res, next) => {

        const mailService = new MailService({ schema: req.schema });
        const contactService = new ItemsService('contacts', { schema: req.schema });
    
        (async () => {
            try {
                const contacts = await contactService.readByQuery({
                    filter: {
                        "_and": [
                            { "email": { "_nempty": true } },
                            { "program": { "_null": true } }
                        ]
                    }
                });
                for (const contact of contacts) {
                    await mailService.send({
                        subject: "votre_compagnie s'occupe de votre projet immobilier 💪",
                        to: [contact.email],
                        template: {
                            name: 'mailing',
                            data: {
                                contact: contact
                            }
                        }
                    });
                    await new Promise(r => setTimeout(r, 2000));
                }
                res.header('Cache-control', 'max-age=0, no-cache, must-revalidate, proxy-revalidate');
                return res.send('Mail envoyé avec succès');
            } catch (err) {
                return next(new ServiceUnavailableException(err.message))

            }
        })();
    });

    router.get('/contact/:id', (req, res, next) => {

        const mailService = new MailService({ schema: req.schema });
        const contactService = new ItemsService('contacts', { schema: req.schema });
    
        (async () => {
            try {
                const contact = await contactService.readOne(req?.params?.id, {
                    fields: ['*', 'program.title', 'program.location.city', 'program.location.zipcode', 'program.images.directus_files_id']
                });
                if (!contact.email) return next(new InvalidQueryException("contact email cannot be empty"));
                const template = contact.program ? 'mailing-for-programs' : 'mailing';
                await mailService.send({
                    subject: "votre_compagnie s'occupe de votre projet immobilier 💪",
                    to: [contact.email],
                    template: {
                        name: template,
                        data: {
                            contact: contact
                        }
                    }
                });
                res.header('Cache-control', 'max-age=0, no-cache, must-revalidate, proxy-revalidate');
                return res.send('Mail envoyé avec succès');
            } catch (err) {
                return next(new ServiceUnavailableException(err.message))
            }
        })();
    });

    router.get('/program/:id', (req, res, next) => {

        const mailService = new MailService({ schema: req.schema });
        const contactService = new ItemsService('contacts', { schema: req.schema });
    
        (async () => {
            try {
                const contacts = await contactService.readByQuery({
                    filter: {
                        "_and": [
                            { "email": { "_nempty": true } },
                            { "program": { "id": { "_eq": req?.params?.id } } }
                        ]
                    },
                    fields: ['*', 'program.title', 'program.location.city', 'program.location.zipcode', 'program.images.directus_files_id']
                });
                for (const contact of contacts) {
                    await mailService.send({
                        subject: "votre_compagnie s'occupe de votre projet immobilier 💪",
                        to: [contact.email],
                        template: {
                            name: 'mailing-for-programs',
                            data: {
                                contact: contact
                            }
                        }
                    });
                    await new Promise(r => setTimeout(r, 2000));
                }
                res.header('Cache-control', 'max-age=0, no-cache, must-revalidate, proxy-revalidate');
                return res.send('Mail envoyé avec succès');
            } catch (err) {
                return next(new ServiceUnavailableException(err.message))
            }
        })();
    });

};
