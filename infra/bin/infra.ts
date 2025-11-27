import { App } from 'aws-cdk-lib';
import { CartStack } from '../lib/cart-service/cart-stack';

const envAPS = { account: '036346596583', region: 'eu-north-1' };
const app = new App();

new CartStack(app, 'cart-stack', { env: envAPS });
