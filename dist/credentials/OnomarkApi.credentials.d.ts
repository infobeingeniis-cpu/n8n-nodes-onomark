import type { IAuthenticateGeneric, ICredentialTestRequest, ICredentialType, INodeProperties } from 'n8n-workflow';
/**
 * ONOMARK API credential: a single API key sent as the `x-api-key` header.
 * Get a key in the developer panel: https://onomark.com/developers/panel/
 */
export declare class OnomarkApi implements ICredentialType {
    name: string;
    displayName: string;
    documentationUrl: string;
    properties: INodeProperties[];
    authenticate: IAuthenticateGeneric;
    test: ICredentialTestRequest;
}
