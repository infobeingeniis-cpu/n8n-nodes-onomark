"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Onomark = void 0;
const n8n_workflow_1 = require("n8n-workflow");
const BASE_URL = 'https://nqnqpbusjrsartwjfznu.supabase.co/functions/v1/onomark-gateway';
/**
 * ONOMARK node: trademark answers for nine registers (US and EU live;
 * Canada, Singapore, Brazil, Chile, Colombia, Peru and Ecuador from
 * ONOMARK's own register databases), plus EU VAT, IBAN
 * and email validation. One operation per API endpoint. Every operation
 * returns the API envelope: { data, credits_charged, balance_after,
 * latency_ms }.
 */
class Onomark {
    description = {
        displayName: 'ONOMARK',
        name: 'onomark',
        icon: 'file:onomark.svg',
        group: ['transform'],
        version: 1,
        subtitle: '={{$parameter["operation"]}}',
        description: 'Trademark answers for nine registers (US and EU live; Canada, Singapore, Brazil, Chile, Colombia, Peru and Ecuador from ONOMARK\u2019s own databases), plus EU VAT, IBAN and email validation',
        defaults: { name: 'ONOMARK' },
        inputs: ['main'],
        outputs: ['main'],
        credentials: [{ name: 'onomarkApi', required: true }],
        properties: [
            {
                displayName: 'Resource',
                name: 'resource',
                type: 'options',
                noDataExpression: true,
                options: [
                    { name: 'Validation', value: 'validation' },
                    { name: 'Bundle', value: 'bundle' },
                    { name: 'Trademark', value: 'trademark' },
                ],
                default: 'trademark',
            },
            {
                displayName: 'Operation',
                name: 'operation',
                type: 'options',
                noDataExpression: true,
                displayOptions: { show: { resource: ['validation'] } },
                options: [
                    {
                        name: 'Validate VAT',
                        value: 'validateVat',
                        action: 'Validate an EU VAT number',
                        description: 'Validate an EU VAT number (1 credit)',
                    },
                    {
                        name: 'Validate IBAN',
                        value: 'validateIban',
                        action: 'Validate an IBAN structure',
                        description: "Validate an IBAN's structure (1 credit)",
                    },
                    {
                        name: 'Validate Email',
                        value: 'validateEmail',
                        action: 'Check an email address',
                        description: 'Check an email address format and mail server (1 credit)',
                    },
                ],
                default: 'validateVat',
            },
            {
                displayName: 'Operation',
                name: 'operation',
                type: 'options',
                noDataExpression: true,
                displayOptions: { show: { resource: ['bundle'] } },
                options: [
                    {
                        name: 'SME Combined Check',
                        value: 'bundleSme',
                        action: 'Run the SME combined check',
                        description: 'VAT + IBAN + email + company data in one call (20 credits)',
                    },
                ],
                default: 'bundleSme',
            },
            {
                displayName: 'Operation',
                name: 'operation',
                type: 'options',
                noDataExpression: true,
                displayOptions: { show: { resource: ['trademark'] } },
                options: [
                    {
                        name: 'Search Trademarks',
                        value: 'searchTrademarks',
                        action: 'Search trademarks in nine registers',
                        description: 'Verdict, matches and risk explanation for a name (100 to 50 credits by monthly volume)',
                    },
                ],
                default: 'searchTrademarks',
            },
            // --- validateVat fields ---
            {
                displayName: 'Country Code',
                name: 'countryCode',
                type: 'string',
                required: true,
                default: '',
                placeholder: 'IE',
                description: 'EU member state code of the VAT number',
                displayOptions: { show: { resource: ['validation'], operation: ['validateVat'] } },
            },
            {
                displayName: 'VAT Number',
                name: 'vatNumber',
                type: 'string',
                required: true,
                default: '',
                placeholder: '6388047V',
                description: 'The VAT number without the country prefix',
                displayOptions: { show: { resource: ['validation'], operation: ['validateVat'] } },
            },
            {
                displayName: 'Requester Country Code',
                name: 'requesterCountryCode',
                type: 'string',
                default: '',
                placeholder: 'ES',
                description: 'Optional. Your own country code. Provide together with your VAT number to receive the official consultation number',
                displayOptions: { show: { resource: ['validation'], operation: ['validateVat'] } },
            },
            {
                displayName: 'Requester VAT Number',
                name: 'requesterVatNumber',
                type: 'string',
                default: '',
                description: 'Optional. Your own VAT number. It must be a real VAT number: the EU VIES service rejects fictitious requester numbers',
                displayOptions: { show: { resource: ['validation'], operation: ['validateVat'] } },
            },
            // --- validateIban field ---
            {
                displayName: 'IBAN',
                name: 'iban',
                type: 'string',
                required: true,
                default: '',
                placeholder: 'DE89 3704 0044 0532 0130 00',
                description: 'IBAN, with or without spaces',
                displayOptions: {
                    show: {
                        resource: ['validation', 'bundle'],
                        operation: ['validateIban', 'bundleSme'],
                    },
                },
            },
            // --- validateEmail / bundleSme email field ---
            {
                displayName: 'Email',
                name: 'email',
                type: 'string',
                required: true,
                default: '',
                placeholder: 'someone@example.com',
                description: 'Email address to check. Mailbox existence is never claimed',
                displayOptions: {
                    show: {
                        resource: ['validation', 'bundle'],
                        operation: ['validateEmail', 'bundleSme'],
                    },
                },
            },
            // --- bundleSme VAT fields ---
            {
                displayName: 'VAT Country Code',
                name: 'bundleVatCountryCode',
                type: 'string',
                required: true,
                default: '',
                placeholder: 'IE',
                description: 'EU member state code of the VAT number to check',
                displayOptions: { show: { resource: ['bundle'], operation: ['bundleSme'] } },
            },
            {
                displayName: 'VAT Number',
                name: 'bundleVatNumber',
                type: 'string',
                required: true,
                default: '',
                placeholder: '6388047V',
                description: 'The VAT number without the country prefix',
                displayOptions: { show: { resource: ['bundle'], operation: ['bundleSme'] } },
            },
            {
                displayName: 'Requester Country Code',
                name: 'bundleRequesterCountryCode',
                type: 'string',
                default: '',
                placeholder: 'ES',
                description: 'Optional. Your own country code, to receive the official consultation number',
                displayOptions: { show: { resource: ['bundle'], operation: ['bundleSme'] } },
            },
            {
                displayName: 'Requester VAT Number',
                name: 'bundleRequesterVatNumber',
                type: 'string',
                default: '',
                description: 'Optional. Your own VAT number. It must be a real VAT number: the EU VIES service rejects fictitious requester numbers',
                displayOptions: { show: { resource: ['bundle'], operation: ['bundleSme'] } },
            },
            // --- searchTrademarks fields ---
            {
                displayName: 'Name',
                name: 'name',
                type: 'string',
                required: true,
                default: '',
                placeholder: 'nike',
                description: 'The name to examine (minimum 2 characters)',
                displayOptions: { show: { resource: ['trademark'], operation: ['searchTrademarks'] } },
            },
            {
                displayName: 'Countries',
                name: 'countries',
                type: 'multiOptions',
                options: [
                    { name: 'Brazil', value: 'BR' },
                    { name: 'Canada', value: 'CA' },
                    { name: 'Chile', value: 'CL' },
                    { name: 'Colombia', value: 'CO' },
                    { name: 'Ecuador', value: 'EC' },
                    { name: 'European Union', value: 'EU' },
                    { name: 'Peru', value: 'PE' },
                    { name: 'Singapore', value: 'SG' },
                    { name: 'United States', value: 'US' },
                ],
                default: ['US', 'CA'],
                description: 'Registers to search (US and EU are queried live; the rest are answered from ONOMARK\u2019s own register databases, each with its coverage note)',
                displayOptions: { show: { resource: ['trademark'], operation: ['searchTrademarks'] } },
            },
            {
                displayName: 'Limit',
                name: 'limit',
                type: 'number',
                typeOptions: { minValue: 1, maxValue: 10 },
                default: 10,
                description: 'Maximum matches to return (1-10)',
                displayOptions: { show: { resource: ['trademark'], operation: ['searchTrademarks'] } },
            },
        ],
    };
    async execute() {
        const items = this.getInputData();
        const results = [];
        for (let i = 0; i < items.length; i++) {
            const resource = this.getNodeParameter('resource', i);
            const operation = this.getNodeParameter('operation', i);
            let path = '';
            const body = {};
            if (resource === 'validation' && operation === 'validateVat') {
                path = '/v1/validate/vat';
                body.country_code = this.getNodeParameter('countryCode', i);
                body.vat_number = this.getNodeParameter('vatNumber', i);
                const reqCountry = this.getNodeParameter('requesterCountryCode', i);
                const reqVat = this.getNodeParameter('requesterVatNumber', i);
                if (reqCountry)
                    body.requester_country_code = reqCountry;
                if (reqVat)
                    body.requester_vat_number = reqVat;
            }
            else if (resource === 'validation' && operation === 'validateIban') {
                path = '/v1/validate/iban';
                body.iban = this.getNodeParameter('iban', i);
            }
            else if (resource === 'validation' && operation === 'validateEmail') {
                path = '/v1/validate/email';
                body.email = this.getNodeParameter('email', i);
            }
            else if (resource === 'bundle' && operation === 'bundleSme') {
                path = '/v1/bundle/sme';
                const vat = {
                    country_code: this.getNodeParameter('bundleVatCountryCode', i),
                    vat_number: this.getNodeParameter('bundleVatNumber', i),
                };
                const reqCountry = this.getNodeParameter('bundleRequesterCountryCode', i);
                const reqVat = this.getNodeParameter('bundleRequesterVatNumber', i);
                if (reqCountry)
                    vat.requester_country_code = reqCountry;
                if (reqVat)
                    vat.requester_vat_number = reqVat;
                body.vat = vat;
                body.iban = this.getNodeParameter('iban', i);
                body.email = this.getNodeParameter('email', i);
            }
            else if (resource === 'trademark' && operation === 'searchTrademarks') {
                path = '/v1/trademarks/search';
                body.name = this.getNodeParameter('name', i);
                body.countries = this.getNodeParameter('countries', i);
                body.limit = this.getNodeParameter('limit', i);
            }
            else {
                throw new n8n_workflow_1.NodeOperationError(this.getNode(), `Unsupported operation: ${resource}/${operation}`, { itemIndex: i });
            }
            try {
                const response = (await this.helpers.httpRequestWithAuthentication.call(this, 'onomarkApi', {
                    method: 'POST',
                    url: `${BASE_URL}${path}`,
                    body,
                    json: true,
                }));
                results.push({ json: response, pairedItem: { item: i } });
            }
            catch (error) {
                if (this.continueOnFail()) {
                    results.push({
                        json: { error: error.message },
                        pairedItem: { item: i },
                    });
                }
                else {
                    throw new n8n_workflow_1.NodeOperationError(this.getNode(), error, {
                        itemIndex: i,
                    });
                }
            }
        }
        return [results];
    }
}
exports.Onomark = Onomark;
//# sourceMappingURL=Onomark.node.js.map