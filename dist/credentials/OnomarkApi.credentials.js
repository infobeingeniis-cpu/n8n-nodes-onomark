"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OnomarkApi = void 0;
/**
 * ONOMARK API credential: a single API key sent as the `x-api-key` header.
 * Get a key in the developer panel: https://onomark.com/developers/panel/
 */
class OnomarkApi {
    name = 'onomarkApi';
    displayName = 'ONOMARK API';
    documentationUrl = 'https://onomark.com/developers/';
    properties = [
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
    authenticate = {
        type: 'generic',
        properties: {
            headers: {
                'x-api-key': '={{$credentials.apiKey}}',
            },
        },
    };
    // The test performs one email check (1 credit with a valid key).
    // An invalid key is rejected with 401 and is never charged.
    test = {
        request: {
            baseURL: 'https://nqnqpbusjrsartwjfznu.supabase.co/functions/v1/onomark-gateway',
            url: '/v1/validate/email',
            method: 'POST',
            body: { email: 'test@example.com' },
        },
    };
}
exports.OnomarkApi = OnomarkApi;
//# sourceMappingURL=OnomarkApi.credentials.js.map