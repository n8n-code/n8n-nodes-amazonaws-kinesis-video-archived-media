import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { defaultDescription } from './resources/default';

export class AmazonawsKinesisVideoArchivedMedia implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Amazonaws Kinesis Video Archived Media',
		name: 'N8nDevAmazonawsKinesisVideoArchivedMedia',
		icon: { light: 'file:./amazonaws-kinesis-video-archived-media.png', dark: 'file:./amazonaws-kinesis-video-archived-media.dark.png' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'n8n community node for Amazonaws Kinesis Video Archived Media API',
		defaults: { name: 'Amazonaws Kinesis Video Archived Media' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevAmazonawsKinesisVideoArchivedMediaApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: '={{\$credentials.url}}',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Default",
					"value": "Default",
					"description": ""
				}
			],
			"default": ""
		},
		...defaultDescription
		],
	};
}
