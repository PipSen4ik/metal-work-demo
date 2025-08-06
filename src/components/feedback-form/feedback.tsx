import React, {useRef, useState} from 'react';
import emailjs from '@emailjs/browser';

import feedbackCss from "./feedbackCss.module.scss";

import {Field, Formik, FormikErrors} from 'formik';
import {validateChecbox, validateName, validatePhone} from "@/components/feedback-form/validate-functions";
import {formatPhone} from "@/components/feedback-form/help-functions";
import Link from "next/link";

interface FeedbackFormObjectType {
    name: string,
    phone: string,
    isPolicy: boolean
}

const Feedback = () => {
    const submitRef = useRef(null);
    const [isSent, setSent] = useState(0);

    const submit = (values: FeedbackFormObjectType) => {
        setSent(1);
        // @ts-ignore
        submitRef.current.style = "background-color: #44944A; color: #ECE5DA; border-color: #44944A"
        // @ts-ignore
        emailjs.send('', '', values, {
                publicKey: '',
            })
            .then(
                () => {

                },
                (error) => {
                    setSent(2);
                    // @ts-ignore
                    submitRef.current.style = "background-color: #E02020; color: #ECE5DA; border-color: #E02020"
                },
            );
    }

    const isError = (errors: FormikErrors<{ name: string; phone: string; isPolicy: boolean; }> | {
        [s: string]: unknown;
    } | ArrayLike<unknown>) => {
        let answer = undefined
        let errorsArr = Object.values(errors)
        let countErrors = Object.values(errors).length
        if (countErrors > 1) {
            answer = "Неверный формат или не все поля заполнены."
        } else if (countErrors == 1) {
            answer = `${errorsArr[0]}`
        }

        return <div className={feedbackCss.errorAnswer}><p>{answer}</p></div>
    }


    return <Formik
        initialValues={{name: '', phone: '', isPolicy: false}}
        onSubmit={submit}
    >
        {({
              values,
              setFieldValue,
              errors,
              handleSubmit,
              isSubmitting,
          }) => (
            <form onSubmit={handleSubmit}
                  className={`${feedbackCss.form} ${Object.values(errors).length > 0 ? feedbackCss.errorAnswer : ""}`}>
                <div className={`${feedbackCss.name} ${errors.name ? feedbackCss.errorBRD : ""}`}>
                    <Field type={"text"} name={"name"} maxLength={30} placeholder={"Имя"} validate={validateName}/>
                </div>
                <div
                    className={`${feedbackCss.phone} ${errors.phone ? feedbackCss.errorBRD : ""}`}>
                    <Field type={"tel"} name={"phone"} placeholder={"+7 (___) ___-__-__"}
                           onChange={(e: { target: { value: string; }; }) => {
                               const formattedValue = formatPhone(e.target.value, values.phone);
                               setFieldValue('phone', formattedValue);
                           }}
                           onKeyDown={(e: { key: string; target: { value: string; }; }) => {
                               if (e.key === 'Backspace') {
                                   const currentValue = e.target.value.replace(/\D/g, '');
                                   if (currentValue.length > 1) {
                                       const newValue = currentValue.slice(0, -1);
                                       const formattedValue = formatPhone(newValue, values.phone);
                                       setFieldValue('phone', formattedValue);
                                   } else {
                                       setFieldValue('phone', "");
                                   }
                               }
                           }}
                           validate={validatePhone}/>
                </div>
                <button ref={submitRef} type={"submit"} disabled={isSubmitting} className={feedbackCss.submit}>
                    {isSent === 1 ? "Отправлено" : isSent === 2 ? "Ошибка" : "Оставить заявку"}
                </button>
                {Object.values(errors).length > 0 ? isError(errors) : <></>}
                <div className={feedbackCss.isPolicy}>
                    <Field type={"checkbox"} name={"isPolicy"} id={"FormIsPolicy"}
                           validate={validateChecbox}/>
                    <label htmlFor={"FormIsPolicy"}>
                        <p>Нажимая кнопку,
                            вы даёте согласие на <Link href={"/privacy"}
                                                    target={"_blank"}>обработку своих персональных данных.</Link>
                        </p>
                    </label>
                </div>
            </form>
        )}
    </Formik>
}

export default Feedback;
