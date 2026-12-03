import React, { useState } from 'react';
import styled from 'styled-components';
import { BookOpen, CheckCircle2, AlertCircle, Printer, Send } from 'lucide-react';
import LegalLayout from '../components/legal/LegalLayout';
import { LEGAL_CONFIG } from '../config/legalConfig';

const SheetHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
  padding-bottom: 1.25rem;
  margin-bottom: 1.75rem;
  border-bottom: 2px solid var(--bg-dominante);
`;

const SheetBadge = styled.div`
  background-color: var(--bg-profundo);
  color: var(--text-sobre-azul-titulo);
  padding: 0.85rem 1.25rem;
  border-radius: var(--radius-md);
  border-left: 4px solid var(--audaces-acento);

  span {
    display: block;
    font-size: var(--fs-xs);
    color: var(--text-sobre-azul-acento);
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }

  strong {
    font-family: var(--font-heading);
    font-size: 1.15rem;
    letter-spacing: 0.02em;
  }
`;

const SectionBanner = styled.h2`
  background-color: var(--bg-dominante);
  color: var(--text-sobre-azul-titulo);
  font-size: 1rem;
  padding: 0.65rem 1rem;
  border-radius: var(--radius-sm);
  margin: 2rem 0 1.25rem 0;
`;

const Label = styled.label`
  display: block;
  font-size: var(--fs-sm);
  font-weight: 600;
  color: ${({ $hasError }) =>
    $hasError ? 'var(--estado-error)' : 'var(--text-sobre-claro-titulo)'};
  margin-bottom: 0.35rem;
`;

const Input = styled.input`
  width: 100%;
  padding: 0.65rem 0.85rem;
  border: 1.5px solid
    ${({ $hasError }) => ($hasError ? 'var(--estado-error)' : 'var(--input-borde)')};
  border-radius: var(--radius-sm);
  font-family: var(--font-body);
  font-size: var(--fs-body);
  color: var(--text-sobre-claro-titulo);
  background-color: ${({ $hasError }) => ($hasError ? '#FEF2F2' : 'var(--bg-blanco)')};
  transition: var(--transition-base);

  &:focus {
    outline: none;
    border-color: ${({ $hasError }) =>
    $hasError ? 'var(--estado-error)' : 'var(--bg-dominante)'};
    box-shadow: 0 0 0 3px
      ${({ $hasError }) =>
    $hasError ? 'rgba(220, 38, 38, 0.16)' : 'rgba(0, 59, 113, 0.14)'};
  }
`;

const Select = styled.select`
  width: 100%;
  padding: 0.65rem 0.85rem;
  border: 1.5px solid
    ${({ $hasError }) => ($hasError ? 'var(--estado-error)' : 'var(--input-borde)')};
  border-radius: var(--radius-sm);
  font-family: var(--font-body);
  font-size: var(--fs-body);
  color: var(--text-sobre-claro-titulo);
  background-color: var(--bg-blanco);
  transition: var(--transition-base);

  &:focus {
    outline: none;
    border-color: var(--bg-dominante);
    box-shadow: 0 0 0 3px rgba(0, 59, 113, 0.14);
  }
`;

const Textarea = styled.textarea`
  width: 100%;
  min-height: 100px;
  padding: 0.65rem 0.85rem;
  border: 1.5px solid
    ${({ $hasError }) => ($hasError ? 'var(--estado-error)' : 'var(--input-borde)')};
  border-radius: var(--radius-sm);
  font-family: var(--font-body);
  font-size: var(--fs-body);
  color: var(--text-sobre-claro-titulo);
  background-color: ${({ $hasError }) => ($hasError ? '#FEF2F2' : 'var(--bg-blanco)')};
  resize: vertical;
  transition: var(--transition-base);

  &:focus {
    outline: none;
    border-color: ${({ $hasError }) =>
    $hasError ? 'var(--estado-error)' : 'var(--bg-dominante)'};
    box-shadow: 0 0 0 3px
      ${({ $hasError }) =>
    $hasError ? 'rgba(220, 38, 38, 0.16)' : 'rgba(0, 59, 113, 0.14)'};
  }
`;

const FieldError = styled.span`
  display: flex;
  align-items: center;
  gap: 0.3rem;
  color: var(--estado-error);
  font-size: var(--fs-xs);
  font-weight: 600;
  margin-top: 0.35rem;
`;

const RadioCard = styled.label`
  display: flex;
  align-items: flex-start;
  gap: 0.65rem;
  padding: 1rem;
  border-radius: var(--radius-md);
  border: 1.5px solid
    ${({ $selected }) => ($selected ? 'var(--bg-dominante)' : 'var(--borde-sobre-claro)')};
  background-color: ${({ $selected }) =>
    $selected ? 'var(--bg-alterno)' : 'var(--bg-blanco)'};
  cursor: pointer;
  transition: var(--transition-base);
  height: 100%;

  input {
    margin-top: 0.25rem;
    accent-color: var(--bg-dominante);
  }

  strong {
    display: block;
    color: var(--text-sobre-claro-titulo);
    font-size: var(--fs-body);
  }

  span {
    display: block;
    color: var(--text-sobre-claro-cuerpo);
    font-size: var(--fs-sm);
    line-height: 1.45;
  }
`;

const LegalNoticeBox = styled.div`
  background-color: var(--academia-badge-bg);
  border: 1px solid #FCD34D;
  color: var(--academia-badge-texto);
  padding: 1rem 1.25rem;
  border-radius: var(--radius-md);
  font-size: var(--fs-sm);
  line-height: 1.6;
  margin: 1.75rem 0;
`;

const ErrorAlert = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background-color: #FEF2F2;
  border: 1px solid #FECACA;
  color: var(--estado-error);
  padding: 0.85rem 1rem;
  border-radius: var(--radius-sm);
  font-size: var(--fs-sm);
  font-weight: 600;
  margin-bottom: 1rem;
`;

const SuccessWrapper = styled.div`
  text-align: center;
  padding: 1.5rem 0.5rem;

  h2 {
    color: var(--text-sobre-claro-titulo);
    margin: 1rem 0 0.5rem 0;
  }

  p {
    color: var(--text-sobre-claro-cuerpo);
    max-width: 600px;
    margin: 0 auto 1.5rem auto;
  }
`;

const SummaryTable = styled.div`
  text-align: left;
  background-color: var(--bg-alterno);
  border: 1px solid var(--borde-sobre-claro);
  border-radius: var(--radius-md);
  padding: 1.25rem;
  max-width: 640px;
  margin: 0 auto 1.75rem auto;
  font-size: var(--fs-sm);
  line-height: 1.65;
`;

export default function LibroReclamacionesPage() {
  const [codigoHoja] = useState(() => {
    const random = Math.floor(1000 + Math.random() * 9000);
    return `JBP-2026-${random}`;
  });

  const fechaActual = new Date().toLocaleDateString('es-PE', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });

  const [formData, setFormData] = useState({
    nombre: '',
    tipoDoc: 'DNI',
    numDoc: '',
    telefono: '',
    email: '',
    domicilio: '',
    esMenor: false,
    apoderado: '',
    tipoBien: 'Servicio – Capacitación / DIGIMODA 360 ACADEMY',
    comprobante: '',
    monto: '',
    descripcionBien: '',
    tipoRegistro: 'Reclamo',
    detalle: '',
    pedido: '',
  });

  const [fieldErrors, setFieldErrors] = useState({});
  const [enviando, setEnviando] = useState(false);
  const [enviado, setEnviado] = useState(false);
  const [errorGeneral, setErrorGeneral] = useState('');

  // Limpia el error rojo puntual cuando el usuario corrige el campo
  const clearFieldError = (fieldName) => {
    if (fieldErrors[fieldName]) {
      setFieldErrors((prev) => {
        const copy = { ...prev };
        delete copy[fieldName];
        return copy;
      });
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    clearFieldError(name);

    if (name === 'tipoDoc') {
      clearFieldError('numDoc');
      setFormData((prev) => {
        let nuevoNumDoc = prev.numDoc;
        if (value === 'DNI') {
          nuevoNumDoc = prev.numDoc.replace(/\D/g, '').slice(0, 8);
        } else if (value === 'RUC') {
          nuevoNumDoc = prev.numDoc.replace(/\D/g, '').slice(0, 11);
        } else {
          nuevoNumDoc = prev.numDoc.replace(/[^a-zA-Z0-9-]/g, '').slice(0, 15);
        }
        return { ...prev, tipoDoc: value, numDoc: nuevoNumDoc };
      });
      return;
    }

    if (name === 'numDoc') {
      if (formData.tipoDoc === 'DNI' || formData.tipoDoc === 'RUC') {
        const soloNumeros = value.replace(/\D/g, '');
        const maxLen = formData.tipoDoc === 'DNI' ? 8 : 11;
        setFormData((prev) => ({ ...prev, numDoc: soloNumeros.slice(0, maxLen) }));
        return;
      }
      const alfanumerico = value.replace(/[^a-zA-Z0-9-]/g, '').slice(0, 15);
      setFormData((prev) => ({ ...prev, numDoc: alfanumerico }));
      return;
    }

    if (name === 'telefono') {
      const soloNumeros = value.replace(/\D/g, '').slice(0, 9);
      setFormData((prev) => ({ ...prev, telefono: soloNumeros }));
      return;
    }

    if (name === 'monto') {
      const soloDecimal = value.replace(/[^0-9.]/g, '');
      setFormData((prev) => ({ ...prev, monto: soloDecimal }));
      return;
    }

    if (name === 'esMenor' && !checked) {
      clearFieldError('apoderado');
    }

    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  // Valida todos los campos obligatorios y devuelve un diccionario de errores
  const validarTodosLosCampos = () => {
    const errores = {};

    if (!formData.nombre.trim() || formData.nombre.trim().length < 4) {
      errores.nombre = 'Ingresa tus nombres y apellidos completos.';
    }

    if (!formData.numDoc.trim()) {
      errores.numDoc = 'Este campo es obligatorio.';
    } else if (formData.tipoDoc === 'DNI' && formData.numDoc.length !== 8) {
      errores.numDoc = 'El DNI debe tener exactamente 8 dígitos.';
    } else if (formData.tipoDoc === 'RUC') {
      if (formData.numDoc.length !== 11) {
        errores.numDoc = 'El RUC debe tener exactamente 11 dígitos.';
      } else if (!/^(10|20|15|17)/.test(formData.numDoc)) {
        errores.numDoc = 'El RUC debe empezar con 10, 20, 15 o 17.';
      }
    } else if (
      (formData.tipoDoc === 'CE' || formData.tipoDoc === 'Pasaporte') &&
      formData.numDoc.length < 6
    ) {
      errores.numDoc = `Ingresa un número de ${formData.tipoDoc} válido.`;
    }

    if (!formData.telefono) {
      errores.telefono = 'Ingresa tu número de celular.';
    } else if (formData.telefono.length !== 9 || !formData.telefono.startsWith('9')) {
      errores.telefono = 'Debe tener 9 dígitos y empezar con 9 (Ej. 987654321).';
    }

    if (!formData.email.trim()) {
      errores.email = 'Ingresa un correo electrónico para enviarte tu copia.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errores.email = 'Ingresa un correo electrónico válido (Ej. nombre@correo.com).';
    }

    if (!formData.domicilio.trim() || formData.domicilio.trim().length < 6) {
      errores.domicilio = 'Ingresa tu dirección completa (calle/av., distrito y provincia).';
    }

    if (formData.esMenor && !formData.apoderado.trim()) {
      errores.apoderado = 'Ingresa el nombre completo del padre, madre o apoderado.';
    }

    if (!formData.descripcionBien.trim()) {
      errores.descripcionBien = 'Describe el producto o servicio contratado.';
    }

    if (!formData.detalle.trim() || formData.detalle.trim().length < 10) {
      errores.detalle = 'Detalla los hechos ocurridos (mínimo 10 caracteres).';
    }

    if (!formData.pedido.trim() || formData.pedido.trim().length < 5) {
      errores.pedido = 'Indica cuál es tu pedido o solución esperada.';
    }

    return errores;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorGeneral('');

    const erroresDetectados = validarTodosLosCampos();
    setFieldErrors(erroresDetectados);

    const listaCamposConError = Object.keys(erroresDetectados);
    if (listaCamposConError.length > 0) {
      setErrorGeneral(
        `Por favor completa o corrige los ${listaCamposConError.length} campo(s) marcados en rojo antes de enviar.`
      );
      // Hace scroll automático al primer campo con error
      const primerInputError = document.getElementById(listaCamposConError[0]);
      if (primerInputError) {
        primerInputError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        primerInputError.focus();
      }
      return;
    }

    setEnviando(true);

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${LEGAL_CONFIG.correoLegal}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            _subject: `Libro de Reclamaciones [${codigoHoja}] - ${formData.tipoRegistro}`,
            _cc: formData.email,
            _template: 'table',
            Codigo_Hoja: codigoHoja,
            Fecha_Registro: fechaActual,
            Proveedor: `${LEGAL_CONFIG.razonSocial} (RUC ${LEGAL_CONFIG.ruc})`,
            Consumidor: formData.nombre,
            Documento: `${formData.tipoDoc}: ${formData.numDoc}`,
            Telefono: formData.telefono,
            Correo_Consumidor: formData.email,
            Domicilio: formData.domicilio,
            Apoderado_Menor: formData.esMenor ? formData.apoderado : 'No aplica',
            Tipo_Bien: formData.tipoBien,
            Comprobante_Pago: formData.comprobante || 'No especificado',
            Monto_Reclamado_PEN: formData.monto || 'No especificado',
            Descripcion_Bien: formData.descripcionBien,
            Tipo_Incidencia: formData.tipoRegistro,
            Detalle_Reclamo_Queja: formData.detalle,
            Pedido_Consumidor: formData.pedido,
          }),
        }
      );

      if (!response.ok) {
        throw new Error('No se pudo procesar el envío.');
      }

      setEnviado(true);
    } catch {
      setErrorGeneral(
        `Ocurrió un inconveniente al registrar la hoja. Por favor intenta nuevamente o escribe directamente a ${LEGAL_CONFIG.correoLegal}.`
      );
    } finally {
      setEnviando(false);
    }
  };

  return (
    <LegalLayout
      title="Libro de Reclamaciones Virtual"
      metaDescription="Libro de Reclamaciones Virtual de JACKS BUSINESS PRO E.I.R.L. (RUC 20613726692) conforme al Código de Protección y Defensa del Consumidor - INDECOPI."
      badgeText="INDECOPI · Ley N° 29571 y Ley N° 31435"
      subtitle="Canal oficial para registrar reclamos o quejas sobre nuestros productos tecnológicos o programas de formación."
    >
      <SheetHeader>
        <div>
          <h2
            className="h4 mb-1 d-flex align-items-center gap-2"
            style={{ color: 'var(--text-sobre-claro-titulo)' }}
          >
            <BookOpen size={22} color="var(--bg-dominante)" /> Hoja de Reclamación Virtual
          </h2>
          <p
            className="mb-0"
            style={{ fontSize: 'var(--fs-sm)', color: 'var(--text-sobre-claro-suave)' }}
          >
            D.S. N° 011-2011-PCM · Reglamento del Libro de Reclamaciones
          </p>
        </div>

        <SheetBadge>
          <span>Código de Registro</span>
          <strong>{codigoHoja}</strong>
          <span>Fecha: {fechaActual}</span>
        </SheetBadge>
      </SheetHeader>

      {enviado ? (
        <SuccessWrapper>
          <CheckCircle2 size={56} color="var(--estado-exito)" />
          <h2>¡Hoja de Reclamación Registrada!</h2>
          <p>
            Tu <strong>{formData.tipoRegistro.toLowerCase()}</strong> con código{' '}
            <strong>{codigoHoja}</strong> ha sido enviado a{' '}
            <strong>{LEGAL_CONFIG.razonSocial}</strong> y remitido en copia a{' '}
            <strong>{formData.email}</strong>. Daremos respuesta formal en un plazo máximo de{' '}
            <strong>15 días hábiles improrrogables</strong>.
          </p>

          <SummaryTable>
            <div>
              <strong>Proveedor:</strong> {LEGAL_CONFIG.razonSocial} (RUC: {LEGAL_CONFIG.ruc})
            </div>
            <div>
              <strong>Código:</strong> {codigoHoja} &nbsp;|&nbsp; <strong>Fecha:</strong>{' '}
              {fechaActual}
            </div>
            <div>
              <strong>Consumidor:</strong> {formData.nombre} ({formData.tipoDoc}:{' '}
              {formData.numDoc})
            </div>
            <div>
              <strong>Teléfono:</strong> {formData.telefono} &nbsp;|&nbsp; <strong>Email:</strong>{' '}
              {formData.email}
            </div>
            <div>
              <strong>Tipo:</strong> {formData.tipoRegistro} &nbsp;|&nbsp; <strong>Bien:</strong>{' '}
              {formData.tipoBien}
            </div>
            <div>
              <strong>Detalle:</strong> {formData.detalle}
            </div>
            <div>
              <strong>Pedido:</strong> {formData.pedido}
            </div>
          </SummaryTable>

          <button
            type="button"
            className="btn-jbp-primary d-inline-flex align-items-center gap-2"
            onClick={() => window.print()}
          >
            <Printer size={18} /> Imprimir o Guardar Constancia PDF
          </button>
        </SuccessWrapper>
      ) : (
        <form onSubmit={handleSubmit} noValidate>
          <SectionBanner>1. Identificación del Consumidor Reclamante</SectionBanner>
          <div className="row g-3">
            <div className="col-12">
              <Label htmlFor="nombre" $hasError={!!fieldErrors.nombre}>
                Nombres y Apellidos completos *
              </Label>
              <Input
                id="nombre"
                type="text"
                name="nombre"
                $hasError={!!fieldErrors.nombre}
                value={formData.nombre}
                onChange={handleChange}
                placeholder="Ej. Valeria Sofía Mendoza Quispe"
              />
              {fieldErrors.nombre && (
                <FieldError>
                  <AlertCircle size={13} /> {fieldErrors.nombre}
                </FieldError>
              )}
            </div>

            <div className="col-md-4">
              <Label htmlFor="tipoDoc">Tipo de Documento *</Label>
              <Select
                id="tipoDoc"
                name="tipoDoc"
                value={formData.tipoDoc}
                onChange={handleChange}
              >
                <option value="DNI">DNI</option>
                <option value="CE">Carné de Extranjería</option>
                <option value="RUC">RUC</option>
                <option value="Pasaporte">Pasaporte</option>
              </Select>
            </div>

            <div className="col-md-4">
              <Label htmlFor="numDoc" $hasError={!!fieldErrors.numDoc}>
                Número de Documento *
              </Label>
              <Input
                id="numDoc"
                type="text"
                inputMode={
                  formData.tipoDoc === 'DNI' || formData.tipoDoc === 'RUC'
                    ? 'numeric'
                    : 'text'
                }
                name="numDoc"
                $hasError={!!fieldErrors.numDoc}
                maxLength={
                  formData.tipoDoc === 'DNI'
                    ? 8
                    : formData.tipoDoc === 'RUC'
                      ? 11
                      : 15
                }
                value={formData.numDoc}
                onChange={handleChange}
                placeholder={
                  formData.tipoDoc === 'DNI'
                    ? '8 dígitos (Ej. 74859612)'
                    : formData.tipoDoc === 'RUC'
                      ? '11 dígitos (Ej. 20613726692)'
                      : 'Número de documento'
                }
              />
              {fieldErrors.numDoc && (
                <FieldError>
                  <AlertCircle size={13} /> {fieldErrors.numDoc}
                </FieldError>
              )}
            </div>

            <div className="col-md-4">
              <Label htmlFor="telefono" $hasError={!!fieldErrors.telefono}>
                Teléfono / Celular *
              </Label>
              <Input
                id="telefono"
                type="tel"
                inputMode="numeric"
                name="telefono"
                $hasError={!!fieldErrors.telefono}
                maxLength={9}
                value={formData.telefono}
                onChange={handleChange}
                placeholder="9 dígitos (Ej. 987654321)"
              />
              {fieldErrors.telefono && (
                <FieldError>
                  <AlertCircle size={13} /> {fieldErrors.telefono}
                </FieldError>
              )}
            </div>

            <div className="col-md-6">
              <Label htmlFor="email" $hasError={!!fieldErrors.email}>
                Correo Electrónico (recibirás copia) *
              </Label>
              <Input
                id="email"
                type="email"
                name="email"
                $hasError={!!fieldErrors.email}
                value={formData.email}
                onChange={handleChange}
                placeholder="usuario@correo.com"
              />
              {fieldErrors.email && (
                <FieldError>
                  <AlertCircle size={13} /> {fieldErrors.email}
                </FieldError>
              )}
            </div>

            <div className="col-md-6">
              <Label htmlFor="domicilio" $hasError={!!fieldErrors.domicilio}>
                Domicilio actual *
              </Label>
              <Input
                id="domicilio"
                type="text"
                name="domicilio"
                $hasError={!!fieldErrors.domicilio}
                value={formData.domicilio}
                onChange={handleChange}
                placeholder="Dirección, distrito y provincia"
              />
              {fieldErrors.domicilio && (
                <FieldError>
                  <AlertCircle size={13} /> {fieldErrors.domicilio}
                </FieldError>
              )}
            </div>

            <div className="col-12">
              <label
                className="d-inline-flex align-items-center gap-2"
                style={{ fontSize: 'var(--fs-sm)', cursor: 'pointer' }}
              >
                <input
                  type="checkbox"
                  name="esMenor"
                  checked={formData.esMenor}
                  onChange={handleChange}
                  style={{ accentColor: 'var(--bg-dominante)' }}
                />
                El consumidor reclamante es menor de edad
              </label>
            </div>

            {formData.esMenor && (
              <div className="col-12">
                <Label htmlFor="apoderado" $hasError={!!fieldErrors.apoderado}>
                  Nombre completo del padre, madre o representante legal *
                </Label>
                <Input
                  id="apoderado"
                  type="text"
                  name="apoderado"
                  $hasError={!!fieldErrors.apoderado}
                  value={formData.apoderado}
                  onChange={handleChange}
                  placeholder="Nombres y apellidos del apoderado"
                />
                {fieldErrors.apoderado && (
                  <FieldError>
                    <AlertCircle size={13} /> {fieldErrors.apoderado}
                  </FieldError>
                )}
              </div>
            )}
          </div>

          <SectionBanner>2. Identificación del Bien Contratado</SectionBanner>
          <div className="row g-3">
            <div className="col-md-6">
              <Label htmlFor="tipoBien">Línea de Producto o Servicio *</Label>
              <Select
                id="tipoBien"
                name="tipoBien"
                value={formData.tipoBien}
                onChange={handleChange}
              >
                <option value="Servicio – Capacitación / DIGIMODA 360 ACADEMY">
                  Servicio – Capacitación / DIGIMODA 360 ACADEMY
                </option>
                <option value="Producto – Software / Licencia Audaces">
                  Producto – Software / Licencia Audaces
                </option>
                <option value="Servicio – Consultoría Informática o Diseño">
                  Servicio – Consultoría Informática o Diseño
                </option>
              </Select>
            </div>

            <div className="col-md-3">
              <Label htmlFor="comprobante">N° Boleta / Factura (opcional)</Label>
              <Input
                id="comprobante"
                type="text"
                name="comprobante"
                value={formData.comprobante}
                onChange={handleChange}
                placeholder="Ej. F001-00045"
              />
            </div>

            <div className="col-md-3">
              <Label htmlFor="monto">Monto reclamado S/ (opcional)</Label>
              <Input
                id="monto"
                type="text"
                inputMode="decimal"
                name="monto"
                value={formData.monto}
                onChange={handleChange}
                placeholder="Ej. 350.00"
              />
            </div>

            <div className="col-12">
              <Label htmlFor="descripcionBien" $hasError={!!fieldErrors.descripcionBien}>
                Descripción del producto o servicio adquirido *
              </Label>
              <Input
                id="descripcionBien"
                type="text"
                name="descripcionBien"
                $hasError={!!fieldErrors.descripcionBien}
                value={formData.descripcionBien}
                onChange={handleChange}
                placeholder="Ej. Programa de Patronaje Digital Audaces o Licencia mensual"
              />
              {fieldErrors.descripcionBien && (
                <FieldError>
                  <AlertCircle size={13} /> {fieldErrors.descripcionBien}
                </FieldError>
              )}
            </div>
          </div>

          <SectionBanner>3. Detalle de la Reclamación y Pedido del Consumidor</SectionBanner>
          <div className="row g-3 mb-3">
            <div className="col-md-6">
              <RadioCard $selected={formData.tipoRegistro === 'Reclamo'}>
                <input
                  type="radio"
                  name="tipoRegistro"
                  value="Reclamo"
                  checked={formData.tipoRegistro === 'Reclamo'}
                  onChange={handleChange}
                />
                <div>
                  <strong>RECLAMO</strong>
                  <span>
                    Disconformidad relacionada directamente con los productos o servicios adquiridos.
                  </span>
                </div>
              </RadioCard>
            </div>

            <div className="col-md-6">
              <RadioCard $selected={formData.tipoRegistro === 'Queja'}>
                <input
                  type="radio"
                  name="tipoRegistro"
                  value="Queja"
                  checked={formData.tipoRegistro === 'Queja'}
                  onChange={handleChange}
                />
                <div>
                  <strong>QUEJA</strong>
                  <span>
                    Disconformidad no relacionada a los productos o servicios; o malestar respecto a la atención al público.
                  </span>
                </div>
              </RadioCard>
            </div>
          </div>

          <div className="row g-3">
            <div className="col-12">
              <Label htmlFor="detalle" $hasError={!!fieldErrors.detalle}>
                Detalle de los hechos *
              </Label>
              <Textarea
                id="detalle"
                name="detalle"
                $hasError={!!fieldErrors.detalle}
                value={formData.detalle}
                onChange={handleChange}
                placeholder="Describe de forma clara lo sucedido, incluyendo fechas y referencias..."
              />
              {fieldErrors.detalle && (
                <FieldError>
                  <AlertCircle size={13} /> {fieldErrors.detalle}
                </FieldError>
              )}
            </div>

            <div className="col-12">
              <Label htmlFor="pedido" $hasError={!!fieldErrors.pedido}>
                Pedido concreto del consumidor *
              </Label>
              <Textarea
                id="pedido"
                name="pedido"
                $hasError={!!fieldErrors.pedido}
                value={formData.pedido}
                onChange={handleChange}
                placeholder="Indica qué solución esperas por parte de la empresa..."
              />
              {fieldErrors.pedido && (
                <FieldError>
                  <AlertCircle size={13} /> {fieldErrors.pedido}
                </FieldError>
              )}
            </div>
          </div>

          <LegalNoticeBox>
            • La formulación del reclamo no impide acudir a otras vías de solución de controversias ni es requisito previo para interponer una denuncia ante el <strong>INDECOPI</strong>.<br />
            • El proveedor deberá dar respuesta al reclamo en un plazo no mayor a <strong>quince (15) días hábiles improrrogables</strong> (Ley N° 31435).
          </LegalNoticeBox>

          {errorGeneral && (
            <ErrorAlert role="alert">
              <AlertCircle size={18} />
              <span>{errorGeneral}</span>
            </ErrorAlert>
          )}

          <button
            type="submit"
            className="btn-jbp-primary w-100 d-inline-flex align-items-center justify-content-center gap-2"
            disabled={enviando}
          >
            <Send size={18} />
            {enviando ? 'Registrando Hoja de Reclamación...' : 'Registrar Hoja de Reclamación'}
          </button>
        </form>
      )}
    </LegalLayout>
  );
}