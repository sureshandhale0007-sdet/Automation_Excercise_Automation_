import dotenv from 'dotenv';

dotenv.config();

export interface EnvConfig {
    name: string;
    baseURL:string;
    apiURL: string;
}

const ENVIRONMENT: Record <string, EnvConfig> = {
    dev: {
        name:'dev',
        baseURL:'https://automationexercise.com',
        apiURL: 'https://automationexercise.com/api'
    },
    test: {
        name:'test',
        baseURL:'https://automationexercise.com',
        apiURL: 'https://automationexercise.com/api'
    },
    prod:{
        name:'prod',
        baseURL:'https://automationexercise.com',
        apiURL: 'https://automationexercise.com/api'
    },
};

const active = process.env.TEST_ENV ?? 'test'
const config = ENVIRONMENT[active];

if(!config){
    throw new Error (`Unknown TEST_ENV "${active}".Expected one from the: ${Object.keys(ENVIRONMENT).join(',')}`);
}

export const env: EnvConfig = config;

export const ai ={
    enabled: process.env.AI_ANALYSIS_ENABLED === 'true',
    apikey:process.env.OpenAI_API_KEY ?? '',
    model: process.env.AI_MODEL ?? 'gpt3.4',
};

export const credentials = {
    email: process.env.AE_EMAIL ?? '',
    password: process.env.AE_PASSWORD ??'',
};