import { faker } from '@faker-js/faker';

export interface NewUser {
    name:string;
    email:string;
    password: string;
    title: 'Mr' |'Mrs';
    day:string;
    month:string;
    year:string;
    firstName:string;
    lastName: string;
    company:string;
    address1:string;
    address2:string;
    country:string;
    state:string;
    city:string;
    zipCode:string;
    mobile:string;  
}

const COUNTRIES = [
    'India',
    'United States',
    'Canada',
    'Australia',
    'Israel',
    'New Zealand',
    'Singapore',
]as const;

export function buildUser(overrides:Partial<NewUser> = {}): NewUser {
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    return{
        name: `${firstName} ${lastName}`,
        email:faker.internet.email({ firstName, lastName, provider: `qa.${Date.now()}.test`}).toLowerCase(),
        password: faker.internet.password({length: 12}),
        title:faker.helpers.arrayElement(['Mr', 'Mrs']),
        day: String(faker.number.int({min:1, max:30})),
        month: faker.helpers.arrayElement (['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']),
        year: String(faker.number.int({min:1980, max:2030})),
        firstName,
        lastName,
        company: faker.company.name(),
        address1: faker.location.streetAddress(),
        address2: faker.location.secondaryAddress(),
        country: faker.helpers.arrayElement(COUNTRIES),
        state: faker.location.state(),
        city: faker.location.city(),
        zipCode: faker.location.zipCode(),
        mobile:faker.phone.number({style:'national'}),
        ...overrides, 
    };
}

    export interface cardData{
        nameOnCard:string;
        cardNumber:string;
        cvc:string;
        expiryMonth:string;
        expiryYear:string;
    }


    export function buildCard(name:string): cardData{
        return{
            nameOnCard: name,
            cardNumber: '422211114444',
            cvc: String(faker.number.int({min:100,max:999})),
            expiryMonth: String(faker.number.int({min:1, max:12})).padStart(2,'0'),
            expiryYear: String(faker.number.int({min:2026, max:2038})),
        }
    }

