import React, { useState } from "react";

const FormObject = () => {
  const [bilgi, setBilgi] = useState({ name: "", password: "", country: "" });

  const { name, password, country } = bilgi;

  const gonder = (e) => {
    e.preventDefault();
    alert(`
    isim:${name}
    password:${password}
    ülke:${country}`);
  };

  return (
    <div className="mt-4 p-3">
      <div className="text-center">
        <h1>*************************</h1>
        <h2>FORM EVENTS</h2>
      </div>
      <form onSubmit={gonder}>
        <div className="mb-3">
          <label htmlFor="name" className="form-label">
            Name: <span className="text-danger">{name} </span>
          </label>
          <input
        //   ...bilgi, bilgi değişkeninin içi aynı kalsın, sadece bu kısımda name i değiştir, diğer inputlarda ise sadece pass i ve country yi değiştir, diğerlerini elleme

            onChange={(e) => setBilgi({ ...bilgi, name: e.target.value })}
            type="text"
            className="form-control"
            id="name"
            required
          />
        </div>
        <div className="mb-3">
          <label htmlFor="password" className="form-label">
            Password: <span className="text-danger">{password} </span>
          </label>
          <input
            type="password"
            className="form-control"
            id="password"
            required
            onChange={(e) => setBilgi({ ...bilgi, password: e.target.value })}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="country" className="form-label">
            Country: <span className="text-danger">{country} </span>
          </label>
          <select
            onChange={(e) => setBilgi({ ...bilgi, country: e.target.value })}
            id="country"
            className="form-select"
            required
          >
            <option>COUNTRIES</option>
            <option value="Türkiye">TÜRKİYE</option>
            <option value="Almanya">GERMANY</option>
            <option value="Amerika">USA</option>
          </select>
        </div>

        <button type="submit" className="btn btn-primary">
          Submit
        </button>
      </form>
    </div>
  );
};

export default FormObject;
