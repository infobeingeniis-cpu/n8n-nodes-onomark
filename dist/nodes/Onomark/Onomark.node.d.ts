import type { IExecuteFunctions, INodeExecutionData, INodeType, INodeTypeDescription } from 'n8n-workflow';
/**
 * ONOMARK node: trademark answers for nine registers (US and EU live;
 * Canada, Singapore, Brazil, Chile, Colombia, Peru and Ecuador from
 * ONOMARK's own register databases), plus EU VAT, IBAN
 * and email validation. One operation per API endpoint. Every operation
 * returns the API envelope: { data, credits_charged, balance_after,
 * latency_ms }.
 */
export declare class Onomark implements INodeType {
    description: INodeTypeDescription;
    execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]>;
}
