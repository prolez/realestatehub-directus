export default ({ action }, { services, exceptions, env }) => {
	const { MailService } = services;
	const { ServiceUnavailableException } = exceptions;

	action('contacts.items.create', async ({ schema, payload }) => {
		// Si la source n'est pas p9p
		if (payload.source !== '4') return;

		const mailService = new MailService({ schema });

		try {
			await mailService.send({
				subject: "Nouvelle demande de contact",
				to: [env.EMAIL_SMTP_USER],
				template: {
					name: "new-contact",
					data: {
						contact: payload
					}
				}
			});
		} catch (error) {
			throw new ServiceUnavailableException(error);
		}
	});
};
