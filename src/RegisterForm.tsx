import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

interface RegisterFormData {
  nom: string;
  cognoms: string;
  email: string;
  telefon: string;
  dataNaixement: string;
  contrasenya: string;
  verificarContrasenya: string;
  adreca: string;
  provincia: string;
  poblacio: string;
  codiPostal: string;
}

const poblacionsPerProvincia: Record<string, string[]> = {
  Barcelona: ['Barcelona', 'Hospitalet', 'Badalona'],
  Girona: ['Girona', 'Figueres', 'Blanes'],
  Tarragona: ['Tarragona', 'Reus', 'Salou'],
  Lleida: ['Lleida', 'Balaguer', 'Tarrega'],
};

const codisPostalsPerProvincia: Record<string, RegExp> = {
  Barcelona: /^08\d{3}$/,
  Girona: /^17\d{3}$/,
  Tarragona: /^43\d{3}$/,
  Lleida: /^25\d{3}$/,
};

const RegisterForm: React.FC = () => {
  const [form, setForm] = useState<RegisterFormData>({
    nom: '',
    cognoms: '',
    email: '',
    telefon: '',
    dataNaixement: '',
    contrasenya: '',
    verificarContrasenya: '',
    adreca: '',
    provincia: 'Barcelona',
    poblacio: 'Barcelona',
    codiPostal: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!form.nom) newErrors.nom = 'El nom es obligatori';
    if (!form.cognoms) newErrors.cognoms = 'Els cognoms son obligatoris';
    if (!form.email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) newErrors.email = 'Email invalid';
    if (!form.telefon || !/^\d{9}$/.test(form.telefon)) newErrors.telefon = 'Telefon invalid';
    if (!form.dataNaixement || !/^\d{2}\/\d{2}\/\d{4}$/.test(form.dataNaixement)) newErrors.dataNaixement = 'Format DD/MM/YYYY';
    if (!form.contrasenya || !/^(?=.*\d)(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]).{12,}$/.test(form.contrasenya)) {
      newErrors.contrasenya = 'Minim 12 caracters, numeros i especials';
    }
    if (form.contrasenya !== form.verificarContrasenya) newErrors.verificarContrasenya = 'No coincideix';
    if (!form.adreca) newErrors.adreca = 'Adreca obligatoria';
    if (!form.provincia) newErrors.provincia = 'Selecciona una provincia';
    if (!form.poblacio) newErrors.poblacio = 'Selecciona una poblacio';
    if (!form.codiPostal || !codisPostalsPerProvincia[form.provincia]?.test(form.codiPostal)) newErrors.codiPostal = 'Codi postal invalid per la provincia';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm(prev => {
      if (name === 'provincia') {
        return { ...prev, provincia: value, poblacio: poblacionsPerProvincia[value][0] };
      }
      return { ...prev, [name]: value };
    });
    setErrors({ ...errors, [name]: '' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setLoading(true);
      try {
        await fetch('https://jsonplaceholder.typicode.com/posts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form),
        });
        setSuccess(true);
      } catch {
        setSuccess(false);
      }
      setLoading(false);
    } else {
      setSuccess(false);
    }
  };

  return (
    <div className="card p-4">
      <h2>Registre</h2>
      {success && <div className="alert alert-success">Registre completat correctament!</div>}
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Nom</label>
          <input className="form-control" name="nom" value={form.nom} onChange={handleChange} />
          {errors.nom && <span className="text-danger">{errors.nom}</span>}
        </div>
        <div className="mb-3">
          <label>Cognoms</label>
          <input className="form-control" name="cognoms" value={form.cognoms} onChange={handleChange} />
          {errors.cognoms && <span className="text-danger">{errors.cognoms}</span>}
        </div>
        <div className="mb-3">
          <label>Email</label>
          <input className="form-control" name="email" value={form.email} onChange={handleChange} />
          {errors.email && <span className="text-danger">{errors.email}</span>}
        </div>
        <div className="mb-3">
          <label>Telefon</label>
          <input className="form-control" name="telefon" value={form.telefon} onChange={handleChange} />
          {errors.telefon && <span className="text-danger">{errors.telefon}</span>}
        </div>
        <div className="mb-3">
          <label>Data Naixement (DD/MM/YYYY)</label>
          <input className="form-control" name="dataNaixement" value={form.dataNaixement} onChange={handleChange} />
          {errors.dataNaixement && <span className="text-danger">{errors.dataNaixement}</span>}
        </div>
        <div className="mb-3">
          <label>Contrasenya</label>
          <input className="form-control" type="password" name="contrasenya" value={form.contrasenya} onChange={handleChange} />
          {errors.contrasenya && <span className="text-danger">{errors.contrasenya}</span>}
        </div>
        <div className="mb-3">
          <label>Verificacio de contrasenya</label>
          <input className="form-control" type="password" name="verificarContrasenya" value={form.verificarContrasenya} onChange={handleChange} />
          {errors.verificarContrasenya && <span className="text-danger">{errors.verificarContrasenya}</span>}
        </div>
        <div className="mb-3">
          <label>Adreca</label>
          <input className="form-control" name="adreca" value={form.adreca} onChange={handleChange} />
          {errors.adreca && <span className="text-danger">{errors.adreca}</span>}
        </div>
        <div className="mb-3">
          <label>Provincia</label>
          <select className="form-select" name="provincia" value={form.provincia} onChange={handleChange}>
            {Object.keys(poblacionsPerProvincia).map((prov) => (
              <option key={prov} value={prov}>{prov}</option>
            ))}
          </select>
          {errors.provincia && <span className="text-danger">{errors.provincia}</span>}
        </div>
        <div className="mb-3">
          <label>Poblacio</label>
          <select className="form-select" name="poblacio" value={form.poblacio} onChange={handleChange}>
            {poblacionsPerProvincia[form.provincia]?.map((pob) => (
              <option key={pob} value={pob}>{pob}</option>
            ))}
          </select>
          {errors.poblacio && <span className="text-danger">{errors.poblacio}</span>}
        </div>
        <div className="mb-3">
          <label>Codi Postal</label>
          <input className="form-control" name="codiPostal" value={form.codiPostal} onChange={handleChange} />
          {errors.codiPostal && <span className="text-danger">{errors.codiPostal}</span>}
        </div>
        <button className="btn btn-primary" type="submit" disabled={loading}>{loading ? 'Enviant...' : 'Registrar'}</button>
      </form>
    </div>
  );
};

export default RegisterForm;
