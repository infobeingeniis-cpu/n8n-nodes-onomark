import type {
	IAuthenticateGeneric,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

/**
 * ONOMARK API credential: a single API key sent as the `x-api-key` header.
 * Get a key in the developer panel: https://onomark.com/developers/panel/
 */
export class OnomarkApi implements ICredentialType {
	name = 'onomarkApi';

	displayName = 'ONOMARK API';

	documentationUrl = 'https://onomark.com/developers/';

	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			required: true,
			description: 'Your ONOMARK API key. Keys start with onmk_.',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				'x-api-key': '={{$credentials.apiKey}}',
			},
		},
	};

	// The test performs one email check (1 credit with a valid key).
	// An invalid key is rejected with 401 and is never charged.
	test: ICredentialTestRequest = {
		request: {
			baseURL:
				'https://nqnqpbusjrsartwjfznu.supabase.co/functions/v1/onomark-gateway',
			url: '/v1/validate/email',
			method: 'POST',
			body: { email: 'test@example.com' },
		},
	};
}
