
type crdentials = {
    email: string;
    password: string
}

export const loginPayload = {
    email: 'venkat@demo.com',
    password: 'Venkat@2000'
}

export const valid: crdentials={
    email: 'venkat@demo.com',
    password: 'Venkat@2000'
}

export const invalid: crdentials = {
    email: 'Invalid@email.com',
    password: 'Invalid'
}