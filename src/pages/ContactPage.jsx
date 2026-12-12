import { useState } from 'react';
import contactImg from '../assets/imgcontact.webp';
import { FiMapPin, FiMail, FiPhone } from 'react-icons/fi';
import { contactMessagesApi } from '../api/endpoints';
import { focusFirstError } from '../utils/formFeedback.js';
import { flyAway } from '../utils/flyToCart.js';
import { useJustAdded } from '../hooks/useJustAdded.js';
import { useEmailCheck } from '../hooks/useEmailCheck.js';
import { isValidEmailFormat } from '../utils/email.js';
import { isValidMacedonianPhone } from '../utils/validateOrder.js';

const initialValues = {
    fullName: '',
    email: '',
    phoneNumber: '',
    message: '',
};

function validateContactForm(values) {
    const errors = {};

    if (!values.fullName.trim()) {
        errors.fullName = 'Целото име е задолжително.';
    }

    if (!values.email.trim()) {
        errors.email = 'Е-пошта е задолжителна.';
    } else if (!isValidEmailFormat(values.email)) {
        errors.email = 'Ве молиме внесете валидна е-пошта.';
    }

    if (values.phoneNumber.trim() && !isValidMacedonianPhone(values.phoneNumber)) {
        errors.phoneNumber = 'Внесете валиден македонски број (пр. 070123456 или +38970123456).';
    }

    if (!values.message.trim()) {
        errors.message = 'Пораката е задолжителна.';
    }

    return errors;
}

function ContactPage() {
    const [values, setValues] = useState(initialValues);
    const [fieldErrors, setFieldErrors] = useState({});
    const [submitting, setSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState('');
    const [submitSuccess, setSubmitSuccess] = useState('');
    const [justSent, markSent] = useJustAdded(2500);
    const { suggestion, checkEmail, clearSuggestion, scheduleSuggestion } = useEmailCheck();

    const handleChange = (field) => (e) => {
        const nextValues = { ...values, [field]: e.target.value };
        setValues(nextValues);
        if (field === 'email') scheduleSuggestion(e.target.value);

        if (fieldErrors[field]) {
            const nextErrors = validateContactForm(nextValues);
            setFieldErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
        }
    };

    const setEmailError = (domainError) => {
        if (domainError) setFieldErrors((prev) => ({ ...prev, email: domainError }));
    };

    const handleEmailBlur = async () => {
        if (!values.email.trim()) return;
        setEmailError(await checkEmail(values.email));
    };

    const applySuggestion = () => {
        setValues((prev) => ({ ...prev, email: suggestion }));
        setFieldErrors((prev) => ({ ...prev, email: undefined }));
        clearSuggestion();
        checkEmail(suggestion).then(setEmailError);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitError('');
        setSubmitSuccess('');

        const errors = validateContactForm(values);
        setFieldErrors(errors);
        if (Object.keys(errors).length > 0) {
            focusFirstError(e.currentTarget);
            return;
        }

        const form = e.currentTarget;
        const submitButton = form.querySelector('button[type="submit"]');
        setSubmitting(true);
        try {
            const domainError = await checkEmail(values.email);
            if (domainError) {
                setFieldErrors({ email: domainError });
                focusFirstError(form);
                return;
            }

            const phoneNumber = values.phoneNumber.trim();
            await contactMessagesApi.create({
                fullName: values.fullName.trim(),
                email: values.email.trim(),
                // Optional: leave the field out entirely when empty.
                ...(phoneNumber && { phoneNumber }),
                message: values.message.trim(),
            });

            setSubmitSuccess('Пораката е успешно испратена. Ќе до добиете одговор наскоро. Ви благодариме!');
            setValues(initialValues);
            clearSuggestion();
            setFieldErrors({});
            markSent();
            flyAway(submitButton);
        } catch (err) {
            const { message, fieldErrors: apiFieldErrors } = extractContactError(err);
            setSubmitError(message);
            if (Object.keys(apiFieldErrors).length > 0) {
                setFieldErrors((prev) => ({ ...prev, ...apiFieldErrors }));
            }
        } finally {
            setSubmitting(false);
        }
    };

    function extractContactError(err) {
        let raw = typeof err === 'string' ? err : err?.message || '';
        if (raw.startsWith('Error: ')) raw = raw.replace('Error: ', '');

        try {
            const parsed = JSON.parse(raw);

            // Prefer details[0] like: "phoneNumber: Невалиден телефонски број"
            const firstDetail = Array.isArray(parsed.details) ? parsed.details[0] : '';
            if (firstDetail && firstDetail.includes(':')) {
                const [field, ...rest] = firstDetail.split(':');
                const text = rest.join(':').trim();
                return {
                    message: text,
                    fieldErrors: { [field.trim()]: text },
                };
            }

            return {
                message: parsed.message || 'Настана грешка при испраќањето на пораката.',
                fieldErrors: {},
            };
        } catch {
            return {
                message: raw || 'Настана грешка при испраќањето на пораката.',
                fieldErrors: {},
            };
        }
    }

    return (
        <div className="page page--info page--contact">
            <div className="contact-layout">
                <div className="contact-layout__text">
                    <h1>Контакт</h1>
                    <p>Имате прашање за нашиот мед, сакате да дознаете повеќе за производите или да направите нарачка?</p>
                    <p>Слободно контактирајте нè. Со задоволство ќе ви одговориме!</p>
                    <hr className="ormed-divider" />
                    <h3>Контактирајте нè</h3>
                    <div className={"contact-group"}>
                        <h3 className={'contact-title'}>
                            <FiMapPin className="contact-icon" aria-hidden="true" />
                            <span>Локација</span>
                        </h3>
                        <span className={"contact-span"}>Во срцето на Малешевијата – Берово</span>
                    </div>
                    <div className={"contact-group"}>
                        <h3 className={'contact-title'}>
                            <FiMail className="contact-icon" aria-hidden="true" />
                            <span>Е-пошта</span>
                        </h3>
                        <span className={"contact-span"}>info@ormed.mk</span>
                    </div>
                    <div className={"contact-group"}>
                        <h3 className={'contact-title'}>
                            <FiPhone className="contact-icon" aria-hidden="true" />
                            <span>Телефон</span>
                        </h3>
                        <span className={"contact-span"}>+389 70 123 456</span>
                    </div>
                </div>

                <div className="contact-layout__image">
                    <img src={contactImg} alt="ОрМед контакт" />
                </div>
            </div>
            <hr className="ormed-divider" />
            <section className="contact-form-section" aria-labelledby="contact-form-title">
                <h2 id="contact-form-title">Испратете ни порака</h2>

                <form className="contact-form" onSubmit={handleSubmit} noValidate>
                    <label>
                        Име и Презиме *
                        <input
                            type="text"
                            value={values.fullName}
                            onChange={handleChange('fullName')}
                            aria-invalid={Boolean(fieldErrors.fullName)}
                            placeholder="Петар Петровски"
                        />
                        {fieldErrors.fullName && <span className="field-error">{fieldErrors.fullName}</span>}
                    </label>

                    <label>
                        Е-пошта *
                        <input
                            type="email"
                            value={values.email}
                            onChange={handleChange('email')}
                            onBlur={handleEmailBlur}
                            aria-invalid={Boolean(fieldErrors.email)}
                            placeholder="you@gmail.com"
                        />
                        {fieldErrors.email && <span className="field-error">{fieldErrors.email}</span>}
                        {suggestion && (
                            <button type="button" className="field-hint" onClick={applySuggestion}>
                                Дали мислевте <strong>{suggestion}</strong>?
                            </button>
                        )}
                    </label>

                    <label>
                        Телефон (Опционално)
                        <input
                            type="tel"
                            value={values.phoneNumber}
                            onChange={handleChange('phoneNumber')}
                            aria-invalid={Boolean(fieldErrors.phoneNumber)}
                            placeholder="+389 70 123 456"
                        />
                        {fieldErrors.phoneNumber && <span className="field-error">{fieldErrors.phoneNumber}</span>}
                    </label>

                    <label>
                        Порака *
                        <textarea
                            value={values.message}
                            onChange={handleChange('message')}
                            aria-invalid={Boolean(fieldErrors.message)}
                            placeholder="Внесете ја вашата порака..."
                            rows={6}
                        />
                        {fieldErrors.message && <span className="field-error">{fieldErrors.message}</span>}
                    </label>

                    {submitError && <p className="contact-form__status contact-form__status--error">{submitError}</p>}
                    {submitSuccess && <p className="contact-form__status contact-form__status--success">{submitSuccess}</p>}

                    <button
                        type="submit"
                        className={`button${submitting ? ' is-loading' : ''}${justSent ? ' is-added' : ''}`}
                        disabled={submitting}
                        aria-busy={submitting}
                    >
                        {submitting && <span className="spinner" aria-hidden="true" />}
                        {submitting ? 'Се испраќа...' : justSent ? 'Испратено ✓' : 'Испрати'}
                    </button>
                </form>
            </section>

        </div>

    );
}

export default ContactPage;