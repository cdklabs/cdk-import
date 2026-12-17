import * as CloudFormation from '@aws-sdk/client-cloudformation';
import * as ServiceCatalog from '@aws-sdk/client-service-catalog';
import { ProxyAgent } from 'proxy-agent';

const agent = new ProxyAgent({ host: process.env.HTTPS_PROXY || process.env.https_proxy });

const awsOptions = {
  ...(process.env.HTTPS_PROXY || process.env.https_proxy) && {
    requestHandler: {
      httpAgent: agent,
      httpsAgent: agent,
    },
  },
} satisfies CloudFormation.ClientDefaults & ServiceCatalog.ClientDefaults;

/**
 * Create an AWS service client
 * @param cls the class to use to create the client
 * @returns the created client including proxy settings
 */
export function createAwsClient<T extends { new(args: typeof awsOptions): InstanceType<T> }>(cls: T): InstanceType<T> {
  return new cls(awsOptions);
}