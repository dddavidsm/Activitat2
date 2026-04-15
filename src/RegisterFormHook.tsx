import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import 'bootstrap/dist/css/bootstrap.min.css';

const provincias = [
  { nombre: 'Barcelona', codis: [/^08\d{3}$/] },
  { nombre: 'Girona', codis: [/^17\d{3}$/] },
  { nombre: 'Lleida', codis: [/^25\d{3}$/] },
  { nombre: 'Tarragona', codis: [/^43\d{3}$/] },
];

const poblacions = {
  Barcelona: ['Barcelona', 'Hospitalet', 'Badalona'],
  Girona: ['Girona', 'Figueres', 'Blanes'],
  Lleida: ['Lleida', 'Balaguer', 'Tàrrega'],
  Tarragona: ['Tarragona', 'Reus', 'Valls'],
};

const RegisterFormHook = () => {
  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const [submitted, setSubmitted] = useState(false);
  const [provincia, setProvincia] = useState('Barcelona');

  const onSubmit = async (data: any) => {
    // Simulate API call
    await fetch('https://jsonplaceholder.typicode.com/posts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    setSubmitted(true);
  };

  const validateCodiPostal = (value: string) => {
    const prov = provincias.find(p => p.nombre === provincia);
    return prov && prov.codis.some(r => r.test(value)) || 'Codi postal incorrecte per la provincia';
  };

  return (
    <div className="card p-4">
      <h2>Registre (React Hook Form)</h2>
      {submitted ? (
        <div className="alert alert-success">Registre completat correctament!</div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="mb-3">
            <label>Nom</label>
            <input className="form-control" {...register('nom', { required: 'Camp obligatori' })} />
            {typeof errors.nom?.message === 'string' && <span className="text-danger">{errors.nom.message}</span>}
          </div>
          <div className="mb-3">
            <label>Cognoms</label>
            <input className="form-control" {...register('cognoms', { required: 'Camp obligatori' })} />
            {typeof errors.cognoms?.message === 'string' && <span className="text-danger">{errors.cognoms.message}</span>}
          </div>
          <div className="mb-3">
            <label>Email</label>
            <input className="form-control" type="email" {...register('email', { required: 'Camp obligatori' })} />
            {typeof errors.email?.message === 'string' && <span className="text-danger">{errors.email.message}</span>}
          </div>
          <div className="mb-3">
            <label>Telefon</label>
            <input className="form-control" {...register('telefon', { required: 'Camp obligatori' })} />
            {typeof errors.telefon?.message === 'string' && <span className="text-danger">{errors.telefon.message}</span>}
          </div>
          <div className="mb-3">
            <label>Data Naixement</label>
            <input className="form-control" placeholder="DD/MM/YYYY" {...register('dataNaixement', { required: 'Camp obligatori', pattern: { value: /^\d{2}\/\d{2}\/\d{4}$/, message: 'Format DD/MM/YYYY' } })} />
            {typeof errors.dataNaixement?.message === 'string' && <span className="text-danger">{errors.dataNaixement.message}</span>}
          </div>
          <div className="mb-3">
            <label>Contrasenya</label>
            <input className="form-control" type="password" {...register('contrasenya', { required: 'Camp obligatori', minLength: { value: 12, message: 'Mínim 12 caràcters' }, pattern: { value: /^(?=.*[a-zA-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]).{12,}$/, message: 'Ha de tenir lletres, números i caràcters especials' } })} />
            {typeof errors.contrasenya?.message === 'string' && <span className="text-danger">{errors.contrasenya.message}</span>}
          </div>
          <div className="mb-3">
            <label>Verificació de contrasenya</label>
            <input className="form-control" type="password" {...register('verificacio', { required: 'Camp obligatori', validate: value => value === watch('contrasenya') || 'Les contrasenyes no coincideixen' })} />
            {typeof errors.verificacio?.message === 'string' && <span className="text-danger">{errors.verificacio.message}</span>}
          </div>
          <div className="mb-3">
            <label>Adreça</label>
            <input className="form-control" {...register('adreca', { required: 'Camp obligatori' })} />
            {typeof errors.adreca?.message === 'string' && <span className="text-danger">{errors.adreca.message}</span>}
          </div>
          <div className="mb-3">
            <label>Provincia</label>
            <select className="form-select" {...register('provincia', { required: 'Camp obligatori' })} value={provincia} onChange={e => setProvincia(e.target.value)}>
              {provincias.map(p => <option key={p.nombre} value={p.nombre}>{p.nombre}</option>)}
            </select>
            {typeof errors.provincia?.message === 'string' && <span className="text-danger">{errors.provincia.message}</span>}
          </div>
          <div className="mb-3">
            <label>Població</label>
            <select className="form-select" {...register('poblacio', { required: 'Camp obligatori' })}>
              {(poblacions[provincia as keyof typeof poblacions] || []).map((p: string) => <option key={p} value={p}>{p}</option>)}
            </select>
            {typeof errors.poblacio?.message === 'string' && <span className="text-danger">{errors.poblacio.message}</span>}
          </div>
          <div className="mb-3">
            <label>Codi Postal</label>
            <input className="form-control" {...register('codiPostal', { required: 'Camp obligatori', validate: validateCodiPostal })} />
            {typeof errors.codiPostal?.message === 'string' && <span className="text-danger">{errors.codiPostal.message}</span>}
          </div>
          <button className="btn btn-primary" type="submit">Registrar</button>
        </form>
      )}
    </div>
  );
};

export default RegisterFormHook;
