import { useCallback } from 'react';

export interface PayUOptions {
    key: string;
    txnid: string;
    amount: string | number;
    productinfo: string;
    firstname: string;
    email: string;
    phone: string;
    surl: string;
    furl: string;
    hash: string;
    env?: 'test' | 'prod';
    [key: string]: any;
}

export const usePayU = () => {
    const submitPayUForm = useCallback((options: PayUOptions) => {
        const { env = 'test', ...restOptions } = options;
        const actionUrl = env === 'prod' 
            ? 'https://secure.payu.in/_payment' 
            : 'https://test.payu.in/_payment';

        const form = document.createElement('form');
        form.setAttribute('method', 'post');
        form.setAttribute('action', actionUrl);
        form.style.display = 'none';

        Object.keys(restOptions).forEach(key => {
            if (restOptions[key] !== undefined && restOptions[key] !== null) {
                const hiddenField = document.createElement('input');
                hiddenField.setAttribute('type', 'hidden');
                hiddenField.setAttribute('name', key);
                hiddenField.setAttribute('value', String(restOptions[key]));
                form.appendChild(hiddenField);
            }
        });

        document.body.appendChild(form);
        form.submit();
    }, []);

    return { submitPayUForm };
};
