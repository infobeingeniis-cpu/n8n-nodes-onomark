# n8n-nodes-onomark

n8n community node for the **ONOMARK API**: trademark answers per query for
nine registers — the United States and the European Union queried live, and
Canada, Singapore, Brazil, Chile, Colombia, Peru and Ecuador answered from
ONOMARK's own register databases, each with its coverage note (verdict,
matches and a plain-language risk
explanation), plus European validations — EU VAT with consultation number,
IBAN structure, email format and mail-server checks, and an SME combined
check.

Billing is by prepaid credits: **25 free trial credits** (valid 15 days, no
card), packs of 1,000 / 6,250 / 33,000 credits for €10 / €50 / €200. Paid
credits never expire. If a check cannot be completed, the call returns 502
and the charge is fully refunded.

- Get a key in the developer panel: https://onomark.com/developers/panel/
- Full API reference (OpenAPI): https://github.com/infobeingeniis-cpu/onomark-api
- Support: support@onomark.com

## Installation

In n8n, go to **Settings → Community Nodes → Install** and enter:

```text
n8n-nodes-onomark
```

Or install it manually in your n8n instance:

```bash
npm install n8n-nodes-onomark
```

## Credentials

Create an **ONOMARK API** credential with your API key (it starts with
`onmk_`). The key is sent as the `x-api-key` header on every call.

Testing the credential performs one email check: with a valid key that costs
1 credit; an invalid key is rejected with 401 and is never charged.

## Operations

| Resource | Operation | API endpoint | Cost |
| --- | --- | --- | --- |
| Validation | Validate VAT | `POST /v1/validate/vat` | 1 credit |
| Validation | Validate IBAN | `POST /v1/validate/iban` | 1 credit |
| Validation | Validate Email | `POST /v1/validate/email` | 1 credit |
| Bundle | SME Combined Check | `POST /v1/bundle/sme` | 20 credits |
| Trademark | Search Trademarks | `POST /v1/trademarks/search` | 100 → 50 credits |

Every operation returns the API envelope:

```json
{
  "data": { "query": "nike", "verdict": "conflict", "matches": ["..."], "total_matches": 8 },
  "credits_charged": 100,
  "balance_after": 900,
  "latency_ms": 1430
}
```

Errors surface as node errors with the API's machine-readable code
(`insufficient_credits`, `key_revoked`, `rate_limited`, `source_unavailable`,
and others). Enable **Continue On Fail** on the node to receive them as
output items instead.

## Development

```bash
npm install
npm run build   # compiles TypeScript and copies the node icon into dist/
```

## License

MIT. The API itself is a paid service under the
[ONOMARK Terms of Service](https://onomark.com/terms/).
