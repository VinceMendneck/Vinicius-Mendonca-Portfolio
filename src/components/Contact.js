import { useState, useEffect } from "react";
import { Container, Row, Col } from "react-bootstrap";
import emailjs from '@emailjs/browser';
import { IMaskInput } from 'react-imask';
import contactImg from "../assets/images/contact-img.png";
import 'animate.css';
import TrackVisibility from 'react-on-screen';

export const Contact = () => {
  const formInitialDetails = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: ''
  };
  const [formDetails, setFormDetails] = useState(formInitialDetails);
  const [buttonText, setButtonText] = useState('Enviar');
  const [status, setStatus] = useState({});
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isPhoneFocused, setIsPhoneFocused] = useState(false);

  useEffect(() => {
    emailjs.init('X4thsFgjeTx0D6AcR');
  }, []);

  const validateField = (category, value) => {
    let error = '';
    if (category === 'firstName' || category === 'lastName') {
      const nameRegex = /^[a-zA-ZÀ-ÿ\s-]*$/;
      if (!value) {
        error = 'Este campo é obrigatório';
      } else if (!nameRegex.test(value)) {
        error = 'Apenas letras, espaços, acentos e hífens são permitidos';
      }
    } else if (category === 'email') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!value) {
        error = 'Este campo é obrigatório';
      } else if (!emailRegex.test(value)) {
        error = 'Digite um email válido';
      }
    } else if (category === 'phone' && value) {
      const phoneRegex = /^\(\d{2}\) 9\d{4}-\d{4}$/;
      if (!phoneRegex.test(value)) {
        error = '';
      }
    }
    return error;
  };

  const onFormUpdate = (category, value) => {
    setFormDetails({
      ...formDetails,
      [category]: value
    });
  };

  const onFieldBlur = (category, value) => {
    setTouched({
      ...touched,
      [category]: true
    });
    setErrors({
      ...errors,
      [category]: validateField(category, value)
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setTouched({
      firstName: true,
      lastName: true,
      email: true,
      phone: true,
      message: true
    });

    const newErrors = {
      firstName: validateField('firstName', formDetails.firstName),
      lastName: validateField('lastName', formDetails.lastName),
      email: validateField('email', formDetails.email),
      phone: validateField('phone', formDetails.phone),
      message: formDetails.message ? '' : 'Este campo é obrigatório'
    };

    setErrors(newErrors);

    const { phone, ...requiredErrors } = newErrors;
    if (Object.values(requiredErrors).some(error => error)) {
      setStatus({ success: false, message: 'Por favor, corrija os erros no formulário.' });
      return;
    }

    setButtonText("Enviando...");

    try {
      const result = await emailjs.sendForm(
        'service_niqfura',
        'template_mxd7fcm',
        e.target
      );

      setButtonText('Enviar');
      setFormDetails(formInitialDetails);
      setErrors({});
      setTouched({});
      setIsPhoneFocused(false);
      setStatus({ success: true, message: 'Mensagem enviada com sucesso!' });
      console.log('Email enviado com sucesso:', result.text);
    } catch (error) {
      setButtonText('Enviar');
      setStatus({ success: false, message: 'Algo deu errado, por favor tente novamente mais tarde.' });
      console.error('Erro ao enviar email:', error);
    }
  };

  return (
    <section className="contact" id="connect">
      <Container>
        <Row className="align-items-center">
          <Col size={12} md={6}>
            <TrackVisibility partialVisibility offset={50}>
              {({ isVisible }) => (
                <div className={isVisible ? "slide-in-left image-container" : "image-container image-hidden"}>
                  <img src={contactImg} alt="Contact Us" />
                </div>
              )}
            </TrackVisibility>
          </Col>
          <Col size={12} md={6}>
            <TrackVisibility partialVisibility offset={50}>
              {({ isVisible }) => (
                <div className={isVisible ? "slide-in-right form-container" : "form-container form-hidden"}>
                  <h2>Entre em Contato</h2>
                  <form onSubmit={handleSubmit}>
                    <Row>
                      <Col size={12} sm={6} className="px-1">
                        <input
                          type="text"
                          name="firstName"
                          value={formDetails.firstName}
                          placeholder="Nome*"
                          onChange={(e) => onFormUpdate('firstName', e.target.value)}
                          onBlur={(e) => onFieldBlur('firstName', e.target.value)}
                        />
                        {errors.firstName && touched.firstName && <p className="error">{errors.firstName}</p>}
                      </Col>
                      <Col size={12} sm={6} className="px-1">
                        <input
                          type="text"
                          name="lastName"
                          value={formDetails.lastName}
                          placeholder="Sobrenome*"
                          onChange={(e) => onFormUpdate('lastName', e.target.value)}
                          onBlur={(e) => onFieldBlur('lastName', e.target.value)}
                        />
                        {errors.lastName && touched.lastName && <p className="error">{errors.lastName}</p>}
                      </Col>
                      <Col size={12} sm={6} className="px-1">
                        <input
                          type="email"
                          name="email"
                          value={formDetails.email}
                          placeholder="E-mail*"
                          onChange={(e) => onFormUpdate('email', e.target.value)}
                          onBlur={(e) => onFieldBlur('email', e.target.value)}
                        />
                        {errors.email && touched.email && <p className="error">{errors.email}</p>}
                      </Col>
                      <Col size={12} sm={6} className="px-1">
                        <IMaskInput
                          type="tel"
                          name="phone"
                          mask="(00) 00000-0000"
                          value={formDetails.phone}
                          onAccept={(value) => onFormUpdate('phone', value)}
                          onBlur={() => {
                            onFieldBlur('phone', formDetails.phone);
                            setIsPhoneFocused(false);
                          }}
                          onFocus={() => setIsPhoneFocused(true)}
                          placeholder={isPhoneFocused || formDetails.phone ? "(00) 00000-0000" : "Celular"}
                          overwrite={true}
                          lazy={true}
                        />
                        {errors.phone && touched.phone && <p className="error">{errors.phone}</p>}
                      </Col>
                      <Col size={12} className="px-1">
                        <textarea
                          name="message"
                          rows="6"
                          value={formDetails.message}
                          placeholder="Mensagem*"
                          onChange={(e) => onFormUpdate('message', e.target.value)}
                          onBlur={(e) => onFieldBlur('message', e.target.value)}
                        ></textarea>
                        {errors.message && touched.message && <p className="error">{errors.message}</p>}
                        <button type="submit" aria-label="Enviar mensagem">
                          <span>{buttonText}</span>
                        </button>
                      </Col>
                      {status.message && (
                        <Col>
                          <p className={status.success === false ? "danger" : "success"}>
                            {status.message}
                          </p>
                        </Col>
                      )}
                    </Row>
                  </form>
                </div>
              )}
            </TrackVisibility>
          </Col>
        </Row>
      </Container>
    </section>
  );
};