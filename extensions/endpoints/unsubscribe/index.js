export default (router, { services, exceptions }) => {
    const { ItemsService } = services;
    const { ServiceUnavailableException, InvalidQueryException } = exceptions;

    router.get('/', (req, res, next) => {

        const contactService = new ItemsService('contacts', { schema: req.schema });
    
        (async () => {
            try {
                const contact = await contactService.readByQuery({
                    filter: {
                        email: { _eq: req?.query?.h }
                    }
                });
                if (contact.length > 0) {
                    await contactService.deleteOne(contact[0].id);
                    return res.send('Votre demande de désinscription a bien été prise en compte. Nous vous remercions.');
                } else {
                    return next(new InvalidQueryException("L'adresse demandée est invalide"));
                }
            } catch (err) {
                return next(new ServiceUnavailableException(err.message))
            }
        })();
    });

};
